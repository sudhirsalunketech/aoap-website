import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { getGuestIdFromToken } from "@/lib/utils";
import type {
  BookingConfirmationDetails,
  BookingDetailsResponse,
  BookingPublicDetailsResponse,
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
  BookingPublicDetailsResponse,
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
  const dataCandidate =
    "data" in obj && obj.data != null && typeof obj.data === "object"
      ? (obj.data as Record<string, unknown>)
      : obj;

  const bookingCandidate =
    "booking" in dataCandidate &&
    dataCandidate.booking != null &&
    typeof dataCandidate.booking === "object"
      ? (dataCandidate.booking as BookingConfirmationDetails)
      : (dataCandidate as BookingConfirmationDetails);

  const guestCandidate =
    "guest" in dataCandidate &&
    dataCandidate.guest != null &&
    typeof dataCandidate.guest === "object"
      ? dataCandidate.guest
      : undefined;

  const payload: BookingConfirmationDetails = {
    ...bookingCandidate,
    guest:
      (bookingCandidate.guest && typeof bookingCandidate.guest === "object"
        ? bookingCandidate.guest
        : undefined) ?? (guestCandidate as BookingConfirmationDetails["guest"]),
  };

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

export const getBookingPublicDetailsById = (bookingCode: string) => {
  return api.get<
    BookingPublicDetailsResponse | { data?: BookingPublicDetailsResponse }
  >(`/booking/public-details/${bookingCode}`);
};
export interface bookingRequestType {
  specialRequestEarlyArrival: boolean;
  specialRequestSpecialOccasion: boolean;
  specialRequestDietary: boolean;
  specialRequestIataNumber?: string;
  specialRequestEstimatedArrivalTime?: string; // matches payload field name
  specialRequestMemorableStay?: string;
}
export interface BookingRequestPayload {
  bookingId: string | number;
  bookingRequest: bookingRequestType;
}

/**
 * Data returned from the API after successful creation
 */
export interface BookingRequestData {
  bookingRequestId: string;
  bookingId: string;
  bookingRequestSubject: string;
  bookingRequestMessage: string;
  bookingRequestStatus: string;
  bookingRequestRaiseType: string;
  specialRequestEarlyArrival: boolean;
  specialRequestSpecialOccasion: boolean;
  specialRequestDietary: boolean;
  specialRequestIataNumber: string | null;
  specialRequestEstimatedArrival: string | null; // note: different name from payload
  bookingRequestDate: string; // ISO date
  createdAt: string;
  updatedAt: string;
}

/**
 * Full API response envelope
 */
export interface BookingRequestResponse {
  statusCode: number; // 201 for success
  message: string;
  data: BookingRequestData;
  // optional fields shown in example:
  requestBodyExample?: BookingRequestPayload;
  bookingSpecialRequestsJsonExample?: {
    earlyArrival: boolean;
    specialOccasion: boolean;
    dietarySpecifications: boolean;
    memorableStayRequest: string;
    iataNumber: string;
    estimatedArrivalTime: string;
  };
}

export const submitBookingRequest = async (payload: BookingRequestPayload) => {
  const response = await api.post<BookingRequestResponse>(
    "/booking-requests",
    payload
  );
  return response.data;
};

export const downloadInvoice = async (bookingId: string | number) => {
  const invoiceUrl = `${api.defaults.baseURL}/booking/invoice/${bookingId}`;
  window.open(invoiceUrl, "_blank");
};
