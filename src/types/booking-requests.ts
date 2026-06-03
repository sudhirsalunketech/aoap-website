/** `booking_request_master.booking_request_type` */
export type BookingRequestType = "SPECIAL" | "NORMAL";

/** `booking_request_master.booking_request_status` */
export enum BookingRequestStatus {
  PENDING = "PENDING",
  SUBMITTED = "SUBMITTED",
  COMPLETED = "COMPLETED",
  REJECTED = "REJECTED",
}

export type ListBookingRequestsParams = {
  guestId?: string;
  bookingId?: string;
  bookingRequestType?: BookingRequestType;
  bookingRequestStatus?: string;
  page?: number;
  limit?: number;
  q?: string;
};

/** NORMAL — account “Send update request” (booking code + subject + message). */
export type CreateGuestUpdateRequestPayload = {
  bookingCode: string;
  subject: string;
  message: string;
};

export type BookingRequestRow = {
  bookingRequestId: string;
  bookingId: string;
  bookingCode?: string;
  bookingRequestType?: BookingRequestType | string;
  bookingRequestSubject: string;
  bookingRequestMessage: string;
  bookingRequestStatus: string;
  bookingRequestRaiseType?: string;
  bookingRequestRaiseBy?: string;
  specialRequestEarlyArrival?: boolean;
  specialRequestSpecialOccasion?: boolean;
  specialRequestDietary?: boolean;
  specialRequestIataNumber?: string | null;
  specialRequestEstimatedArrival?: string | null;
  createdAt?: string;
  updatedAt?: string;
  booking?: {
    bookingId?: string;
    bookingCode?: string;
    status?: string;
    checkInDate?: string;
    checkOutDate?: string;
  };
};

export type ListBookingRequestsResponse = {
  statusCode?: number;
  message?: string;
  data: BookingRequestRow[];
  total: number;
  page: number;
  limit: number;
};

export type BookingRequestsByCodeResponse = {
  statusCode?: number;
  message?: string;
  bookingId: string;
  bookingCode: string;
  total: number;
  data: BookingRequestRow[];
};

export type SingleBookingRequestResponse = {
  statusCode?: number;
  message?: string;
  data?: BookingRequestRow;
  success?: boolean;
};

export type UpdateBookingRequestPayload = {
  bookingId: string;
  bookingRequest: Record<string, unknown>;
};
