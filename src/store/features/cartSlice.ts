import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { addItemsToCart, getCartItems } from "@/lib/api/catalogs";
import { BookingData } from "@/components/common/BookNowPopup";
import { ProductPricing } from "@/lib/api/catalogs";
import { CART_ID } from "@/lib/constants/common";
import {
  getFromLocalStorage,
  setToLocalStorage,
  removeFromLocalStorage,
} from "@/lib/utils";

/** ---------------- API Response Types ---------------- */

type RateSnapshot = {
  source: string;
  dateRange: {
    end: string;
    start: string;
  };
  stayNight: number;
  productCode: string;
  calculatedAt: string;
  currencyCode: string;
  productCodeId: string;
  totalMinPrice: number;
  numberOfGuests: number;
};

type PolicySnapshot = {
  isActive: boolean;
  policyId: string;
  createdAt: string;
  updatedAt: string;
  checkInTime: string | null;
  petsAllowed: boolean;
  checkOutTime: string | null;
  smokingAllowed: boolean;
  cancellationPolicy: string | null;
  wheelchairAccessible: boolean;
};

type CartItemResponse = {
  cartItemId: string;
  cartId: string;
  productId: string;
  productName: string;
  productCode: string;
  productDescription: string;
  productImage: string;
  unitId: string;
  quantity: string;
  durationUnit: string;
  startDate: string;
  endDate: string;
  guestsCount: number;
  stayNights: number;
  rateSnapshot: RateSnapshot;
  totalMinPrice: number;
  currencyCode: string;
  policySnapshot: PolicySnapshot;
  specialRequests: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

type CartResponse = {
  cartId: string;
  sessionToken: string;
  guestId: string | null;
  authSessionId: string | null;
  status: string;
  expiresAt: string;
  lastActivityAt: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  createdBy: string;
  updatedBy: string;
  checkoutType: string;
  items: CartItemResponse[];
  guestInfo: unknown[];
};

type AddToCartApiResponse = {
  cart: CartResponse;
  sessionToken: string;
  cartId: string;
  message: string;
};

type GetCartApiResponse = {
  cart: CartResponse;
};

type AddToCartApiPayload = {
  productId: string;
  unitId: string;
  quantity: number;
  durationUnit: string;
  startDate: string;
  endDate: string;
  guestsCount: number;
  specialRequests: string;
};

/** ---------------- Types ---------------- */

export type CartItem = {
  id: number;
  title: string;
  image: string;
  capacity: number;
  price: number;
  bookingData: BookingData; // Store booking details (adults, children, pets, selectedCabin)
  productCodeId?: string; // From API response
  productCode?: string; // From API response
};

export type AddToCartPayload = {
  listing: ProductPricing;
  bookingData: BookingData;
  checkIn: string;
  checkOut: string;
};

type CartState = {
  items: CartItem[];
  cartId: string | null;
  loading: boolean;
  error: string | null;
  lastUpdated: string | null; // ISO timestamp
};

/** ---------------- Initial state ---------------- */

const initialState: CartState = {
  items: [],
  cartId: getFromLocalStorage<string>(CART_ID),
  loading: false,
  error: null,
  lastUpdated: null,
};

/** ---------------- Thunks ---------------- */

export const addToCartThunk = createAsyncThunk<
  { items: CartItem[]; cartId: string }, // API response shape
  AddToCartPayload,
  { rejectValue: string }
>("cart/addToCart", async (payload, { rejectWithValue }) => {
  try {
    // Calculate total guests
    const guestsCount =
      payload.bookingData.adults +
      payload.bookingData.children +
      payload.bookingData.pets;

    // Prepare API payload according to swagger spec
    const apiPayload: AddToCartApiPayload = {
      productId: payload.listing.id.toString(),
      unitId: payload.bookingData.selectedCabin || "1", // Use selectedCabin or default
      quantity: 1,
      durationUnit: "day",
      startDate: payload.checkIn,
      endDate: payload.checkOut,
      guestsCount: guestsCount,
      specialRequests: "", // Can be added later if needed
    };

    // Call API
    // Note: axios interceptor unwraps response.data, so response is already the data
    const response = (await addItemsToCart(
      apiPayload
    )) as unknown as AddToCartApiResponse;

    // Extract cartId from response
    // Response structure: { cart: { cartId, items }, cartId, message }
    const cartId = response?.cartId || response?.cart?.cartId || "";

    // Store cartId in localStorage
    if (cartId) {
      setToLocalStorage(CART_ID, cartId);
    }

    // Extract cart items from response
    // Response already contains the cart with items, no need to fetch again
    const responseItems = response?.cart?.items || [];
    const cartItems: CartItem[] = responseItems.map(
      (item: CartItemResponse) => ({
        id: parseInt(item.productId) || payload.listing.id,
        title: item.productName || payload.listing.title,
        image: item.productImage || payload.listing.images[0] || "",
        capacity: item.guestsCount || payload.listing.capacity,
        price: item.totalMinPrice || payload.listing.price,
        bookingData: {
          adults: payload.bookingData.adults,
          children: payload.bookingData.children,
          pets: payload.bookingData.pets,
          selectedCabin:
            item.unitId || payload.bookingData.selectedCabin || null,
        },
        productCodeId: item.rateSnapshot?.productCodeId,
        productCode: item.productCode,
      })
    );

    // If no items in response, create fallback item from payload
    const finalCartItems =
      cartItems.length > 0
        ? cartItems
        : [
            {
              id: payload.listing.id,
              title: payload.listing.title,
              image: payload.listing.images[0] || "",
              capacity: payload.listing.capacity,
              price: payload.listing.price,
              bookingData: payload.bookingData,
            },
          ];

    return { items: finalCartItems, cartId };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to add item to cart.";
    return rejectWithValue(errorMessage);
  }
});

export const fetchCartItemsThunk = createAsyncThunk<
  { items: CartItem[] },
  string, // cartId
  { rejectValue: string }
>("cart/fetchCartItems", async (cartId, { rejectWithValue }) => {
  try {
    // Note: axios interceptor unwraps response.data, so response is already the data
    const response = (await getCartItems(
      cartId
    )) as unknown as GetCartApiResponse;

    // Map API response to cart items
    // Response structure: { cart: { cartId, items }, ... }
    const responseItems = response?.cart?.items || [];
    const cartItems: CartItem[] = responseItems.map(
      (item: CartItemResponse) => ({
        id: parseInt(item.productId) || 0,
        title: item.productName || "",
        image: item.productImage || "",
        capacity: item.guestsCount || 0,
        price: item.totalMinPrice || 0,
        bookingData: {
          adults: 0, // Not available in response, will need to be stored separately if needed
          children: 0,
          pets: 0,
          selectedCabin: item.unitId || null,
        },
        productCodeId: item.rateSnapshot?.productCodeId,
        productCode: item.productCode,
      })
    );

    return { items: cartItems };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch cart items.";
    return rejectWithValue(errorMessage);
  }
});

/** ---------------- Slice ---------------- */

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.lastUpdated = new Date().toISOString();
    },
    clearCart(state) {
      state.items = [];
      state.cartId = null;
      state.error = null;
      state.lastUpdated = new Date().toISOString();
      removeFromLocalStorage(CART_ID);
    },
    updateCartItem(
      state,
      action: PayloadAction<{ id: number; updates: Partial<CartItem> }>
    ) {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...action.payload.updates,
        };
        state.lastUpdated = new Date().toISOString();
      }
    },
    setCartId(state, action: PayloadAction<string | null>) {
      state.cartId = action.payload;
      if (action.payload) {
        setToLocalStorage(CART_ID, action.payload);
      } else {
        removeFromLocalStorage(CART_ID);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Add to cart
      .addCase(addToCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCartThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.items = payload.items; // Replace entire cart with API response
        state.cartId = payload.cartId;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(addToCartThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to add item to cart.";
      })
      // Fetch cart items
      .addCase(fetchCartItemsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartItemsThunk.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.items = payload.items;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchCartItemsThunk.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to fetch cart items.";
        // If fetch fails, clear cartId
        state.cartId = null;
        removeFromLocalStorage(CART_ID);
      });
  },
});

export const { removeFromCart, clearCart, updateCartItem, setCartId } =
  cartSlice.actions;
export default cartSlice.reducer;

/** ---------------- Selectors ---------------- */

export const selectCart = (state: { cart: CartState }) => state.cart;
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartId = (state: { cart: CartState }) => state.cart.cartId;
export const selectCartLoading = (state: { cart: CartState }) =>
  state.cart.loading;
export const selectCartError = (state: { cart: CartState }) => state.cart.error;
export const selectCartTotalPrice = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.price, 0);
export const selectCartTotalCapacity = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.capacity, 0);
