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
} as const;

// Type for config key values
export type ConfigKeyValue = (typeof CONFIG_KEYS)[keyof typeof CONFIG_KEYS];

// Type for config key names (SHOW_LOGIN_BUTTON, ENABLE_BOOKING_ENGINE, etc.)
export type ConfigKeyName = keyof typeof CONFIG_KEYS;

/**
 * Default config values to use when API fails or value is missing
 * Following "fail open" strategy - show everything by default
 */
export const DEFAULT_CONFIG_VALUES: Record<ConfigKeyValue, boolean> = {
  [CONFIG_KEYS.SHOW_LOGIN_BUTTON]: false,
  [CONFIG_KEYS.ENABLE_BOOKING_ENGINE]: false,
};

export const PETS_MAX_COUNT = 5;
export const ADULTS_MAX_COUNT = 16;
export const CHILDREN_MAX_COUNT = 16;
