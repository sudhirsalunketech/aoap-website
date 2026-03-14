import {
  createSlice,
  createAsyncThunk,
  createSelector,
  PayloadAction,
} from "@reduxjs/toolkit";
import type { ConfigState, NormalizedConfig } from "@/types/config";
import type { ConfigKeyValue } from "@/constants/configKeys";
import {
  CONFIG_KEYS,
  DEFAULT_CONFIG_VALUES,
  ADULTS_MAX_COUNT,
  CHILDREN_MAX_COUNT,
  PETS_MAX_COUNT,
} from "@/constants/configKeys";
import { fetchSystemConfig } from "@/lib/api/config";
import { transformConfig } from "@/lib/transformConfig";

/** Async thunk — fetches system config from the API once on app mount */
export const fetchConfig = createAsyncThunk(
  "config/fetchConfig",
  async (_, { getState, rejectWithValue }) => {
    const { config } = getState() as { config: ConfigState };
    if (config.isLoaded) return config.config;

    try {
      const response = await fetchSystemConfig();
      return transformConfig(response);
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Failed to fetch config"
      );
    }
  }
);

/** ---------------- Initial State ---------------- */

const initialState: ConfigState = {
  config: {},
  isLoaded: false,
  isLoading: false,
  error: null,
};

/** ---------------- Slice ---------------- */

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {
    /**
     * Set loading state when fetching config
     */
    setConfigLoading(state) {
      state.isLoading = true;
      state.error = null;
    },

    /**
     * Hydrate config from server-side fetch.
     * Merges DEFAULT_CONFIG_VALUES for any keys missing from the API response
     * so consumers can read from the store without fallback logic.
     */
    hydrateConfig(state, action: PayloadAction<NormalizedConfig>) {
      state.config = { ...DEFAULT_CONFIG_VALUES, ...action.payload };
      state.isLoaded = true;
      state.isLoading = false;
      state.error = null;
    },

    /**
     * Set error state when config fetch fails
     * Also sets default config values (fail open strategy)
     */
    setConfigError(state, action: PayloadAction<string>) {
      state.config = { ...DEFAULT_CONFIG_VALUES };
      state.isLoaded = true;
      state.isLoading = false;
      state.error = action.payload;
    },

    /**
     * Update a single config value
     * Useful for real-time updates if needed
     */
    updateConfigValue(
      state,
      action: PayloadAction<{ key: string; value: boolean | string | number }>
    ) {
      state.config[action.payload.key] = action.payload.value;
    },

    /**
     * Reset config to initial state
     */
    resetConfig(state) {
      state.config = {};
      state.isLoaded = false;
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConfig.pending, (state) => {
        if (!state.isLoaded) {
          state.isLoading = true;
          state.error = null;
        }
      })
      .addCase(fetchConfig.fulfilled, (state, action) => {
        state.config = { ...DEFAULT_CONFIG_VALUES, ...action.payload };
        state.isLoaded = true;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchConfig.rejected, (state, action) => {
        state.config = { ...DEFAULT_CONFIG_VALUES };
        state.isLoaded = true;
        state.isLoading = false;
        state.error = (action.payload as string) || "Failed to fetch config";
      });
  },
});

/** ---------------- Actions ---------------- */

export const {
  setConfigLoading,
  hydrateConfig,
  setConfigError,
  updateConfigValue,
  resetConfig,
} = configSlice.actions;

/** ---------------- Selectors ---------------- */

/**
 * Select entire config state
 */
export const selectConfigState = (state: { config: ConfigState }) =>
  state.config;

/**
 * Select normalized config object
 */
export const selectConfig = (state: { config: ConfigState }) =>
  state.config.config;

/**
 * Select whether config has been loaded
 */
export const selectConfigLoaded = (state: { config: ConfigState }) =>
  state.config.isLoaded;

/**
 * Select whether config is currently loading
 */
export const selectConfigLoading = (state: { config: ConfigState }) =>
  state.config.isLoading;

/**
 * Select config error if any
 */
export const selectConfigError = (state: { config: ConfigState }) =>
  state.config.error;

/**
 * Select a specific config value by key
 * Returns the default value if not found
 *
 * Usage: selectConfigValue(state, CONFIG_KEYS.SHOW_LOGIN_BUTTON)
 */
export const selectConfigValue = (
  state: { config: ConfigState },
  key: ConfigKeyValue
): boolean | string | number => {
  const value = state.config.config[key];

  // Return value if it exists
  if (value !== undefined) {
    return value;
  }

  // Return default value if available
  if (key in DEFAULT_CONFIG_VALUES) {
    return DEFAULT_CONFIG_VALUES[key as keyof typeof DEFAULT_CONFIG_VALUES];
  }

  // Fallback to true for boolean flags (fail open)
  return true;
};

/**
 * Create a selector for a specific boolean flag
 * Returns true if the flag is enabled, false otherwise
 * Defaults to true if not found (fail open strategy)
 *
 * Usage:
 * const showLoginButton = useAppSelector(state =>
 *   selectConfigFlag(state, CONFIG_KEYS.SHOW_LOGIN_BUTTON)
 * );
 */
export const selectConfigFlag = (
  state: { config: ConfigState },
  key: ConfigKeyValue
): boolean => {
  const value = selectConfigValue(state, key);
  return Boolean(value);
};

/**
 * Select booking guest/pet limits as numbers.
 * Memoized so the same object reference is returned when config values
 * haven't changed — prevents unnecessary rerenders in useSelector.
 */
export const selectBookingLimits = createSelector([selectConfig], (cfg) => ({
  maxGuests: Number(cfg[CONFIG_KEYS.MAX_GUESTS]) || ADULTS_MAX_COUNT,
  maxChildren: Number(cfg[CONFIG_KEYS.MAX_CHILDREN]) || CHILDREN_MAX_COUNT,
  maxPets: Number(cfg[CONFIG_KEYS.MAX_PETS]) || PETS_MAX_COUNT,
}));

export default configSlice.reducer;
