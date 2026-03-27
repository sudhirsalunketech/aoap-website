/** Key used to store the auth JWT token in localStorage */
export const AUTH_TOKEN_KEY = "token";

/** Key used to store the guest ID in localStorage */
export const GUEST_ID_KEY = "guestId";

/** Key used to store the return-to path for post-auth redirect */
export const AUTH_RETURN_TO_KEY = "authReturnTo";

/** Key used to pass prefill data to send update request view */
export const SEND_UPDATE_REQUEST_PREFILL_KEY = "sendUpdateRequestPrefill";

// --- Form date pickers (DOB, signup, checkout, etc.) --------------------------

/** Earliest year shown in year dropdowns and passed to `startMonth` for birth-date calendars. */
export const FORM_DATE_PICKER_EARLIEST_YEAR = 1920;

/**
 * Year used only when formatting month names (`MMMM`); any non–leap year avoids Feb 29 quirks.
 */
export const FORM_DATE_PICKER_MONTH_LABEL_REFERENCE_YEAR = 2020;
