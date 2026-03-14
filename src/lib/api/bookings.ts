import api from "./axios";
import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { getGuestIdFromToken } from "@/lib/utils";

export type Booking = {
  bookingId: number;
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
    imageUrl: string;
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

export const getBookingById = (id: string) => {
  return api.get(`/bookings/${id}`);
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
