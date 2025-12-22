import axiosAPI from "./axios";

// API Request Types
export type CreateBookingRequestPayload = {
  bookingId: string;
  bookingRequestSubject: string;
  bookingRequestMessage: string;
};

export type UpdateBookingRequestPayload = {
  subject?: string;
  message?: string;
  status?: "SUBMITTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
};

// API Response Types
export type BookingRequest = {
  bookingRequestId: string;
  bookingId: string;
  booking?: {
    bookingId: string;
    guestId: string;
    status: string;
    checkInDate: string;
    checkOutDate: string;
    totalAmount: string;
    totalGuests: number;
    specialRequests: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  };
  bookingRequestDate: string;
  bookingDate: string | null;
  bookingRequestSubject: string;
  bookingRequestMessage: string;
  bookingRequestStatus: string;
  bookingRequestRaiseType: string;
  bookingRequestRaiseBy: string;
  createdAt: string;
  updatedAt: string;
};

export type BookingRequestResponse = {
  statusCode: number;
  message: string;
  data?: BookingRequest;
};

export type GetBookingRequestsResponse = {
  statusCode: number;
  message: string;
  data: BookingRequest[];
  total: number;
  page: number;
  limit: number;
};

/**
 * Get all booking requests for the current user
 * @param guestId - Optional guest ID to filter by
 * @param page - Page number for pagination (optional)
 * @param limit - Number of items per page (optional)
 * @returns Promise resolving to the list of booking requests
 */
export const getBookingRequests = async (
  guestId?: string,
  page?: number,
  limit?: number
): Promise<GetBookingRequestsResponse> => {
  // Build query parameters
  const params = new URLSearchParams();
  if (guestId) params.append("guestId", guestId);
  if (page !== undefined) params.append("page", page.toString());
  if (limit !== undefined) params.append("limit", limit.toString());

  const url = params.toString()
    ? `/booking-requests?${params.toString()}`
    : "/booking-requests";

  const response = await axiosAPI.get<GetBookingRequestsResponse>(url);

  // Axios interceptor unwraps response.data, so response is already GetBookingRequestsResponse
  return response as unknown as GetBookingRequestsResponse;
};

/**
 * Get a single booking request by ID
 * @param id - The booking request ID
 * @returns Promise resolving to the booking request
 */
export const getBookingRequestById = async (
  id: string
): Promise<BookingRequestResponse> => {
  const response = await axiosAPI.get<BookingRequestResponse>(
    `/booking-requests/${id}`
  );

  // Axios interceptor unwraps response.data, so response is already BookingRequestResponse
  return response as unknown as BookingRequestResponse;
};

/**
 * Create a new booking request
 * @param payload - The booking request data to create
 * @returns Promise resolving to the response
 */
export const createBookingRequest = async (
  payload: CreateBookingRequestPayload
): Promise<BookingRequestResponse> => {
  const response = await axiosAPI.post<BookingRequestResponse>(
    `/booking-requests`,
    payload
  );

  // Axios interceptor unwraps response.data, so response is already BookingRequestResponse
  return response as unknown as BookingRequestResponse;
};

/**
 * Update an existing booking request by ID
 * @param id - The booking request ID
 * @param payload - The booking request data to update
 * @returns Promise resolving to the response
 */
export const updateBookingRequest = async (
  id: string,
  payload: UpdateBookingRequestPayload
): Promise<BookingRequestResponse> => {
  const response = await axiosAPI.put<BookingRequestResponse>(
    `/booking-requests/${id}`,
    payload
  );

  // Axios interceptor unwraps response.data, so response is already BookingRequestResponse
  return response as unknown as BookingRequestResponse;
};

/**
 * Delete a booking request by ID
 * @param id - The booking request ID
 * @returns Promise resolving to the response
 */
export const deleteBookingRequest = async (
  id: string
): Promise<BookingRequestResponse> => {
  const response = await axiosAPI.delete<BookingRequestResponse>(
    `/booking-requests/${id}`
  );

  // Axios interceptor unwraps response.data, so response is already BookingRequestResponse
  return response as unknown as BookingRequestResponse;
};
