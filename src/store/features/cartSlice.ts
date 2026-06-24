import { isAxiosError } from "axios";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

import {
  addActivitiesAddonToCart,
  deleteActivitiesAddonFromCart,
  updateActivitiesAddonInCart,
} from "@/lib/api/activitiesAddons";
import type {
  AddActivitiesAddonToCartPayload,
  UpdateActivitiesAddonInCartPayload,
} from "@/types/addon";
import type {
  CartCountAPIResponse,
  CartItem,
  CartSummary,
  GetCartResponse,
  UpdateCartItemResponse,
} from "@/types/cart";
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
  debugLog,
  getFromLocalStorage,
  removeFromLocalStorage,
  setToLocalStorage,
} from "@/lib/utils";
import type { AppDispatch } from "@/store";
import { cartRequests } from "@/lib/api/cart";
import { CART_COUNT_FAILED_MESSAGE } from "@/lib/constants/cart";
import showToast from "@/lib/toast";
import { Response } from "@/types/common";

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
  cartCount?: number;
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
>(
  "cart/addToCart",
  async (payload, { rejectWithValue, getState, dispatch }) => {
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

      const cartFromAdd = response?.cart as Record<string, unknown>;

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

      dispatch(getCartCountThunk());

      return { cartData };
    } catch (error) {
      const errorMessage = isAxiosError(error)
        ? error.response?.data?.message
        : "Failed to add item to cart.";

      return rejectWithValue(errorMessage);
    }
  }
);

export const getCartCountThunk = createAsyncThunk<
  { response: CartCountAPIResponse },
  undefined,
  { rejectValue: string }
>("cart/count", async (_, { rejectWithValue }) => {
  let message = CART_COUNT_FAILED_MESSAGE;
  let isError = true;
  try {
    const cartId: string | null = getFromLocalStorage("CART_ID");
    if (!cartId) {
      isError = false;
      return {
        response: {
          status: true,
        },
      };
    }
    const response = await cartRequests.getCartItemCount(cartId);
    const success = response.status;
    if (success) {
      isError = false;
      return { response };
    } else {
      isError = true;
      message = response.message ?? CART_COUNT_FAILED_MESSAGE;
    }

    return {
      response: {
        status: false,
        message: message,
      } satisfies CartCountAPIResponse,
    };
  } catch (e) {
    if (isAxiosError(e)) {
      message = e.response?.data?.message ?? CART_COUNT_FAILED_MESSAGE;
    }
    return rejectWithValue(message);
  } finally {
    if (isError) {
      return rejectWithValue(message);
    }
  }
});

export const addAddonToCartThunk = createAsyncThunk<
  { cartData: GetCartResponse },
  AddActivitiesAddonToCartPayload,
  { rejectValue: string }
>("cart/addAddonToCart", async (payload, { rejectWithValue }) => {
  try {
    await addActivitiesAddonToCart(payload);

    const cartData = (await getCartItems(payload.cartId)) as GetCartResponse;

    return { cartData };
  } catch (error) {
    if (isAxiosError(error)) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add addon to cart."
      );
    }
    return rejectWithValue("Failed to add addon to cart.");
  }
});

export const updateAddonInCartThunk = createAsyncThunk<
  { cartData: GetCartResponse },
  {
    cartItemId: string;
    cartId: string;
    payload: UpdateActivitiesAddonInCartPayload;
  },
  { rejectValue: string }
>(
  "cart/updateAddonInCart",
  async ({ cartItemId, cartId, payload }, { rejectWithValue }) => {
    try {
      await updateActivitiesAddonInCart(cartItemId, payload);

      const cartData = (await getCartItems(cartId)) as GetCartResponse;

      return { cartData };
    } catch (error) {
      if (isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message || "Failed to update addon in cart."
        );
      }
      return rejectWithValue("Failed to update addon in cart.");
    }
  }
);

export const deleteAddonFromCartThunk = createAsyncThunk<
  { cartData: GetCartResponse },
  { cartItemId: string; cartId: string },
  { rejectValue: string }
>(
  "cart/deleteAddonFromCart",
  async ({ cartItemId, cartId }, { rejectWithValue }) => {
    try {
      await deleteActivitiesAddonFromCart(cartItemId);

      const cartData = (await getCartItems(cartId)) as GetCartResponse;

      return { cartData };
    } catch (error) {
      if (isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message || "Failed to remove addon from cart."
        );
      }
      return rejectWithValue("Failed to remove addon from cart.");
    }
  }
);

export const fetchCartItemsThunk = createAsyncThunk<
  { cartData: GetCartResponse },
  string, // cartId
  { rejectValue: string }
>("cart/fetchCartItems", async (cartId, { rejectWithValue }) => {
  try {
    const cartData = (await getCartItems(cartId)) as GetCartResponse;

    return { cartData };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch cart items.";
    return rejectWithValue(errorMessage);
  }
});

export const deleteCartItemThunk = createAsyncThunk<
  Response,
  string, // cartItemId
  { rejectValue: string; state: { cart: CartState }; dispatch: AppDispatch }
