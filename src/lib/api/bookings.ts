import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { getErrorMessage, getGuestIdFromToken } from "@/lib/utils";
import type {
  BookingConfirmationDetails,
  BookingDetailsResponse,
  BookingPublicDetailsResponse,
  BookingRequestPayload,
  BookingRequestResponse,
} from "@/types/booking-details";
import { isAxiosError } from "axios";
import showToast from "../toast";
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
  checkInTime?: string;
  checkOutTime?: string;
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
export const previewInvoice = async (
  bookingId: string | number
): Promise<void> => {
  if (!bookingId) return;

  try {
    const invoiceUrl = `${api.defaults.baseURL}/booking/invoice/${bookingId}`;

    // 1. Grab the file data manually as a binary blob
    // 1. Fetch the raw binary data stream directly using Axios
    const response = await api.get(invoiceUrl, {
      // CRITICAL: Tells Axios to leave the binary payload intact as a raw Blob
      responseType: "blob",
    });

    // 2. Handle both wrapper styles (In case your global interceptor unpacks response.data)
    const rawBlob =
      response.data instanceof Blob
        ? response.data
        : (response as unknown as Blob);

    // 3. Create an explicit browser stream pointer with the precise content header
    const pdfBlob = new Blob([rawBlob], { type: "application/pdf" });
    const previewUrl = URL.createObjectURL(pdfBlob);

    // 4. Open the generated file stream layout directly into a new window/tab
    const newWindow = window.open(previewUrl, "_blank");

    if (!newWindow) {
      showToast.error(
        "Error",
        "Popup blocker prevented opening the PDF preview. Please allow popups for this site."
      );
    }
  } catch (error) {
    if (isAxiosError(error)) {
      showToast.error(
        "Error",
        getErrorMessage(error, "Failed to load receipt")
      );
    }
  }
};
