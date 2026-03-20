/**
 * Booking-unit guest APIs (GET list, POST add, PUT update).
 * Used by {@link GuestDetailsModal} when `bookingCode` or `bookingId` is set
 * (booking details → Add Guest Details).
 */
import { GUEST_ID_KEY } from "@/lib/constants";
import { getGuestIdFromToken } from "@/lib/utils";
import axiosAPI from "./axios";

function bookingUnitGuestsHeaders(): Record<string, string> | undefined {
  if (typeof window === "undefined") return undefined;
  const guestId =
    localStorage.getItem(GUEST_ID_KEY) ?? getGuestIdFromToken() ?? undefined;
  if (!guestId) return undefined;
  return { "x-aoap-sub": guestId };
}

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
  const headers = bookingUnitGuestsHeaders();
  return axiosAPI.get<BookingUnitGuestsListResponse>("/booking/units/guests", {
    params,
    ...(headers ? { headers } : {}),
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
  const headers = bookingUnitGuestsHeaders();
  return axiosAPI.put("/booking/units/guests", payload, {
    ...(headers ? { headers } : {}),
  });
};

/**
 * Normalize GET response whether axios/interceptor returns the body directly
 * or wraps it in `{ data }` / `{ data: { data } }`.
 */
export function unwrapBookingUnitGuestsResponse(
  payload: unknown
): BookingUnitGuestsListResponse | null {
  if (!payload || typeof payload !== "object") return null;
  const root = payload as Record<string, unknown>;
  if (Array.isArray(root.units)) {
    return root as unknown as BookingUnitGuestsListResponse;
  }
  const d = root.data;
  if (d && typeof d === "object") {
    const data = d as Record<string, unknown>;
    if (Array.isArray(data.units)) {
      return data as unknown as BookingUnitGuestsListResponse;
    }
    const inner = data.data;
    if (
      inner &&
      typeof inner === "object" &&
      Array.isArray((inner as Record<string, unknown>).units)
    ) {
      return inner as unknown as BookingUnitGuestsListResponse;
    }
  }
  return null;
}

/** Build E.164-style phone for API from form country code + national digits. */
export function formatPhoneForBookingGuestApi(
  phoneCode: string,
  nationalDigits: string
): string {
  const code = phoneCode.trim().startsWith("+")
    ? phoneCode.trim()
    : `+${phoneCode.replace(/\D/g, "")}`;
  const digits = nationalDigits.replace(/\D/g, "");
  return `${code}${digits}`;
}
