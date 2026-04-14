/** Key used to store the auth JWT token in localStorage */
export const AUTH_TOKEN_KEY = "token";

/** Key used to store the guest ID in localStorage */
export const GUEST_ID_KEY = "guestId";

/** Key used to store the return-to path for post-auth redirect */
export const AUTH_RETURN_TO_KEY = "authReturnTo";

/** Key used to pass prefill data to send update request view */
export const SEND_UPDATE_REQUEST_PREFILL_KEY = "sendUpdateRequestPrefill";

/** Set before navigating to booking details so the Add Guest modal opens once */
export const BOOKING_DETAILS_OPEN_GUEST_MODAL_KEY =
  "bookingDetailsOpenGuestModal";

/** Set when create-checkout-session returns a booking id, before redirect to payment (Stripe). */
export const POST_STRIPE_BOOKING_ID_KEY = "postStripeBookingId";
