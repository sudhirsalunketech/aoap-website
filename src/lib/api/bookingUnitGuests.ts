import axiosAPI from "./axios";

/** Matches booking API guest type (defaults to ADULT if omitted on create). */
export type BookingGuestType = "ADULT" | "CHILD";

/** One guest row under a booking unit (GET list / PUT target). */
export type BookingUnitGuestRecord = {
  bookingGuestId: string;
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  type: BookingGuestType;
  isActive?: boolean;
};

/** A booked unit with its guest list. */
export type BookingUnitWithGuests = {
  bookingUnitId: string;
  bookingUnitName: string;
  bookedForGuests: number;
  startDate?: string;
  endDate?: string;
  guests: BookingUnitGuestRecord[];
};

/**
 * Response body for GET /booking/units/guests?bookingCode=…
 * (If your gateway wraps payload in `{ data: … }`, narrow at the call site.)
 */
export type BookingUnitGuestsListResponse = {
  bookingId: string;
  bookingCode: string;
  units: BookingUnitWithGuests[];
};

export type AddBookingUnitGuestPayload = {
  bookingUnitId: string;
  firstName: string;
  email: string;
  lastName?: string;
  phone?: string;
  type?: BookingGuestType;
};

export type UpdateBookingUnitGuestPayload = {
  bookingGuestId: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  type?: BookingGuestType;
  isActive?: boolean;
  updatedBy?: string;
};

/**
 * List guests grouped by booking unit for a booking.
 * Pass `bookingCode` and/or `bookingId` per API contract (typically one is required).
 */
export const getBookingUnitGuests = (params: {
  bookingCode?: string;
  bookingId?: string | number;
}) => {
  return axiosAPI.get<BookingUnitGuestsListResponse>("/booking/units/guests", {
    params,
  });
};

/**
 * Add one or more guests to a booking unit (creates booking_guests rows).
 */
export const addBookingUnitGuests = (
  payload: AddBookingUnitGuestPayload | AddBookingUnitGuestPayload[]
) => {
  return axiosAPI.post("/booking/units/guests", payload);
};

/**
 * Update an existing booking unit guest by bookingGuestId.
 */
export const updateBookingUnitGuest = (
  payload: UpdateBookingUnitGuestPayload
) => {
  return axiosAPI.put("/booking/units/guests", payload);
};
