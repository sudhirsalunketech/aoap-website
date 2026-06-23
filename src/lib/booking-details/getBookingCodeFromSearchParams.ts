/** Reads booking identifier from query params (`booking-code`, `bookingId`, or `booking-id`). */
export function getBookingCodeFromSearchParams(
  searchParams: Pick<URLSearchParams, "get">
): string {
  const raw =
    searchParams.get("booking-code") ?? searchParams.get("bookingId") ?? "";
  return raw.replace(/^#/, "").trim();
}
