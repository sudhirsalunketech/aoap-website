/**
 * Config Keys Mapping
 *
 * Maps friendly constant names to actual API config keys.
 * This abstraction allows us to change API key names in one place
 * without updating the entire codebase.
 */

export const CONFIG_KEYS = {
  // Auth related
  SHOW_LOGIN_BUTTON: "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON",

  // Booking related
  ENABLE_BOOKING_ENGINE: "UI.FEATURE.BOOKING.ENABLE_BOOKING_ENGINE",
  SHOW_ALL_INCLUSIVE: "UI.FEATURE.BOOKING.SHOW_ALL_INCLUSIVE",
  CONTENT_SHOW_NEWS: "UI.FEATURE.CONTENT.SHOW_NEWS",
  CONTENT_SHOW_BLOGS: "UI.FEATURE.CONTENT.SHOW_BLOGS",
  CONTENT_SHOW_EVENTS: "UI.FEATURE.CONTENT.SHOW_EVENTS",
  SOCIAL_SHOW_SOCIAL_CAROUSEL: "UI.FEATURE.SOCIAL.SHOW_SOCIAL_CAROUSEL",
  IS_PARTIAL_PAYMENT_ENABLED: "UI.FEATURE.PAYMENT.ENABLE_PARTIAL_PAYMENT",
  IS_OFFER_DIALOG_ENABLED: "UI.FEATURE.WEBSITE.HOMEPAGE_POPUP_ENABLED",
  IS_MY_CART_ENABLED: "UI.FEATURE.BOOKING.SHOW_CART",

  // Booking limits (from API, with static fallbacks below)
  MAX_CHILDREN: "BUSINESS.BOOKING.MAX_CHILDREN",
  MAX_GUESTS: "BUSINESS.BOOKING.MAX_GUESTS",
  MAX_PETS: "BUSINESS.BOOKING.MAX_PETS",
  BOOKING_TAX_PERCENTAGE: "BUSINESS.BOOKING.TAX_PERCENT",
} as const;

// Type for config key values
export type ConfigKeyValue = (typeof CONFIG_KEYS)[keyof typeof CONFIG_KEYS];

// Type for config key names (SHOW_LOGIN_BUTTON, ENABLE_BOOKING_ENGINE, etc.)
export type ConfigKeyName = keyof typeof CONFIG_KEYS;

/** Static fallbacks used when API doesn't return booking limits */
export const PETS_MAX_COUNT = 5;
export const ADULTS_MAX_COUNT = 16;
export const CHILDREN_MAX_COUNT = 5;

/**
 * Default config values to use when API fails or value is missing
 * Following "fail open" strategy - show everything by default
 */
export const DEFAULT_CONFIG_VALUES: Record<ConfigKeyValue, boolean | number> = {
  [CONFIG_KEYS.SHOW_LOGIN_BUTTON]: false,
  [CONFIG_KEYS.ENABLE_BOOKING_ENGINE]: false,
  [CONFIG_KEYS.SHOW_ALL_INCLUSIVE]: false,
  [CONFIG_KEYS.CONTENT_SHOW_NEWS]: false,
  [CONFIG_KEYS.CONTENT_SHOW_BLOGS]: false,
  [CONFIG_KEYS.CONTENT_SHOW_EVENTS]: false,
  [CONFIG_KEYS.SOCIAL_SHOW_SOCIAL_CAROUSEL]: false,
  [CONFIG_KEYS.MAX_CHILDREN]: CHILDREN_MAX_COUNT,
  [CONFIG_KEYS.MAX_GUESTS]: ADULTS_MAX_COUNT,
  [CONFIG_KEYS.MAX_PETS]: PETS_MAX_COUNT,
  [CONFIG_KEYS.IS_PARTIAL_PAYMENT_ENABLED]: false,
  [CONFIG_KEYS.IS_OFFER_DIALOG_ENABLED]: false,
  [CONFIG_KEYS.IS_MY_CART_ENABLED]: false,
  [CONFIG_KEYS.BOOKING_TAX_PERCENTAGE]: 0,
};

export const MAX_IMAGES = 5;
export const MAX_SIZE_MB = 5 * 1024 * 1024;

/** Testimonial / review form limits */
export const MAX_REVIEW_TITLE_LENGTH = 100;
export const MAX_REVIEW_DESCRIPTION_LENGTH = 500;

/** Review photo picker + client validation: JPG, JPEG, PNG only */
export const REVIEW_PHOTO_ACCEPT =
  "image/jpeg,image/jpg,image/png,image/pjpeg,.jpg,.jpeg,.png";
