/** Supports `booking-code` and `booking_code` query params (Stripe/email links vary). */
export function getBookingCodeFromSearchParams(
  searchParams: Pick<URLSearchParams, "get">
): string {
  const raw =
    searchParams.get("booking-code") ?? searchParams.get("booking_code") ?? "";
  return raw.replace(/^#/, "").trim();
}
