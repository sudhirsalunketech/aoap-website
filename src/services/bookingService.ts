import {
  DEFAULT_CHECK_IN_TIME,
  DEFAULT_CHECK_OUT_TIME,
} from "@/constants/bookingDateContent";
import { getBookingByIdentifier, getMyBookings } from "@/lib/api/bookings";
import { getCurrencyFormat, getDateFormat } from "@/lib/utils";
import type { BookingDetailsResponse } from "@/types/booking-details";
import { DateFormat } from "@/types/utils";

// Define Types (Ideally these would be in a types definition file like @/types/bookings.ts)
// For now, defining here for clarity and strictness
export interface BookingItem {
  title: string;
  /** Legacy single image */
  imageUrl?: string;
  /** API may return multiple gallery URLs; first is used as primary */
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
}

export interface BookingFinancials {
  subtotal: number;
  taxAmount: number;
  serviceFee: number;
  discountAmount: number;
  loyaltyPoints: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  currency: string;
}

export interface APIBooking {
  bookingId: number;
  bookingCode?: string;
  status: string;
  createdAt?: string;
  checkInDate: string;
  checkOutDate: string;
  checkInTime?: string;
  checkOutTime?: string;
  totalGuests: number;
  nights: number;
  days: number;
  isBalancePaid: boolean;
  financials: BookingFinancials;
  rewardPointsEarned: number;
  items: BookingItem[];
}

export interface MyBookingsResponse {
  active: APIBooking[];
  past: APIBooking[];
}

export interface FormattedBooking {
  id: number;
  bookingCode?: string;
  createdAt?: string;
  title: string;
  image: string;
  nights: number;
  days?: number;
  checkIn: string;
  checkOut: string;
  checkInTime?: string;
  checkOutTime?: string;
  depositPaid: number;
  balanceDue: number;
  status: string;
  paymentStatus: string;
  guests?: number;
  adults?: number;
  children?: number;
  price?: string | null;
  totalGuests?: number;
  items?: BookingItem[];
  guestsAdded?: number;
  quantity?: number;
  financials?: BookingFinancials;
}

// ... existing code ...

export type FormatBookingDateInput = {
  /** ISO (or parseable) stay date from the API */
  dateString?: string;
  /**
   * Optional policy check-in/out time when the API sends it separately.
   * `checkInDate` is often midnight/UTC-only; use this for the guest-facing clock.
   */
  policyTime?: string | null;
  /** Fallback when policy time is missing or unparseable */
  defaultTime?: string;
};

/**
 * One formatted label for check-in or check-out. Pass `policyTime` only when the
 * API provides it separately from `dateString`.
 */
export const formatBookingDate = ({
  dateString,
  policyTime,
  defaultTime,
}: FormatBookingDateInput): string => {
  if (!dateString) return "";

  const datePart = getDateFormat(
    dateString,
    DateFormat.SHORT_WEEKDAY_MONTH_DAY_YEAR
  );
  if (datePart === "N/A") return "";

  const policyTrimmed = policyTime?.trim();
  if (!policyTrimmed) {
    return defaultTime ? `${datePart}, ${defaultTime}` : datePart;
  }

  const timePart = getDateFormat(policyTrimmed, DateFormat.TIME_IN_12_HOURS);
  const time = timePart && timePart !== "N/A" ? timePart : (defaultTime ?? "");

  return time ? `${datePart}, ${time}` : datePart;
};

