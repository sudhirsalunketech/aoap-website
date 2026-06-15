// Built-in / External
import { isAxiosError } from "axios";

// Utils / API
import { buildGuestAuthHeaders } from "@/lib/api/guestAuthHeaders";
import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { getErrorMessage, getGuestIdFromToken } from "@/lib/utils";
import showToast from "../toast";
import api from "./axios";

// Types
import type {
  BookingConfirmationDetails,
  BookingDetailsResponse,
  BookingPublicDetailsResponse,
} from "@/types/booking-details";
import type {
  ActiveUpcomingBookingCodesResponse,
  BookingIdOptionsLoadResult,
  GetBookingsResponse,
  MyBookingsResponse,
} from "@/types/bookings";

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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const collectBookingCodes = (
  rows: Array<{ bookingCode?: string } | undefined>
): string[] => {
  const codes = rows
    .map((row) => row?.bookingCode?.trim() ?? "")
    .filter(Boolean);
  return Array.from(new Set(codes));
};

/** Booking codes from GET /booking/my-active-upcoming-booking-codes */
export function extractActiveUpcomingBookingCodes(
  payload: ActiveUpcomingBookingCodesResponse
): string[] {
  return collectBookingCodes([...payload.active, ...payload.upcoming]);
}

/** Fallback when dedicated codes endpoint is empty or unavailable. */
export function extractBookingCodesFromMyBookings(
  payload: MyBookingsResponse
): string[] {
  return collectBookingCodes([
    ...payload.active,
    ...(payload.upcoming ?? []),
    ...payload.past,
  ]);
}

/** Pull booking out of nested API shapes (`{ data }`, `{ booking }`, success envelope). */
function extractBookingConfirmationDetails(
  raw: unknown
): BookingConfirmationDetails | null {
  let current: unknown = raw;
  for (let depth = 0; depth < 4; depth++) {
    if (!isRecord(current)) return null;
    if (current.status === "warning") return null;
    if (current.status === "success" && current.data) {
      current = current.data;
      continue;
    }
    if (current.booking) {
      current = current.booking;
      continue;
    }
    if (isRecord(current.data)) {
      const inner = current.data;
      if (
        "bookingId" in inner ||
        "bookingCode" in inner ||
        "units" in inner ||
        inner.booking
      ) {
        current = current.data;
        continue;
      }
    }
    break;
  }
  const booking = current as BookingConfirmationDetails;
  if (!booking.bookingId && !(booking.units?.length ?? 0)) return null;
  return booking;
}

const pickBookingPaymentFields = (raw: unknown) => {
  if (!isRecord(raw)) {
    return {
      paymentUrl: undefined,
      paymentMessage: undefined,
      paymentType: undefined,
    };
  }
  const b = isRecord(raw.booking) ? raw.booking : raw;
  return {
    paymentUrl: [raw, b]
      .flatMap((o) => [o.partialPaymentUrl, o.paymentUrl, o.stripeCheckoutUrl])
      .find((u) => typeof u === "string") as string | undefined,
    paymentMessage: typeof raw.message === "string" ? raw.message : undefined,
    paymentType:
      typeof raw.paymentType === "string" ? raw.paymentType : undefined,
  };
};

export const getBookingByIdentifier = (identifier: string) => {
  return api.get<BookingDetailsResponse>(
    `/booking/${encodeURIComponent(identifier)}`
  );
};

/** Public confirmation payload after payment; accepts numeric id or booking code. */
export const getBookingConfirmationDetails = async (
  bookingIdOrCode: string
) => {
  const raw = await api.get(
    `/booking/confirmation-details/${encodeURIComponent(bookingIdOrCode)}`
  );

  return {
    booking: extractBookingConfirmationDetails(raw),
    ...pickBookingPaymentFields(raw),
  };
};

