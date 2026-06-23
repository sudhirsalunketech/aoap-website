import {
  DEFAULT_CHECK_IN_TIME,
  DEFAULT_CHECK_OUT_TIME,
} from "@/constants/bookingDateContent";
import { getBookingByIdentifier, getMyBookings } from "@/lib/api/bookings";
import {
  getBookingUnitGuests,
  unwrapBookingUnitGuestsResponse,
} from "@/lib/api/bookingUnitGuests";
import {
  formatPaymentStatusLabel,
  getCurrencyFormat,
  getDateFormat,
  getNightDifference,
} from "@/lib/utils";
import { DateFormat } from "@/types/utils";

import type { BookingDetailsResponse } from "@/types/booking-details";

export interface BookingItem {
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
  guestsAdded?: number;
  bookingUnitId?: string;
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
  created_at?: string;
  updated_at?: string;
  checkInDate: string;
  checkOutDate: string;
  checkInTime?: string;
  checkOutTime?: string;
  totalGuests: number;
  nights: number;
  days: number;
  isBalancePaid: boolean;
  paymentUrl?: string;
  financials: BookingFinancials;
  rewardPointsEarned: number;
  items: BookingItem[];
}

export interface MyBookingsResponse {
  active: APIBooking[];
  past: APIBooking[];
  upcoming?: APIBooking[];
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
  isBalancePaid?: boolean;
  paymentUrl?: string;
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

export type FormatBookingDateInput = {
  dateString?: string;
  policyTime?: string | null;
  defaultTime?: string;
};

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

const num = (value: unknown, fallback = 0): number => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.replace(/[^0-9.-]/g, ""));
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
};

const str = (value: unknown, fallback = ""): string => {
  if (typeof value === "string" && value.trim()) return value.trim();
  return fallback;
};

const pickDateString = (...values: unknown[]): string => {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
};

type BookingCreatedAtInput = {
  createdAt?: string;
  updatedAt?: string;
  created_at?: string;
  updated_at?: string;
  pricing?: { createdAt?: string; updatedAt?: string };
  payments?: Array<{ paidAt?: string; createdAt?: string }>;
  units?: Array<{ rateSnapshot?: { calculatedAt?: string } }>;
};

const resolveBookingCreatedAt = (booking: BookingCreatedAtInput): string =>
  pickDateString(
    booking.createdAt,
    booking.created_at,
    booking.updatedAt,
    booking.updated_at,
    booking.pricing?.createdAt,
    booking.pricing?.updatedAt,
    booking.payments?.find((payment) => payment.paidAt)?.paidAt,
    booking.payments?.[0]?.paidAt,
    booking.payments?.[0]?.createdAt,
    booking.units?.[0]?.rateSnapshot?.calculatedAt
  );

