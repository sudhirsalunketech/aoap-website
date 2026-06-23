import { BOOKING_STATUS_SET } from "@/constants/bookingStatus";
import {
  BookingStatus,
  type BookingPaymentStatusInput,
  type BookingStatusBadgeVariant,
} from "@/types/bookingStatus";

export const normalizeBookingStatus = (
  status?: string
): BookingStatus | null => {
  if (!status?.trim()) return null;

  const normalized = status.trim().toUpperCase().replace(/\s+/g, "_");
  return BOOKING_STATUS_SET.has(normalized)
    ? (normalized as BookingStatus)
    : null;
};

export const formatBookingStatusLabel = (status?: string): string => {
  const normalized = normalizeBookingStatus(status);
  if (!normalized) {
    if (!status?.trim()) return "Unknown";
    return status
      .trim()
      .split(/[_\s]+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  }

  return normalized
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
};

export const getBookingStatusHeading = (status?: string): string =>
  `Booking ${formatBookingStatusLabel(status)}`;

export const getBookingStatusBadgeVariant = (
  status?: string
): BookingStatusBadgeVariant => {
  switch (normalizeBookingStatus(status)) {
    case BookingStatus.CONFIRMED:
    case BookingStatus.PARTIALLY_CONFIRMED:
    case BookingStatus.CHECKED_IN:
    case BookingStatus.CHECKED_OUT:
    case BookingStatus.COMPLETED:
      return "confirmed";
    case BookingStatus.PENDING:
      return "pending";
    case BookingStatus.CANCELLED:
    case BookingStatus.FAILED:
    case BookingStatus.EXPIRED:
    case BookingStatus.NO_SHOW:
      return "cancelled";
    case BookingStatus.REFUND_INITIATED:
    case BookingStatus.REFUNDED:
    case BookingStatus.REFUND_PARTIAL:
      return "refund";
    default:
      return "neutral";
  }
};

export const formatPaymentStatusLabel = ({
  isBalancePaid,
  balanceDue,
}: BookingPaymentStatusInput): string => {
  if ((balanceDue ?? 0) > 0) return "Balance Due";
  if (isBalancePaid) return "Balance Payment Completed";
  return "Payment Pending";
};

export const getPaymentStatusBadgeVariant = ({
  isBalancePaid,
  balanceDue,
}: BookingPaymentStatusInput): BookingStatusBadgeVariant => {
  if ((balanceDue ?? 0) > 0) return "pending";
  if (isBalancePaid) return "neutral";
  return "pending";
};
