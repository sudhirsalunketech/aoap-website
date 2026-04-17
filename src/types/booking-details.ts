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
  cancellationReason?: string | null;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  units?: BookingConfirmationUnit[];
  pricing?: BookingConfirmationPricing;
  payments?: BookingConfirmationPayment[];
  guest?: BookingConfirmationGuest;
};

export type BookingPublicDetailsResponse = {
  booking?: BookingConfirmationDetails;
  guest?: BookingConfirmationGuest;
};

/** Alias for other booking detail endpoints that share this shape */
export type BookingDetailsResponse = BookingConfirmationDetails;
