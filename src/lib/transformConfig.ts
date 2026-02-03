import type {
  SystemConfigResponse,
  SimplifiedConfigResponse,
  NormalizedConfig,
} from "@/types/config";
import { DEFAULT_CONFIG_VALUES } from "@/constants/configKeys";

/**
 * Parse a config value string to its appropriate type
 */
function parseConfigValue(
  value: string,
  dataType?: string
): boolean | string | number {
  // Handle boolean values
  if (dataType === "boolean" || value === "true" || value === "false") {
    return value === "true";
  }

  // Handle number values
  if (dataType === "number" || !isNaN(Number(value))) {
    const num = Number(value);
    if (!isNaN(num)) {
      return num;
    }
  }

  // Return as string
  return value;
}

/**
 * Transform current API response format (array of objects) to normalized key-value map
 *
 * Current format:
 * { data: [{ configKey: "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON", configValue: "true", dataType: "boolean" }] }
 *
 * Normalized format:
 * { "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON": true }
 */
export function transformCurrentFormat(
  response: SystemConfigResponse
): NormalizedConfig {
  const config: NormalizedConfig = {};

  if (!response?.data || !Array.isArray(response.data)) {
    return config;
  }

  for (const item of response.data) {
    if (item.configKey && item.configValue !== undefined) {
      config[item.configKey] = parseConfigValue(
        item.configValue,
        item.dataType
      );
    }
  }

  return config;
}

/**
 * Transform future simplified API response format to normalized map
 *
 * Future format:
 * { "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON": "true" }
 *
 * Normalized format:
 * { "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON": true }
 */
export function transformSimplifiedFormat(
  response: SimplifiedConfigResponse
): NormalizedConfig {
  const config: NormalizedConfig = {};

  for (const [key, value] of Object.entries(response)) {
    config[key] = parseConfigValue(value);
  }

  return config;
}

/**
 * Detect response format and transform accordingly
 * This provides backward compatibility when API format changes
 *
 * New API format (flat key-value):
 * { "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON": "false", "UI.FEATURE.BOOKING.ENABLE_BOOKING_ENGINE": "false" }
 */
export function transformConfig(
  response: SystemConfigResponse | SimplifiedConfigResponse
): NormalizedConfig {
  // New API: flat key-value object (no "data" array)
  if (
    response &&
    typeof response === "object" &&
    !(
      "data" in response &&
      Array.isArray((response as SystemConfigResponse).data)
    )
  ) {
    return transformSimplifiedFormat(response as SimplifiedConfigResponse);
  }

  // Legacy: array of config objects in response.data
  return transformCurrentFormat(response as SystemConfigResponse);
}

/**
 * Get default config values for fallback
 * Used when API fails - "fail open" strategy (show everything)
 */
export function getDefaultConfig(): NormalizedConfig {
  return { ...DEFAULT_CONFIG_VALUES };
}
