import { BookingData } from "@/types/bookNowPopup";
import {
  addItemsToCart,
  deleteCartItem,
  getCartItems,
  ProductPricing,
  updateCartItem,
} from "@/lib/api/catalogs";
import { CART_ID } from "@/lib/constants/common";
import {
  getFromLocalStorage,
  removeFromLocalStorage,
  setToLocalStorage,
} from "@/lib/utils";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatch } from "../index";

/** ---------------- Types ---------------- */

export type AddToCartPayload = {
  listing: ProductPricing;
  bookingData: BookingData;
  checkIn: string;
  checkOut: string;
};

type CartState = {
  cartData: Record<string, unknown> | null; // Store full cart response as-is
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
  depositAmount?: number;
};

/** ---------------- Initial state ---------------- */

const initialState: CartState = {
  cartData: null,
  loading: false,
  error: null,
  lastUpdated: null,
};

/** ---------------- Thunks ---------------- */

export const addToCartThunk = createAsyncThunk<
  { cartData: Record<string, unknown> },
  AddToCartPayload,
  { rejectValue: string; state: { cart: CartState } }
>("cart/addToCart", async (payload, { rejectWithValue, getState }) => {
  try {
    const state = getState();
    const existingCartId =
      (state.cart.cartData?.cartId as string) ||
      getFromLocalStorage<string>(CART_ID) ||
      null;

    const bookingItems =
      payload.bookingData.cabinBookings &&
      payload.bookingData.cabinBookings.length > 0
        ? payload.bookingData.cabinBookings
        : [
            {
              unitId: payload.bookingData.unitId || "",
              adults: payload.bookingData.adults,
              children: payload.bookingData.children,
              pets: payload.bookingData.pets,
            },
          ];

    const apiPayload = {
      items: bookingItems.map((item) => ({
        productId: payload.listing.id.toString(),
        unitId: item.unitId,
        quantity: 1,
        durationUnit: "day",
        startDate: payload.checkIn,
        endDate: payload.checkOut,
        guestsCount: item.adults + item.children,
        attribute: {
          adult: item.adults,
          child: item.children,
          pet: item.pets,
        },
      })),
      ...(existingCartId && { cartId: existingCartId }),
    };

    const response = (await addItemsToCart(apiPayload)) as unknown as Record<
      string,
      unknown
    >;

    const cartFromAdd =
      (response?.cart as Record<string, unknown>) || response || {};

    const cartId = ((cartFromAdd?.cartId as string) || existingCartId || "")
      .toString()
      .trim();
    if (cartId) {
      setToLocalStorage(CART_ID, cartId);
    }

    // GET /cart/:id — same as after delete/update so summary/items stay in sync
    const cartData = cartId
      ? ((await getCartItems(cartId)) as unknown as Record<string, unknown>)
      : cartFromAdd;

    return { cartData };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to add item to cart.";
    return rejectWithValue(errorMessage);
  }
});

export const fetchCartItemsThunk = createAsyncThunk<
  { cartData: Record<string, unknown> },
  string, // cartId
  { rejectValue: string }
>("cart/fetchCartItems", async (cartId, { rejectWithValue }) => {
  try {
    const response = (await getCartItems(cartId)) as unknown as Record<
      string,
      unknown
    >;
    console.log("response-------", response);
    // Store response as-is
    return { cartData: response };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch cart items.";
    return rejectWithValue(errorMessage);
  }
});

export const deleteCartItemThunk = createAsyncThunk<
  { cartData: Record<string, unknown> },
  string, // cartItemId
  { rejectValue: string; state: { cart: CartState }; dispatch: AppDispatch }
>(
  "cart/deleteCartItem",
  async (cartItemId, { rejectWithValue, getState, dispatch }) => {
    try {
      const state = getState();
      const cartData = state.cart.cartData;
      const cartId = (cartData?.cartId as string) || null;

      if (!cartId) {
        return rejectWithValue("No cart ID available");
      }

      await deleteCartItem({ cartItemId, cartId });

      // Fetch updated cart
      const response = (await getCartItems(cartId)) as unknown as Record<
        string,
        unknown
      >;

      return { cartData: response };
    } catch (error: unknown) {
      // Check if error is "Cart is no more" (400 status with specific message)
      const axiosError = error as {
        response?: {
          status?: number;
          data?: {
            statusCode?: number;
            message?: string;
          };
        };
      };
      const errorData = axiosError?.response?.data;
      const statusCode = axiosError?.response?.status || errorData?.statusCode;
      const errorMessage = errorData?.message;

      if (statusCode === 400 && errorMessage === "Cart is no more") {
        // Clear cart and localStorage
        dispatch(clearCart());
        return rejectWithValue("Cart is no longer available");
      }

      const defaultErrorMessage =
        error instanceof Error ? error.message : "Failed to delete cart item.";
      return rejectWithValue(defaultErrorMessage);
    }
  }
);

export const updateCartItemThunk = createAsyncThunk<
  { cartData: Record<string, unknown> },
  {
    cartItemId: string;
    cartId: string;
    productId: string;
    unitId: string;
    quantity: number;
    durationUnit: string;
    startDate: string;
    endDate: string;
    guestsCount: number;
    attribute: {
      adult: number;
      child: number;
      pet: number;
    };
  },
  { rejectValue: string }
>("cart/updateCartItem", async (payload, { rejectWithValue }) => {
  try {
    await updateCartItem(payload);

    // Fetch updated cart
    const response = (await getCartItems(payload.cartId)) as unknown as Record<
      string,
      unknown
    >;

    return { cartData: response };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to update cart item.";
    return rejectWithValue(errorMessage);
  }
});

