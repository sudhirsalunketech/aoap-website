import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/** ---------------- Types ---------------- */

export type DateRange = {
  from?: string | undefined; // ISO string instead of Date
  to?: string | undefined; // ISO string instead of Date
};

type BookingState = {
  dateRange: DateRange | undefined;
  adults: number;
  children: number;
  pets: number;
};

/** ---------------- Initial state ---------------- */

const initialState: BookingState = {
  dateRange: undefined,
  adults: 0,
  children: 0,
  pets: 0,
};

/** ---------------- Slice ---------------- */

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setDateRange(state, action: PayloadAction<DateRange | undefined>) {
      state.dateRange = action.payload;
    },
    setAdults(state, action: PayloadAction<number>) {
      state.adults = action.payload;
    },
    setChildren(state, action: PayloadAction<number>) {
      state.children = action.payload;
    },
    setPets(state, action: PayloadAction<number>) {
      state.pets = action.payload;
    },
    resetBooking(state) {
      state.dateRange = undefined;
      state.adults = 0;
      state.children = 0;
      state.pets = 0;
    },
  },
});

export const { setDateRange, setAdults, setChildren, setPets, resetBooking } =
  bookingSlice.actions;

export default bookingSlice.reducer;

/** ---------------- Selectors ---------------- */

export const selectDateRange = (state: { booking: BookingState }) =>
  state.booking.dateRange;
export const selectAdults = (state: { booking: BookingState }) =>
  state.booking.adults;
export const selectChildren = (state: { booking: BookingState }) =>
  state.booking.children;
export const selectPets = (state: { booking: BookingState }) =>
  state.booking.pets;
/** API guest count: adults + children only (pets are separate). */
export const selectTotalGuests = (state: { booking: BookingState }) =>
  state.booking.adults + state.booking.children;
