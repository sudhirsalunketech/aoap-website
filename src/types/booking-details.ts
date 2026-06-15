/** GET /booking/confirmation-details/:bookingId — full payload */

export type BookingConfirmationGuestCountBreakdown = {
  adult?: number;
  child?: number;
  pet?: number;
  total?: number;
};

export type BookingConfirmationUnitRateSnapshot = {
  source?: string;
  dateRange?: { end?: string; start?: string };
  stayNight?: number;
  productCode?: string;
  calculatedAt?: string;
  currencyCode?: string;
  productCodeId?: string;
  totalMinPrice?: number;
  numberOfGuests?: number;
  packageIncluded?: unknown[];
  taxPercent?: number;
  taxAmount?: number;
  totalWithTax?: number;
};

export type BookingConfirmationUnitPolicySnapshot = {
  isActive?: boolean;
  policyId?: string;
  createdAt?: string;
  updatedAt?: string;
  checkInTime?: string | null;
  petsAllowed?: boolean;
  checkOutTime?: string | null;
  smokingAllowed?: boolean;
  cancellationPolicy?: string | null;
  wheelchairAccessible?: boolean;
};

export type BookingConfirmationProductImage = {
  mediaId?: string | null;
  url?: string;
  mediaType?: string;
  orderNumber?: number;
  caption?: string | null;
};

export type BookingConfirmationUnit = {
  bookingUnitId?: string;
  productId?: number;
  unitId?: string;
  startDate?: string;
  endDate?: string;
  guestsCount?: number;
  quantity?: number;
  durationUnit?: string;
  lockCode?: string;
  rateSnapshot?: BookingConfirmationUnitRateSnapshot;
  policySnapshot?: BookingConfirmationUnitPolicySnapshot;
  attribute?: { adult?: number; child?: number; pet?: number };
  isActive?: boolean;
  guests?: unknown[];
  product?: {
    productId?: number;
    name?: string;
    productCode?: string;
  };
  unit?: { unitId?: string; name?: string; unitCode?: string };
  productImages?: BookingConfirmationProductImage[];
};

export type BookingConfirmationPricingBreakdownItem = {
  unitId?: string;
  quantity?: string;
  itemTotal?: number;
  productId?: string;
  taxAmount?: number;
  cartItemId?: string;
  taxPercent?: number;
  rateSnapshot?: BookingConfirmationUnitRateSnapshot;
  itemTotalWithTax?: number;
  unitPrice?: number;
};

export type BookingConfirmationPricing = {
  bookingPricingId?: string;
  subtotal?: number;
  taxAmount?: number;
  serviceFee?: number;
  discountAmount?: number;
  totalAmount?: number;
  currency?: string;
  pricingBreakdown?: BookingConfirmationPricingBreakdownItem[];
  createdAt?: string;
  updatedAt?: string;
};

export type BookingConfirmationPayment = {
  paymentId?: string;
  amount?: number;
  currency?: string;
  status?: string;
  paymentMethod?: string;
  transactionId?: string;
  paidAt?: string;
  createdAt?: string;
};

export type BookingConfirmationGuest = {
  guestId?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
};

/** SPECIAL row from `booking_request_master` (confirmation-details / booking detail). */
export type BookingConfirmationBookingRequest = {
  bookingRequestId?: string;
  bookingId?: string;
  bookingRequestType?: string;
  bookingRequestStatus?: string;
  bookingRequestSubject?: string;
  bookingRequestMessage?: string | null;
  specialRequestEarlyArrival?: boolean;
  specialRequestSpecialOccasion?: boolean;
  specialRequestDietary?: boolean;
  specialRequestIataNumber?: string | null;
  specialRequestEstimatedArrival?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type BookingConfirmationDetails = {
  bookingId?: string;
  bookingCode?: string;
  guestId?: string;
  cartId?: string;
  status?: string;
  checkInDate?: string;
  checkOutDate?: string;
  totalAmount?: number;
  totalGuests?: number;
  guestCountBreakdown?: BookingConfirmationGuestCountBreakdown;
  specialRequests?: string | null;
  bookingRequests?: BookingConfirmationBookingRequest[];
  cancellationReason?: string | null;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  units?: BookingConfirmationUnit[];
  pricing?: BookingConfirmationPricing;
  payments?: BookingConfirmationPayment[];
  guest?: BookingConfirmationGuest;
};

export type BookingDetailsSummary = {
  guestName: string;
  bookingCode: string;
  units: NonNullable<BookingConfirmationDetails["units"]>;
  checkInDate?: string;
  checkOutDate?: string;
  stayNights: number;
  totalGuests: number;
};

export type BookingPublicDetailsResponse = {
  booking?: BookingConfirmationDetails;
  guest?: BookingConfirmationGuest;
};

/** Alias for other booking detail endpoints that share this shape */
export type BookingDetailsResponse = BookingConfirmationDetails;

export interface bookingRequestType {
  specialRequestEarlyArrival: boolean;
  specialRequestSpecialOccasion: boolean;
  specialRequestDietary: boolean;
  specialRequestIataNumber?: string;
  /** ISO 8601 — check-in date + selected arrival time */
  specialRequestEstimatedArrival?: string;
  specialRequestEstimatedArrivalTime?: string; // display label, e.g. "3:00 PM"
  specialRequestMemorableStay?: string;
}
export interface BookingRequestPayload {
  bookingId: string | number;
  bookingRequest: bookingRequestType;
}

/**
 * Data returned from the API after successful creation
 */
export interface BookingRequestData {
  bookingRequestId: string;
  bookingId: string;
  bookingRequestSubject: string;
  bookingRequestMessage: string;
  bookingRequestStatus: string;
  bookingRequestRaiseType: string;
  specialRequestEarlyArrival: boolean;
  specialRequestSpecialOccasion: boolean;
  specialRequestDietary: boolean;
  specialRequestIataNumber: string | null;
  specialRequestEstimatedArrival: string | null; // note: different name from payload
  bookingRequestDate: string; // ISO date
  createdAt: string;
  updatedAt: string;
}

/**
 * Full API response envelope
 */
export interface BookingRequestResponse {
  statusCode: number; // 201 for success
  message: string;
  data: BookingRequestData;
  // optional fields shown in example:
  requestBodyExample?: BookingRequestPayload;
  bookingSpecialRequestsJsonExample?: {
    earlyArrival: boolean;
    specialOccasion: boolean;
    dietarySpecifications: boolean;
    memorableStayRequest: string;
    iataNumber: string;
    estimatedArrivalTime: string;
  };
}

export interface ParsedSpecialRequests {
  earlyArrival?: boolean;
  specialOccasion?: boolean;
  dietarySpecifications?: boolean;
  memorableStayRequest?: string;
  iataNumber?: string;
  estimatedArrivalTime?: string;
}
export interface BookingResponse {
  partialPaymentUrl?: string;
  message?: string;
  paymentType?: string;
}