export const mapBookingToUI = (booking: APIBooking): FormattedBooking => {
  const mainItem = booking.items?.[0] || ({} as BookingItem);

  // Provide fallback values when items array is empty
  const title = mainItem.title || `Booking #${booking.bookingId}`;
  const firstFromGallery =
    Array.isArray(mainItem.imageUrls) && mainItem.imageUrls.length > 0
      ? mainItem.imageUrls[0]
      : undefined;
  const imageUrl =
    (typeof firstFromGallery === "string" && firstFromGallery.trim()) ||
    (typeof mainItem.imageUrl === "string" && mainItem.imageUrl.trim()) ||
    "/images/default-booking.webp";
  const nights = booking.nights || 0;
  const days = booking.days || 0;
  const subtotal = parseApiAmount(booking.financials?.subtotal);
  const taxAmount = parseApiAmount(booking.financials?.taxAmount);
  const serviceFee = parseApiAmount(booking.financials?.serviceFee);
  const discountAmount = parseApiAmount(booking.financials?.discountAmount);
  const loyaltyPoints = parseApiAmount(booking.financials?.loyaltyPoints);
  const totalAmount = parseApiAmount(booking.financials?.totalAmount);
  const paidAmount = parseApiAmount(booking.financials?.paidAmount);
  const balanceDue = parseApiAmount(booking.financials?.balanceDue);
  const currency =
    typeof booking.financials?.currency === "string"
      ? booking.financials.currency
      : "USD";

  return {
    id: booking.bookingId,
    bookingCode: booking.bookingCode,
    createdAt: booking.createdAt || "",
    title: title,
    image: imageUrl,
    nights: nights,
    days: days,
    financials: {
      subtotal,
      taxAmount,
      serviceFee,
      discountAmount,
      loyaltyPoints,
      totalAmount,
      paidAmount,
      balanceDue,
      currency,
    },
    checkIn: formatBookingDate({
      dateString: booking.checkInDate,
      policyTime: booking.checkInTime,
      defaultTime: DEFAULT_CHECK_IN_TIME,
    }),
    checkOut: formatBookingDate({
      dateString: booking.checkOutDate,
      policyTime: booking.checkOutTime,
      defaultTime: DEFAULT_CHECK_OUT_TIME,
    }),
    checkInTime: booking.checkInTime,
    checkOutTime: booking.checkOutTime,
    depositPaid: paidAmount,
    balanceDue,
    status: booking.status,
    paymentStatus: booking.isBalancePaid ? "Paid" : "Balance Due",
    guests: booking.totalGuests || 0,
    adults: mainItem.adultsCount || 0,
    children: mainItem.childrenCount || 0,
    price: totalAmount ? getCurrencyFormat(totalAmount) : null,
    totalGuests: booking.totalGuests || 0,
    items: booking.items || [],
    guestsAdded: 0,
    quantity: mainItem.quantity || 1,
  };
};