/** ---------------- Slice ---------------- */

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart(state) {
      state.cartData = null;
      state.error = null;
      state.lastUpdated = new Date().toISOString();
      removeFromLocalStorage(CART_ID);
    },
    setDepositAmount(state, action: PayloadAction<number | undefined>) {
      state.depositAmount = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCartThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cartData = payload.cartData;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
        const cartId = payload.cartData?.cartId as string;
        if (cartId) {
          setToLocalStorage(CART_ID, cartId);
        }
      })
      .addCase(addToCartThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to add item to cart.";
      })
      .addCase(fetchCartItemsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartItemsThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cartData = payload.cartData;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchCartItemsThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to fetch cart items.";
        state.cartData = null;
        removeFromLocalStorage(CART_ID);
      })
      .addCase(deleteCartItemThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCartItemThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cartData = payload.cartData;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
        const items = (payload.cartData?.items as unknown[]) || [];
        if (items.length === 0) {
          state.cartData = null;
          removeFromLocalStorage(CART_ID);
        }
      })
      .addCase(deleteCartItemThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to delete cart item.";
      })
      .addCase(updateCartItemThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItemThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cartData = payload.cartData;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(updateCartItemThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to update cart item.";
      });
  },
});

export const { clearCart, setDepositAmount } = cartSlice.actions;
export default cartSlice.reducer;

/** ---------------- Selectors ---------------- */

export const selectCart = (state: { cart: CartState }) => state.cart;
export const selectCartData = (state: { cart: CartState }) =>
  state.cart.cartData;
export const selectCartItems = (state: { cart: CartState }) => {
  const cartData = state.cart.cartData;
  return ((cartData?.items as Record<string, unknown>[]) || []) as Record<
    string,
    unknown
  >[];
};
export const selectCartId = (state: { cart: CartState }) => {
  const cartData = state.cart.cartData;
  return (cartData?.cartId as string) || getFromLocalStorage<string>(CART_ID);
};

export const selectDepositAmount = (state: { cart: CartState }) => {
  return state.cart.depositAmount;
};

export const selectCartSessionToken = (state: { cart: CartState }) =>
  (state.cart.cartData?.sessionToken as string) || null;
export const selectCartTotalPrice = (state: { cart: CartState }) => {
  const items = selectCartItems(state);
  return items.reduce((sum, item) => {
    const priceRaw = item.totalMinPrice as unknown;
    return sum + parseCartSummaryNumber(priceRaw);
  }, 0);
};

function parseCartSummaryNumber(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const n = parseFloat(value);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

/** Cart API `summary.subTotalAmount` — pre-tax subtotal for the whole cart */
export const selectCartSummarySubTotalAmount = (state: { cart: CartState }) => {
  const summary = state.cart.cartData?.summary as
    | Record<string, unknown>
    | undefined;
  if (summary && summary.subTotalAmount !== undefined) {
    return parseCartSummaryNumber(summary.subTotalAmount);
  }
  return selectCartTotalPrice(state);
};

/** Cart API `summary.totalAmount` — final total including tax */
export const selectCartSummaryTotalAmount = (state: { cart: CartState }) => {
  const summary = state.cart.cartData?.summary as
    | Record<string, unknown>
    | undefined;
  if (summary && summary.totalAmount !== undefined) {
    return parseCartSummaryNumber(summary.totalAmount);
  }
  const items = selectCartItems(state);
  return items.reduce((sum, item) => {
    const snap = item.rateSnapshot as Record<string, unknown> | undefined;
    const withTax = snap?.totalWithTax;
    if (withTax !== undefined) {
      return sum + parseCartSummaryNumber(withTax);
    }
    return sum + ((item.totalMinPrice as number) || 0);
  }, 0);
};
export const selectCartTotalCapacity = (state: { cart: CartState }) => {
  const items = selectCartItems(state);
  return items.reduce((sum, item) => {
    const capacity = (item.guestsCount as number) || 0;
    return sum + capacity;
  }, 0);
};

// Get checkIn date from first cart item
export const selectCartCheckIn = (state: {
  cart: CartState;
}): string | null => {
  const items = selectCartItems(state);
  if (items.length === 0) return null;
  const firstItem = items[0];
  return (firstItem.startDate as string) || null;
};

// Get checkOut date from first cart item
export const selectCartCheckOut = (state: {
  cart: CartState;
}): string | null => {
  const items = selectCartItems(state);
  if (items.length === 0) return null;
  const firstItem = items[0];
  return (firstItem.endDate as string) || null;
};

// Calculate nights from cart items' dates
export const selectCartNights = (state: { cart: CartState }): number => {
  const checkIn = selectCartCheckIn(state);
  const checkOut = selectCartCheckOut(state);

  if (!checkIn || !checkOut) return 0;

  try {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  } catch {
    return 0;
  }
};

export const selectCartLoading = (state: { cart: CartState }) =>
  state.cart.loading;
export const selectCartError = (state: { cart: CartState }) => state.cart.error;

export const selectIsProductInCart =
  (productId: number | string) =>
  (state: { cart: CartState }): boolean => {
    const items = selectCartItems(state);
    const productIdStr = productId.toString();
    return items.some((item) => {
      // Check both productId and catalogProduct.productId
      const itemProductId = item.productId as string | number;
      const catalogProduct = item.catalogProduct as {
        productId?: number;
      } | null;

      return (
        itemProductId?.toString() === productIdStr ||
        catalogProduct?.productId?.toString() === productIdStr
      );
    });
  };
