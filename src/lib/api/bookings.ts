import api from "./axios";
// import type { Booking } from "@/store/features/booking/types";

export const getBookingById = (id: string) => {
  return api.get(`/bookings/${id}`);
};