export const mapBookingToUI = (booking: APIBooking): FormattedBooking => {
  const items = (booking.items ?? []).map((item) => {
    const adultsCount = item.adultsCount ?? 0;
    const childrenCount = item.childrenCount ?? 0;
    const quantity =
      typeof item.quantity === "number" && Number.isFinite(item.quantity)
        ? item.quantity
        : Number(item.quantity) || 1;
    const itemPrice = num(item.price, Number.NaN);

    return {
      ...item,
      quantity,
      adultsCount,
      childrenCount,
      guestsCount: adultsCount + childrenCount || item.guestsCount || 0,
      price: Number.isFinite(itemPrice)
        ? getCurrencyFormat(itemPrice)
        : item.price || "",
    };
  });

  const mainItem = items[0] || ({} as BookingItem);
  const titles = items.map((item) => item.title).filter(Boolean);
  const firstFromGallery = mainItem.imageUrls?.[0];
  const imageUrl =
    firstFromGallery?.trim() ||
    mainItem.imageUrl?.trim() ||
    "/images/default-booking.webp";
  const totalAmount = num(booking.financials?.totalAmount);
  const paidAmount = num(booking.financials?.paidAmount);
  let balanceDue = num(booking.financials?.balanceDue);
  if (!booking.isBalancePaid && balanceDue <= 0 && totalAmount > paidAmount) {
    balanceDue = totalAmount - paidAmount;
  }

  return {
    id: booking.bookingId,
    bookingCode: booking.bookingCode,
    createdAt: resolveBookingCreatedAt(booking),
    title:
      titles.length > 0 ? titles.join(", ") : `Booking #${booking.bookingId}`,
    image: imageUrl,
    nights: booking.nights || 0,
    days: booking.days || 0,
    financials: {
      subtotal: num(booking.financials?.subtotal),
      taxAmount: num(booking.financials?.taxAmount),
      serviceFee: num(booking.financials?.serviceFee),
      discountAmount: num(booking.financials?.discountAmount),
      loyaltyPoints: num(booking.financials?.loyaltyPoints),
      totalAmount,
      paidAmount,
      balanceDue,
      currency: str(booking.financials?.currency) || "USD",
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
    isBalancePaid: booking.isBalancePaid,
    paymentUrl: booking.paymentUrl,
    paymentStatus: formatPaymentStatusLabel({
      isBalancePaid: booking.isBalancePaid,
      balanceDue,
    }),
    guests: booking.totalGuests || 0,
    adults: mainItem.adultsCount || 0,
    children: mainItem.childrenCount || 0,
    price: totalAmount ? getCurrencyFormat(totalAmount) : null,
    totalGuests: booking.totalGuests || 0,
    items,
    guestsAdded: 0,
    quantity: mainItem.quantity || 1,
  };
};

export const mapBookingDetailsToUI = (
  booking: BookingDetailsResponse
): FormattedBooking => {
  const units = booking.units ?? [];
  const items: BookingItem[] = units.map((unit) => {
    const nights =
      unit.rateSnapshot?.stayNight && unit.rateSnapshot.stayNight > 0
        ? unit.rateSnapshot.stayNight
        : getNightDifference(
            unit.startDate ?? booking.checkInDate ?? "",
            unit.endDate ?? booking.checkOutDate ?? ""
          );

    const imageCandidate = unit.productImages?.[0];
    const imageUrl =
      (typeof imageCandidate?.url === "string" && imageCandidate.url.trim()) ||
      (typeof (imageCandidate as { imageUrl?: string } | undefined)
        ?.imageUrl === "string" &&
        (imageCandidate as { imageUrl: string }).imageUrl.trim()) ||
      "/images/default-booking.webp";

    const breakdown = booking.pricing?.pricingBreakdown?.find(
      (entry) =>
        (unit.unitId && entry.unitId === unit.unitId) ||
        (unit.productId != null && entry.productId === String(unit.productId))
    );
    const itemTotal = breakdown?.itemTotalWithTax ?? breakdown?.itemTotal;
    const adultsCount = unit.attribute?.adult ?? 0;
    const childrenCount = unit.attribute?.child ?? 0;

    return {
      title: unit.product?.name || unit.unit?.name || "Accommodation",
      imageUrl,
      imageUrls: unit.productImages
        ?.map((image) => image.url)
        .filter((url): url is string => Boolean(url?.trim())),
      guestsCount: adultsCount + childrenCount || unit.guestsCount || 0,
      nights,
      days: nights + 1,
      checkIn: formatBookingDate({
        dateString: unit.startDate ?? booking.checkInDate,
        policyTime: unit.policySnapshot?.checkInTime,
        defaultTime: DEFAULT_CHECK_IN_TIME,
      }),
      checkOut: formatBookingDate({
        dateString: unit.endDate ?? booking.checkOutDate,
        policyTime: unit.policySnapshot?.checkOutTime,
        defaultTime: DEFAULT_CHECK_OUT_TIME,
      }),
      adultsCount,
      childrenCount,
      price: itemTotal != null ? getCurrencyFormat(itemTotal) : "",
      quantity: unit.quantity ?? 1,
      guestsAdded: Array.isArray(unit.guests) ? unit.guests.length : 0,
      bookingUnitId: unit.bookingUnitId
        ? String(unit.bookingUnitId)
        : undefined,
    };
  });

  const firstUnit = units[0];
  const titles = items.map((item) => item.title).filter(Boolean);
  const totalAmount = num(
    booking.pricing?.totalAmount,
    num(booking.totalAmount)
  );

  return {
    id: Number(booking.bookingId),
    bookingCode: booking.bookingCode,
    createdAt: resolveBookingCreatedAt(booking),
    title:
      titles.length > 0
        ? titles.join(", ")
        : firstUnit?.product?.name || `Booking #${booking.bookingId}`,
    image: items[0]?.imageUrl || "/images/default-booking.webp",
    nights: items[0]?.nights ?? 0,
    days: (items[0]?.nights ?? 0) + 1,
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
    adults:
      booking.guestCountBreakdown?.adult ?? firstUnit?.attribute?.adult ?? 0,
    children:
      booking.guestCountBreakdown?.child ?? firstUnit?.attribute?.child ?? 0,
    price: totalAmount ? getCurrencyFormat(totalAmount) : null,
    totalGuests: booking.totalGuests ?? 0,
    items,
    guestsAdded: items.reduce((sum, item) => sum + (item.guestsAdded ?? 0), 0),
    quantity: firstUnit?.quantity ?? 1,
    financials: {
      subtotal: num(booking.pricing?.subtotal),
      taxAmount: num(booking.pricing?.taxAmount),
      serviceFee: num(booking.pricing?.serviceFee),
      discountAmount: num(booking.pricing?.discountAmount),
      loyaltyPoints: 0,
      totalAmount,
      paidAmount: 0,
      balanceDue: 0,
      currency: booking.pricing?.currency || "USD",
    },
  };
};

export const bookingService = {
  fetchUserBookings: async (): Promise<MyBookingsResponse> => {
    try {
      return await getMyBookings();
    } catch (error) {
      console.error("Error fetching user bookings:", error);
      throw error;
    }
  },

  getFormattedBookings: async (
    type: "active" | "past" = "active"
  ): Promise<FormattedBooking[]> => {
    const data = await bookingService.fetchUserBookings();
    return (data[type] || []).map(mapBookingToUI);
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

    const enrichBookingCreatedAt = async (
      booking: FormattedBooking,
      lookupValue: string
    ): Promise<FormattedBooking> => {
      if (booking.createdAt) return booking;

      try {
        const detail = await fetchBooking(lookupValue);
        const createdAt = resolveBookingCreatedAt(detail);
        return createdAt ? { ...booking, createdAt } : booking;
      } catch {
        return booking;
      }
    };

    const withGuestCounts = async (
      booking: FormattedBooking
    ): Promise<FormattedBooking> => {
      if (!booking.bookingCode && booking.id == null) return booking;

      try {
        const response = await getBookingUnitGuests({
          bookingCode: booking.bookingCode,
          bookingId: booking.id,
        });
        const data =
          unwrapBookingUnitGuestsResponse(response) ??
          unwrapBookingUnitGuestsResponse({ data: response });
        if (!data?.units?.length) return booking;

        const items = (booking.items ?? []).map((item, index) => {
          const unit =
            (item.bookingUnitId &&
              data.units.find(
                (u) => String(u.bookingUnitId) === item.bookingUnitId
              )) ||
            data.units[index];
          if (!unit) return item;

          const slots =
            (item.adultsCount ?? 0) + (item.childrenCount ?? 0) ||
            item.guestsCount;
          const added = (unit.guests ?? []).filter(
            (guest) => guest.isActive !== false
          ).length;

          return {
            ...item,
            bookingUnitId:
              item.bookingUnitId ?? String(unit.bookingUnitId ?? ""),
            guestsCount: slots,
            guestsAdded: Math.min(added, slots),
          };
        });

        return {
          ...booking,
          items,
          guestsAdded: items.reduce(
            (sum, item) => sum + (item.guestsAdded ?? 0),
            0
          ),
        };
      } catch {
        return booking;
      }
    };

    const normalizedIdentifier = identifier.trim();

    try {
      const userBookings = await bookingService.fetchUserBookings();
      const matchedListBooking = [
        ...(userBookings.active ?? []),
        ...(userBookings.upcoming ?? []),
        ...(userBookings.past ?? []),
      ].find(
        (b) =>
          b.bookingCode?.trim() === normalizedIdentifier ||
          String(b.bookingId) === normalizedIdentifier
      );
      if (matchedListBooking?.items?.length) {
        const mappedBooking = mapBookingToUI(matchedListBooking);
        const lookupValue =
          matchedListBooking.bookingCode?.trim() || normalizedIdentifier;
        return withGuestCounts(
          await enrichBookingCreatedAt(mappedBooking, lookupValue)
        );
      }
    } catch {
      // Fall back to booking detail endpoint below.
    }

    try {
      const booking = await fetchBooking(normalizedIdentifier);
      return withGuestCounts(mapBookingDetailsToUI(booking));
    } catch (primaryError) {
      if (!/^\d+$/.test(normalizedIdentifier)) {
        throw primaryError;
      }

      try {
        const userBookings = await bookingService.fetchUserBookings();
        const matchedBooking = [
          ...(userBookings.active ?? []),
          ...(userBookings.upcoming ?? []),
          ...(userBookings.past ?? []),
        ].find(
          (b) =>
            b.bookingCode?.trim() === normalizedIdentifier ||
            String(b.bookingId) === normalizedIdentifier
        );
        const fallbackBookingCode = matchedBooking?.bookingCode?.trim();

        if (!fallbackBookingCode) {
          throw primaryError;
        }

        if (matchedBooking?.items?.length) {
          const mappedBooking = mapBookingToUI(matchedBooking);
          const lookupValue = fallbackBookingCode || normalizedIdentifier;
          return withGuestCounts(
            await enrichBookingCreatedAt(mappedBooking, lookupValue)
          );
        }

        const bookingByCode = await fetchBooking(fallbackBookingCode);
        return withGuestCounts(mapBookingDetailsToUI(bookingByCode));
      } catch {
        throw primaryError;
      }
    }
  },
};
