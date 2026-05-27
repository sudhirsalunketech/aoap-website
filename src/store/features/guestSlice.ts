import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/** ---------------- Types ---------------- */

export type GuestDetails = {
  cartId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  type?: string;
  gender?: string;
  dob?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string | undefined;
  country: string;
  postalCode: string;
  profilePicUrl?: string;
  preferences?: {
    newsletter?: boolean;
  };
};

type GuestState = {
  guestDetails: GuestDetails | null;
  guestRequestPayload: GuestDetails | null; // Store request payload in case response doesn't have full details
  loading: boolean;
  error: string | null;
};

/** ---------------- Initial state ---------------- */

const initialState: GuestState = {
  guestDetails: null,
  guestRequestPayload: null,
  loading: false,
  error: null,
};

/** ---------------- Slice ---------------- */

const guestSlice = createSlice({
  name: "guest",
  initialState,
  reducers: {
    setGuestDetails(state, action: PayloadAction<GuestDetails>) {
      state.guestDetails = action.payload;
      state.error = null;
    },
    setGuestRequestPayload(state, action: PayloadAction<GuestDetails>) {
      state.guestRequestPayload = action.payload;
    },
    clearGuestDetails(state) {
      state.guestDetails = null;
      state.guestRequestPayload = null;
      state.error = null;
    },
    setGuestLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setGuestError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setGuestDetails,
  setGuestRequestPayload,
  clearGuestDetails,
  setGuestLoading,
  setGuestError,
} = guestSlice.actions;

export default guestSlice.reducer;

/** ---------------- Selectors ---------------- */

export const selectGuestDetails = (state: { guest: GuestState }) =>
  state.guest.guestDetails;
export const selectGuestRequestPayload = (state: { guest: GuestState }) =>
  state.guest.guestRequestPayload;
export const selectGuestLoading = (state: { guest: GuestState }) =>
  state.guest.loading;
export const selectGuestError = (state: { guest: GuestState }) =>
  state.guest.error;

// Helper selector to get guest details (prefer response, fallback to request payload)
export const selectGuestInfo = (state: {
  guest: GuestState;
}): GuestDetails | null => {
  return state.guest.guestDetails || state.guest.guestRequestPayload;
};