>(
  "cart/deleteCartItem",
  async (cartItemId, { rejectWithValue, getState, dispatch }) => {
    try {
      const state = getState();
      const cartData = state.cart.cartData;
      const cartId = (cartData?.cartId as string) || null;
      const cartItems = cartData?.items as CartItem[];

      if (!cartId) {
        return rejectWithValue("No cart ID available");
      }

      const response = (await deleteCartItem({
        cartItemId,
        cartId,
      })) as unknown as Response;

      if (cartItems.length > 1) {
        dispatch(fetchCartItemsThunk(cartId));
        dispatch(getCartCountThunk());
      } else {
        dispatch(clearCart());
      }
      return response;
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
  UpdateCartItemResponse,
  CartItem,
  { rejectValue: string }
>("cart/updateCartItem", async (cartItem, { rejectWithValue }) => {
  try {
    const cartId = getFromLocalStorage<string>(CART_ID);
    if (!cartId) {
      return {
        success: false,
        message: "No cart ID available",
      };
    }
    const payload = {
      cartItemId: cartItem.cartItemId?.toString() || "",
      cartId: cartId,
      productId: cartItem.productId?.toString() || "",
      unitId: cartItem.unitId?.toString() || "",
      quantity: Number(cartItem.quantity) || 0,
      durationUnit: "day",
      startDate: cartItem.startDate || "",
      endDate: cartItem.endDate || "",
      guestsCount: cartItem.guestsCount || 0,
      attribute: {
        adult: cartItem.attribute?.adult || 1,
        child: cartItem.attribute?.child || 0,
        pet: cartItem.attribute?.pet || 0,
      },
    };

    await updateCartItem(payload);

    // Fetch updated cart
    const response = (await getCartItems(payload.cartId)) as unknown as Record<
      string,
      unknown
    >;

    return {
      success: true,
      message: "Cart item updated",
      cartData: response,
    };
  } catch (error) {
    let message = "Failed to update cart item.";

    if (isAxiosError(error)) {
      message = error.response?.data?.message;
    }

    return rejectWithValue(message);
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
      state.cartCount = undefined;
      state.lastUpdated = new Date().toISOString();
      removeFromLocalStorage(CART_ID);
    },
    setDepositAmount(state, action: PayloadAction<number | undefined>) {
      state.depositAmount = action.payload;
    },
    setCartCount(state, action: PayloadAction<number | undefined>) {
      state.cartCount = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCartCountThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCartCountThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        const cartCount = payload.response.data?.cartCount;
        if (payload.response.status) {
          if (cartCount) state.cartCount = cartCount;
        } else {
          debugLog.error(payload.response.message || CART_COUNT_FAILED_MESSAGE);
        }
      })
      .addCase(getCartCountThunk.rejected, (state, { payload }) => {
        state.loading = false;
        debugLog.info("Cart count error", payload);
      })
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
      .addCase(addAddonToCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addAddonToCartThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cartData = payload.cartData;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
        const cartId = payload.cartData?.cartId as string;
        if (cartId) {
          setToLocalStorage(CART_ID, cartId);
        }
      })
      .addCase(addAddonToCartThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to add addon to cart.";
      })
      .addCase(updateAddonInCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAddonInCartThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cartData = payload.cartData;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(updateAddonInCartThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to update addon in cart.";
      })
      .addCase(deleteAddonFromCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAddonFromCartThunk.fulfilled, (state, { payload }) => {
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
      .addCase(deleteAddonFromCartThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to remove addon from cart.";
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
        state.error = null;
        if (payload.message) {
          showToast.success("Success", payload.message);
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(deleteCartItemThunk.rejected, (state, { payload }) => {
        state.loading = false;
        const errorMessage = payload || "Failed to delete cart item.";
        state.error = errorMessage;
        showToast.error("Error", errorMessage);
      })
      .addCase(updateCartItemThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItemThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        if (payload.cartData) state.cartData = payload.cartData;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(updateCartItemThunk.rejected, (state, { payload }) => {
        state.loading = false;
        const errMessage = payload || "Failed to update cart item.";
        state.error = errMessage;
        showToast.error("Error", errMessage);
      });
  },
});

export const { clearCart, setDepositAmount, setCartCount } = cartSlice.actions;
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

export const selectCartCount = (state: { cart: CartState }) => {
  return state.cart.cartCount;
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

function isAddonCartItem(item: Record<string, unknown>): boolean {
  const unitId = item.unitId;
  return unitId == null || String(unitId).trim() === "";
}

/** Sum line-item subtotals — cabins and addons use different rateSnapshot fields. */
function parseCartItemSubTotal(item: Record<string, unknown>): number {
  const snap = item.rateSnapshot as Record<string, unknown> | undefined;
  return parseCartSummaryNumber(
    snap?.totalPrice ?? snap?.totalWithTax ?? item.totalMinPrice
  );
}

/** Sum line-item totals — cabins include tax via totalWithTax; addons use totalPrice. */
function parseCartItemTotal(item: Record<string, unknown>): number {
  const snap = item.rateSnapshot as Record<string, unknown> | undefined;
  if (isAddonCartItem(item)) {
    return parseCartSummaryNumber(
      item.totalPrice ??
        snap?.totalPrice ??
        snap?.totalWithTax ??
        item.totalMinPrice
    );
  }
  return parseCartSummaryNumber(
    snap?.totalWithTax ?? snap?.totalPrice ?? item.totalMinPrice
  );
}

/** Pre-tax subtotal for the whole cart (cabins + addons). */
export const selectCartSummarySubTotalAmount = (state: { cart: CartState }) => {
  const items = selectCartItems(state);
  return items.reduce((sum, item) => sum + parseCartItemSubTotal(item), 0);
};

export const selectCartSummary = (state: { cart: CartState }) => {
  return state.cart.cartData?.summary as CartSummary | undefined;
};

/** Final total including tax for the whole cart (cabins + addons). */
export const selectCartSummaryTotalAmount = (state: { cart: CartState }) => {
  const items = selectCartItems(state);
  return items.reduce((sum, item) => sum + parseCartItemTotal(item), 0);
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
