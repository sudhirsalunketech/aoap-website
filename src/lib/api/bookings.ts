import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { getGuestIdFromToken } from "@/lib/utils";
import api from "./axios";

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

export type BookingDetailsResponse = {
  bookingId: string;
  bookingCode: string;
  status: string;
  checkInDate: string;
  checkOutDate: string;
  totalAmount: number;
  totalGuests: number;
  guestCountBreakdown?: {
    adult?: number;
    child?: number;
    pet?: number;
    total?: number;
  };
  units?: Array<{
    guestsCount?: number;
    quantity?: number;
    startDate?: string;
    endDate?: string;
    product?: {
      name?: string;
    };
    attribute?: {
      adult?: number;
      child?: number;
      pet?: number;
    };
    productImages?: Array<{
      imageUrl?: string;
      url?: string;
    }>;
    rateSnapshot?: {
      stayNight?: number;
    };
    guests?: unknown[];
  }>;
  pricing?: {
    subtotal?: number;
    taxAmount?: number;
    serviceFee?: number;
    discountAmount?: number;
    totalAmount?: number;
    currency?: string;
  };
};

export const getBookingByIdentifier = (identifier: string) => {
  return api.get<BookingDetailsResponse>(
    `/booking/${encodeURIComponent(identifier)}`
  );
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
