import { REQUEST_TAGS_CONFIG } from "@/constants/booking";
import type { ParsedSpecialRequests } from "@/types/booking-details";

export function parseSpecialRequestsFromBooking(
  specialRequestsString?: string | null
): ParsedSpecialRequests | null {
  if (!specialRequestsString?.trim()) return null;

  try {
    const parsed = JSON.parse(specialRequestsString) as ParsedSpecialRequests;
    return hasSpecialRequestContent(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function hasSpecialRequestContent(
  requests: ParsedSpecialRequests
): boolean {
  const hasTag = REQUEST_TAGS_CONFIG.some(
    (tag) => requests[tag.key as keyof ParsedSpecialRequests]
  );

  return (
    hasTag ||
    Boolean(requests.memorableStayRequest?.trim()) ||
    Boolean(requests.iataNumber?.trim()) ||
    Boolean(requests.estimatedArrivalTime?.trim())
  );
}
