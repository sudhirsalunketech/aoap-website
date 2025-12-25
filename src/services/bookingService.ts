import { getMyBookings } from "@/lib/api/bookings";

// Define Types (Ideally these would be in a types definition file like @/types/bookings.ts)
// For now, defining here for clarity and strictness
export interface BookingItem {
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
}

export interface BookingFinancials {
  subtotal: number;
  taxAmount: number;
  serviceFee: number;
  discountAmount: number;
  loyaltyPoints: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  currency: string;
}

export interface APIBooking {
  bookingId: number;
  status: string;
  checkInDate: string;
  checkOutDate: string;
  totalGuests: number;
  nights: number;
  days: number;
  isBalancePaid: boolean;
  financials: BookingFinancials;
  rewardPointsEarned: number;
  items: BookingItem[];
}

export interface MyBookingsResponse {
  active: APIBooking[];
  past: APIBooking[];
}

export interface FormattedBooking {
  id: number;
  title: string;
  image: string;
  nights: number;
  days?: number;
  checkIn: string;
  checkOut: string;
  depositPaid: number;
  balanceDue: number;
  status: string;
  paymentStatus: string;
  guests?: number;
  adults?: number;
  children?: number;
  price?: string | null;
  totalGuests?: number;
  items?: BookingItem[];
  guestsAdded?: number;
  quantity?: number;
  financials?: BookingFinancials;
}

// ... existing code ...

/**
 * Format date string to "Fri, Nov 7, 2025 | 4:00 PM" format
 */
export const formatBookingDate = (dateString: string): string => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date
    .toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    })
    .replace(",", "");
};

export const mapBookingToUI = (booking: APIBooking): FormattedBooking => {
  const mainItem = booking.items?.[0] || ({} as BookingItem);

  // Provide fallback values when items array is empty
  const title = mainItem.title || `Booking #${booking.bookingId}`;
  const imageUrl = mainItem.imageUrl || "/images/default-booking.jpg"; // You can replace with actual default image path
  const nights = booking.nights || 0;
  const days = booking.days || 0;

  return {
    id: booking.bookingId,
    title: title,
    image: imageUrl,
    nights: nights,
    days: days,
    financials: booking.financials,
    checkIn: formatBookingDate(booking.checkInDate),
    checkOut: formatBookingDate(booking.checkOutDate),
    depositPaid: booking.financials?.paidAmount || 0,
    balanceDue: booking.financials?.balanceDue || 0,
    status: booking.status,
    paymentStatus: booking.isBalancePaid ? "Paid" : "Balance Due",
    guests: booking.totalGuests || 0,
    adults: mainItem.adultsCount || 0,
    children: mainItem.childrenCount || 0,
    price: booking.financials?.totalAmount
      ? `$${booking.financials.totalAmount}`
      : null,
    totalGuests: booking.totalGuests || 0,
    items: booking.items || [],
    guestsAdded: 0,
    quantity: mainItem.quantity || 1,
  };
};

/**
 * Service to fetch user bookings.
 * Handles the specific logic of unwrapping the API response and returning active/past lists.
 */
export const bookingService = {
  fetchUserBookings: async (): Promise<MyBookingsResponse> => {
    try {
      const response = await getMyBookings();
      // The Axios interceptor already returns 'response.data', but we cast to be safe
      return response as unknown as MyBookingsResponse;
    } catch (error) {
      console.error("Error fetching user bookings:", error);
      throw error;
    }
  },

  /**
   * Fetch and format bookings for a specific type (active/past)
   */
  getFormattedBookings: async (
    type: "active" | "past" = "active"
  ): Promise<FormattedBooking[]> => {
    const data = await bookingService.fetchUserBookings();
    console.log("API Response:", data);
    console.log("Booking type requested:", type);

    const list = data[type] || [];
    console.log(`${type} bookings count:`, list.length);
    console.log(`${type} bookings raw:`, list);

    const formatted = list.map(mapBookingToUI);
    console.log(`${type} bookings formatted:`, formatted);

    return formatted;
  },
};
