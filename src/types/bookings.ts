export type Booking = {
  bookingId: number;
  bookingCode?: string;
  status: string;
  checkInDate: string;
  checkOutDate: string;
  checkInTime?: string;
  checkOutTime?: string;
  totalGuests: number;
  nights: number;
  days: number;
  isBalancePaid: boolean;
  paymentUrl?: string;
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
  upcoming?: Booking[];
};

/** GET /booking/my-active-upcoming-booking-codes */
export type ActiveUpcomingBookingCodeEntry = {
  bookingId: number;
  bookingCode?: string;
  status: string;
  checkInDate: string | null;
  checkOutDate: string | null;
};

export type ActiveUpcomingBookingCodesResponse = {
  guestId: string;
  active: ActiveUpcomingBookingCodeEntry[];
  upcoming: ActiveUpcomingBookingCodeEntry[];
};

export type GetBookingsResponse = {
  statusCode: number;
  message: string;
  data: Booking[];
  total: number;
  page: number;
  limit: number;
};

export type BookingIdOptionsLoadHint = "auth" | "empty";

export type BookingIdOptionsLoadResult = {
  codes: string[];
  hint?: BookingIdOptionsLoadHint;
};
