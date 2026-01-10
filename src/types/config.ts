/**
 * System Config Types
 *
 * Types for the config API response
 */

/**
 * Current API response format (array of config objects)
 * This will change to simplified key-value format in the future
 */
export interface SystemConfigItem {
  sysConfId: string;
  configKey: string;
  configValue: string;
  displayName: string;
  description: string;
  inputType: string;
  portalScope: string;
  isFeatureToggle: boolean;
  isEnabled: boolean;
  dataType: "boolean" | "string" | "number";
  optionsJson: string | null;
  validationsJson: string | null;
  uiMetaJson: string | null;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

/**
 * Current API response structure
 */
export interface SystemConfigResponse {
  data: SystemConfigItem[];
  total: number;
}

/**
 * Future simplified API response format
 * Example: { "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON": "true" }
 */
export type SimplifiedConfigResponse = Record<string, string>;

/**
 * Normalized config state stored in Redux
 * All values are stored as their parsed types (boolean for feature flags)
 */
export type NormalizedConfig = Record<string, boolean | string | number>;

/**
 * Config state for Redux store
 */
export interface ConfigState {
  /** Normalized key-value config map */
  config: NormalizedConfig;
  /** Whether config has been loaded */
  isLoaded: boolean;
  /** Whether config is currently loading */
  isLoading: boolean;
  /** Error message if config fetch failed */
  error: string | null;
}