export const getMyBookings = async (
  token?: string,
  guestId?: string,
  options?: { page?: number; limit?: number }
): Promise<MyBookingsResponse> => {
  const queryParams = new URLSearchParams({
    filter: "all",
    page: String(options?.page ?? 1),
    limit: String(options?.limit ?? 10),
  });

  const effectiveToken =
    token ??
    (typeof window !== "undefined"
      ? (localStorage.getItem(AUTH_TOKEN_KEY) ?? undefined)
      : undefined);
  const effectiveGuestId =
    guestId ??
    (typeof window !== "undefined"
      ? localStorage.getItem(GUEST_ID_KEY)
      : undefined) ??
    getGuestIdFromToken();

  const response = await api.get<MyBookingsResponse>(
    `/booking/my-bookings?${queryParams.toString()}`,
    {
      headers: buildGuestAuthHeaders({
        token: effectiveToken,
        guestId: effectiveGuestId,
      }),
    }
  );

  return response as unknown as MyBookingsResponse;
};

/** Active + upcoming booking codes for the logged-in guest (dropdowns, etc.). */
export const getMyActiveUpcomingBookingCodes = async (
  guestId?: string
): Promise<ActiveUpcomingBookingCodesResponse> => {
  const effectiveGuestId =
    guestId ??
    (typeof window !== "undefined"
      ? localStorage.getItem(GUEST_ID_KEY)
      : undefined) ??
    getGuestIdFromToken();

  const effectiveToken =
    typeof window !== "undefined"
      ? (localStorage.getItem(AUTH_TOKEN_KEY) ?? undefined)
      : undefined;

  try {
    const response = await api.get<ActiveUpcomingBookingCodesResponse>(
      "/booking/my-active-upcoming-booking-codes",
      {
        headers: buildGuestAuthHeaders({
          token: effectiveToken,
          guestId: effectiveGuestId,
        }),
      }
    );
    return response as unknown as ActiveUpcomingBookingCodesResponse;
  } catch (error) {
    if (effectiveGuestId && isUnauthorizedError(error)) {
      const fallback = await api.get<ActiveUpcomingBookingCodesResponse>(
        `/booking/guest/${encodeURIComponent(effectiveGuestId)}/active-upcoming-booking-codes`,
        {
          headers: buildGuestAuthHeaders({
            token: effectiveToken,
            guestId: effectiveGuestId,
          }),
        }
      );
      return fallback as unknown as ActiveUpcomingBookingCodesResponse;
    }
    throw error;
  }
};

const isUnauthorizedError = (error: unknown): boolean =>
  isAxiosError(error) && error.response?.status === 401;

/** Resolves dropdown booking IDs from dedicated API, with my-bookings fallback. */
export const resolveMyActiveUpcomingBookingIdOptions = async (
  guestId?: string
): Promise<BookingIdOptionsLoadResult> => {
  try {
    const codesResponse = await getMyActiveUpcomingBookingCodes(guestId);
    const fromCodes = extractActiveUpcomingBookingCodes(codesResponse);
    if (fromCodes.length > 0) {
      return { codes: fromCodes };
    }
  } catch (error) {
    if (isUnauthorizedError(error)) {
      return { codes: [], hint: "auth" };
    }
    throw error;
  }

  try {
    const bookingsResponse = await getMyBookings(undefined, guestId, {
      page: 1,
      limit: 50,
    });
    const fromBookings = extractBookingCodesFromMyBookings(bookingsResponse);
    if (fromBookings.length > 0) {
      return { codes: fromBookings };
    }
    return { codes: [], hint: "empty" };
  } catch (error) {
    if (isUnauthorizedError(error)) {
      return { codes: [], hint: "auth" };
    }
    throw error;
  }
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

export const getBookingPublicDetailsById = async (bookingCode: string) => {
  const raw = await api.get(
    `/booking/public-details/${encodeURIComponent(bookingCode)}`
  );

  return {
    booking: extractBookingConfirmationDetails(raw),
    ...pickBookingPaymentFields(raw),
  };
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
