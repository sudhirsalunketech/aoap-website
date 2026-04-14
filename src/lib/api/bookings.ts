import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { getGuestIdFromToken } from "@/lib/utils";
import type {
  BookingConfirmationDetails,
  BookingDetailsResponse,
} from "@/types/booking-details";
import api from "./axios";

export type {
  BookingConfirmationDetails,
  BookingConfirmationGuest,
  BookingConfirmationGuestCountBreakdown,
  BookingConfirmationPayment,
  BookingConfirmationPricing,
  BookingConfirmationPricingBreakdownItem,
  BookingConfirmationProductImage,
  BookingConfirmationUnit,
  BookingConfirmationUnitPolicySnapshot,
  BookingConfirmationUnitRateSnapshot,
  BookingDetailsResponse,
} from "@/types/booking-details";

export type Booking = {
  bookingId: number;
  bookingCode?: string;
  status: string;
  checkInDate: string;
  checkOutDate: string;
  totalGuests: number;
  nights: number;
  days: number;
  isBalancePaid: boolean;
  financials: {
    subtotal: number;
    taxAmount: number;
    serviceFee: number;
    discountAmount: number;
    loyaltyPoints: number;
    totalAmount: number;
    paidAmount: number;
    balanceDue: number;
    currency: string;
  };
  rewardPointsEarned: number;
  items: {
    title: string;
    imageUrl?: string;
    imageUrls?: string[];
    guestsCount: number;
    nights: number;
    days: number;
    checkIn: string;
    checkOut: string;
    adultsCount: number;
    childrenCount: number;
    price: string;
    quantity: number;
  }[];
};

export type MyBookingsResponse = {
  active: Booking[];
  past: Booking[];
};

export type GetBookingsResponse = {
  statusCode: number;
  message: string;
  data: Booking[];
  total: number;
  page: number;
  limit: number;
};

/**
 * Normalizes API body (either the payload or `{ data: payload }`) and drops empty results.
 */
export function unwrapBookingConfirmationPayload(
  raw: unknown
): BookingConfirmationDetails | null {
  if (raw == null) return null;
  if (typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const payload =
    "data" in obj && obj.data != null && typeof obj.data === "object"
      ? (obj.data as BookingConfirmationDetails)
      : (raw as BookingConfirmationDetails);
  if (!payload.bookingId && (payload.units?.length ?? 0) === 0) {
    return null;
  }
  return payload;
}

export const getBookingByIdentifier = (identifier: string) => {
  return api.get<BookingDetailsResponse>(
    `/booking/${encodeURIComponent(identifier)}`
  );
};

export type BookingConfirmationApiEnvelope = {
  status?: string;
  data?: BookingDetailsResponse;
};

/** Public confirmation payload after payment; accepts numeric id or booking code. */
export const getBookingConfirmationDetails = (bookingIdOrCode: string) => {
  return api.get<
    | BookingDetailsResponse
    | { data?: BookingDetailsResponse }
    | BookingConfirmationApiEnvelope
  >(`/booking/confirmation-details/${encodeURIComponent(bookingIdOrCode)}`);
};

export const getMyBookings = async (
  token?: string,
  guestId?: string
): Promise<MyBookingsResponse> => {
  const queryParams = new URLSearchParams({
    filter: "all",
    page: "1",
    limit: "10",
  });

  const effectiveToken =
    token ??
    (typeof window !== "undefined"
      ? (localStorage.getItem(AUTH_TOKEN_KEY) ?? undefined)
      : undefined);
  const effectiveGuestId =
    guestId ??
    (typeof window !== "undefined"
      ? (localStorage.getItem(GUEST_ID_KEY) ?? undefined)
      : undefined) ??
    getGuestIdFromToken() ??
    undefined;

  const response = await api.get<MyBookingsResponse>(
    `/booking/my-bookings?${queryParams.toString()}`,
    {
      headers: {
        ...(effectiveToken
          ? { Authorization: `Bearer ${effectiveToken}` }
          : {}),
        ...(effectiveGuestId ? { "x-aoap-sub": effectiveGuestId } : {}),
      },
    }
  );

  return response as unknown as MyBookingsResponse;
};

export const getBookings = async (
  guestId?: string,
  page?: number,
  limit?: number
): Promise<GetBookingsResponse> => {
  const response = await api.get<GetBookingsResponse>("/bookings", {
    params: {
      guestId,
      page,
      limit,
    },
  });
  return response as unknown as GetBookingsResponse;
};

export const getBookingDetailsById = (bookingId: string) => {
  return api.get<
    BookingConfirmationDetails | { data: BookingConfirmationDetails }
  >(`/booking/confirmation-details/${bookingId}`);
};
