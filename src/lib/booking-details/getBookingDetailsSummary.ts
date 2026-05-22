import { getFullName } from "@/lib/utils";
import {
  BookingConfirmationDetails,
  BookingDetailsSummary,
} from "@/types/booking-details";

export function getBookingDetailsSummary(
  booking: BookingConfirmationDetails
): BookingDetailsSummary {
  const guest = booking.guest;
  const guestName = guest
    ? getFullName(guest.firstName, guest.lastName)
    : "Guest";

  const units = booking.units ?? [];
  const firstUnit = units[0];

  const totalGuests =
    booking.totalGuests ??
    units.reduce((sum, unit) => sum + (unit.guestsCount ?? 0), 0);

  return {
    guestName,
    bookingCode: booking.bookingCode?.trim() ?? "",
    units,
    checkInDate: firstUnit?.startDate ?? booking.checkInDate,
    checkOutDate: firstUnit?.endDate ?? booking.checkOutDate,
    stayNights: firstUnit?.rateSnapshot?.stayNight ?? 0,
    totalGuests,
  };
}
