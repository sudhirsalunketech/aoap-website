/** Reads the `booking-code` query param from public booking links. */
export function getBookingCodeFromSearchParams(
  searchParams: Pick<URLSearchParams, "get">
): string {
  const raw = searchParams.get("booking-code") ?? "";
  return raw.replace(/^#/, "").trim();
}
