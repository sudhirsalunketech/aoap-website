import api from "./axios";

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

export const getBookings = async (
  guestId?: string,
  page?: number,
  limit?: number
): Promise<GetBookingsResponse> => {
  const params = new URLSearchParams();
  if (guestId) params.append("guestId", guestId);
  if (page !== undefined) params.append("page", page.toString());
  if (limit !== undefined) params.append("limit", limit.toString());

  const url = params.toString()
    ? `/bookings?${params.toString()}`
    : "/bookings";

  const response = await api.get<GetBookingsResponse>(url);
  return response as unknown as GetBookingsResponse;
};
