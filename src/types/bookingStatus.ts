export enum BookingStatus {
  PENDING = "PENDING",
  PARTIALLY_CONFIRMED = "PARTIALLY_CONFIRMED",
  CONFIRMED = "CONFIRMED",
  CANCELLED = "CANCELLED",
  CHECKED_IN = "CHECKED_IN",
  CHECKED_OUT = "CHECKED_OUT",
  NO_SHOW = "NO_SHOW",
  EXPIRED = "EXPIRED",
  FAILED = "FAILED",
  REFUND_INITIATED = "REFUND_INITIATED",
  REFUNDED = "REFUNDED",
  REFUND_PARTIAL = "REFUND_PARTIAL",
  COMPLETED = "COMPLETED",
}

export type BookingStatusBadgeVariant =
  | "confirmed"
  | "pending"
  | "cancelled"
  | "refund"
  | "neutral";

export type BookingPaymentStatusInput = {
  isBalancePaid?: boolean;
  balanceDue?: number;
};
