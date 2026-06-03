import { REQUEST_TAGS_CONFIG } from "@/constants/booking";
import type {
  BookingConfirmationBookingRequest,
  BookingConfirmationDetails,
  ParsedSpecialRequests,
} from "@/types/booking-details";
import { getDateFormat } from "@/lib/utils";
import { DateFormat } from "@/types/utils";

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

/** Map POST /booking-requests row fields to the summary UI shape. */
export function parseSpecialRequestsFromBookingRequest(
  request: BookingConfirmationBookingRequest
): ParsedSpecialRequests | null {
  const iso = request.specialRequestEstimatedArrival;
  const estimatedLabel = iso?.trim()
    ? getDateFormat(iso, DateFormat.TIME_IN_12_HOURS)
    : "";

  const parsed: ParsedSpecialRequests = {
    earlyArrival: request.specialRequestEarlyArrival === true,
    specialOccasion: request.specialRequestSpecialOccasion === true,
    dietarySpecifications: request.specialRequestDietary === true,
    memorableStayRequest: request.bookingRequestMessage?.trim() || "",
    iataNumber: request.specialRequestIataNumber?.trim() || "",
    estimatedArrivalTime: estimatedLabel === "N/A" ? "" : estimatedLabel,
  };
  return hasSpecialRequestContent(parsed) ? parsed : null;
}

/**
 * Prefer SPECIAL `booking_request_master` row from confirmation-details;
 * otherwise legacy `bookings.special_requests` JSON.
 */
export function resolveSubmittedSpecialRequests(
  booking: BookingConfirmationDetails
): ParsedSpecialRequests | null {
  const requests = booking.bookingRequests;
  if (requests?.length) {
    const specialRequest = requests.find(
      (request) => request.bookingRequestType === "SPECIAL"
    );
    if (specialRequest) {
      const fromBookingRequest =
        parseSpecialRequestsFromBookingRequest(specialRequest);
      if (fromBookingRequest) return fromBookingRequest;
    }
  }

  return parseSpecialRequestsFromBooking(booking.specialRequests);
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
