import api, { bookingAPI } from "./axios";
import { getGuestIdFromToken } from "@/lib/utils";

export type Booking = {
  bookingId: string;
  guestId: string;
  status: string;
  checkInDate: string;
  checkOutDate: string;
  totalAmount: string;
  totalGuests: number;
  specialRequests?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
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

export const getMyBookings = () => {
  const guestId = getGuestIdFromToken();
  console.log("Guest ID for header:", guestId);
  console.log("Guest ID type:", typeof guestId);

  return bookingAPI.get(`/booking/my-bookings`, {
    headers: {
      "X-AOAP-SUB": guestId,
    },
  });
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