const parseApiAmount = (value: unknown, fallback = 0): number => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const numericValue = Number(value.replace(/[^0-9.-]/g, ""));
    return Number.isFinite(numericValue) ? numericValue : fallback;
  }

  if (value && typeof value === "object") {
    const nestedValues = Object.values(value as Record<string, unknown>);
    for (const nestedValue of nestedValues) {
      const parsed = parseApiAmount(nestedValue, Number.NaN);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return fallback;
};

const isNumericIdentifier = (value: string) => /^\d+$/.test(value.trim());

const getBookingDetailsImage = (booking: BookingDetailsResponse) => {
  const firstUnit = booking.units?.[0];
  const imageCandidate = firstUnit?.productImages?.[0];
  //@ts-expect-error explicitly ignore the type error
  const imageUrl = imageCandidate?.imageUrl || imageCandidate?.url;
  return imageUrl || "/images/default-booking.webp";
};

export const mapBookingDetailsToUI = (
  booking: BookingDetailsResponse
): FormattedBooking => {
  const firstUnit = booking.units?.[0];
  const adults =
    booking.guestCountBreakdown?.adult ?? firstUnit?.attribute?.adult ?? 0;
  const children =
    booking.guestCountBreakdown?.child ?? firstUnit?.attribute?.child ?? 0;
  const nights =
    firstUnit?.rateSnapshot?.stayNight ??
    Math.max(
      0,
      Math.round(
        //@ts-expect-error explicitly ignore the type error
        (new Date(booking.checkOutDate).getTime() -
          //@ts-expect-error explicitly ignore the type error
          new Date(booking.checkInDate).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    );
  const subtotal = parseApiAmount(booking.pricing?.subtotal);
  const taxAmount = parseApiAmount(booking.pricing?.taxAmount);
  const serviceFee = parseApiAmount(booking.pricing?.serviceFee);
  const discountAmount = parseApiAmount(booking.pricing?.discountAmount);
  const totalAmount = parseApiAmount(
    booking.pricing?.totalAmount,
    parseApiAmount(booking.totalAmount)
  );

  return {
    id: Number(booking.bookingId),
    bookingCode: booking.bookingCode,
    createdAt: booking.createdAt || "",
    title: firstUnit?.product?.name || `Booking #${booking.bookingId}`,
    image: getBookingDetailsImage(booking),
    nights,
    days: nights + 1,
    checkIn: formatBookingDate({
      dateString: booking.checkInDate,
      policyTime: firstUnit?.policySnapshot?.checkInTime ?? undefined,
      defaultTime: DEFAULT_CHECK_IN_TIME,
    }),
    checkOut: formatBookingDate({
      dateString: booking.checkOutDate,
      policyTime: firstUnit?.policySnapshot?.checkOutTime ?? undefined,
      defaultTime: DEFAULT_CHECK_OUT_TIME,
    }),
    checkInTime: firstUnit?.policySnapshot?.checkInTime ?? undefined,
    checkOutTime: firstUnit?.policySnapshot?.checkOutTime ?? undefined,
    depositPaid: 0,
    balanceDue: 0,
    //@ts-expect-error explicitly ignore the type error
    status: booking.status,
    //@ts-expect-error explicitly ignore the type error
    paymentStatus: booking.status,
    guests: booking.totalGuests ?? 0,
    adults,
    children,
    price: totalAmount ? getCurrencyFormat(totalAmount) : null,
    totalGuests: booking.totalGuests ?? 0,
    guestsAdded: firstUnit?.guests?.length ?? 0,
    quantity: firstUnit?.quantity ?? 1,
    financials: {
      subtotal,
      taxAmount,
      serviceFee,
      discountAmount,
      loyaltyPoints: 0,
      totalAmount,
      paidAmount: 0,
      balanceDue: 0,
      currency: booking.pricing?.currency || "USD",
    },
  };
};

/**
 * Service to fetch user bookings.
 * Handles the specific logic of unwrapping the API response and returning active/past lists.
 */
export const bookingService = {
  fetchUserBookings: async (): Promise<MyBookingsResponse> => {
    try {
      const response = await getMyBookings();
      return response;
    } catch (error) {
      console.error("Error fetching user bookings:", error);
      throw error;
    }
  },

  /**
   * Fetch and format bookings for a specific type (active/past)
   */
  getFormattedBookings: async (
    type: "active" | "past" = "active"
  ): Promise<FormattedBooking[]> => {
    const data = await bookingService.fetchUserBookings();
    console.log("API Response:", data);
    console.log("Booking type requested:", type);

    const list = data[type] || [];
    console.log(`${type} bookings count:`, list.length);
    console.log(`${type} bookings raw:`, list);

    const formatted = list.map(mapBookingToUI);
    console.log(`${type} bookings formatted:`, formatted);

    return formatted;
  },

  getFormattedBookingByIdentifier: async (
    identifier: string
  ): Promise<FormattedBooking> => {
    const parseBookingResponse = (
      payload: BookingDetailsResponse | { data?: BookingDetailsResponse }
    ): BookingDetailsResponse =>
      ("data" in payload && payload.data
        ? payload.data
        : payload) as BookingDetailsResponse;

    const fetchBooking = async (
      value: string
    ): Promise<BookingDetailsResponse> => {
      const response = (await getBookingByIdentifier(value)) as
        | BookingDetailsResponse
        | { data?: BookingDetailsResponse };
      return parseBookingResponse(response);
    };

    const normalizedIdentifier = identifier.trim();

    try {
      // Always try booking ID first.
      const booking = await fetchBooking(normalizedIdentifier);
      return mapBookingDetailsToUI(booking);
    } catch (primaryError) {
      // If ID lookup fails, resolve booking code from list and retry by code.
      if (!isNumericIdentifier(normalizedIdentifier)) {
        throw primaryError;
      }

      try {
        const userBookings = await bookingService.fetchUserBookings();
        const allBookings = [
          ...(userBookings.active || []),
          ...(userBookings.past || []),
        ];
        const matchedBooking = allBookings.find(
          (item) => String(item.bookingId) === normalizedIdentifier
        );
        const fallbackBookingCode = matchedBooking?.bookingCode?.trim();

        if (!fallbackBookingCode) {
          throw primaryError;
        }

        const bookingByCode = await fetchBooking(fallbackBookingCode);
        return mapBookingDetailsToUI(bookingByCode);
      } catch {
        throw primaryError;
      }
    }
  },
};
