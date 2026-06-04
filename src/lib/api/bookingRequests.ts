import type {
  BookingRequestPayload,
  BookingRequestResponse as SpecialBookingRequestResponse,
} from "@/types/booking-details";
import type {
  BookingRequestsByCodeResponse,
  BookingRequestType,
  CreateGuestUpdateRequestPayload,
  ListBookingRequestsParams,
  ListBookingRequestsResponse,
  SingleBookingRequestResponse,
  UpdateBookingRequestPayload,
} from "@/types/booking-requests";
import axiosAPI from "./axios";

// ——— API map (single surface: /booking-requests) ———

/**
 * POST /booking-requests — SPECIAL (`{ bookingId, bookingRequest }`).
 * POST /booking-requests — NORMAL (`{ bookingCode, subject, message }`) — same URL.
 */

/** Check-in special request (tags, IATA, ETA, memorable stay). */
export async function submitBookingRequest(
  payload: BookingRequestPayload
): Promise<SpecialBookingRequestResponse> {
  const response = await axiosAPI.post<SpecialBookingRequestResponse>(
    "/booking-requests",
    payload
  );
  return response as unknown as SpecialBookingRequestResponse;
}

/** @deprecated Use createSpecialBookingRequest */

/** POST /booking-requests — NORMAL (booking code + subject + message). */
export async function createGuestUpdateRequest(
  payload: CreateGuestUpdateRequestPayload
): Promise<SingleBookingRequestResponse> {
  const response = await axiosAPI.post<SingleBookingRequestResponse>(
    "/booking-requests",
    payload
  );
  return response as unknown as SingleBookingRequestResponse;
}

/** GET /booking-requests — list for authenticated guest (omit bookingRequestType for all). */
export async function listBookingRequests(
  params: ListBookingRequestsParams = {}
): Promise<ListBookingRequestsResponse> {
  const response = await axiosAPI.get<ListBookingRequestsResponse>(
    "/booking-requests",
    { params }
  );
  return response as unknown as ListBookingRequestsResponse;
}

/** GET /booking-requests/by-booking-code/:bookingCode */
export async function getBookingRequestsByBookingCode(
  bookingCode: string,
  bookingRequestType?: BookingRequestType
): Promise<BookingRequestsByCodeResponse> {
  const response = await axiosAPI.get<BookingRequestsByCodeResponse>(
    `/booking-requests/by-booking-code/${encodeURIComponent(bookingCode)}`,
    { params: bookingRequestType ? { bookingRequestType } : undefined }
  );
  return response as unknown as BookingRequestsByCodeResponse;
}

/** GET /booking-requests/:id */
export async function getBookingRequestById(
  id: string
): Promise<SingleBookingRequestResponse> {
  const response = await axiosAPI.get<SingleBookingRequestResponse>(
    `/booking-requests/${encodeURIComponent(id)}`
  );
  return response as unknown as SingleBookingRequestResponse;
}

/** PUT /booking-requests/:id */
export async function updateBookingRequest(
  id: string,
  payload: UpdateBookingRequestPayload
): Promise<SingleBookingRequestResponse> {
  const response = await axiosAPI.put<SingleBookingRequestResponse>(
    `/booking-requests/${encodeURIComponent(id)}`,
    payload
  );
  return response as unknown as SingleBookingRequestResponse;
}

/** DELETE /booking-requests/:id */
export async function deleteBookingRequest(
  id: string
): Promise<SingleBookingRequestResponse> {
  const response = await axiosAPI.delete<SingleBookingRequestResponse>(
    `/booking-requests/${encodeURIComponent(id)}`
  );
  return response as unknown as SingleBookingRequestResponse;
}
