import { createSlice } from "@reduxjs/toolkit";

/**
 * Coordinates "Check Availability" UI between `BookingWidgetV2` and the
 * listings page without using a global window event bus.
 *
 * Flow:
 * - Widget dispatches `beginAvailabilityCheck` → sets a target success generation.
 * - Listings dispatches `listingsFetchSucceeded` after a successful API response is applied.
 * - When success generation reaches the target, pending is cleared (button re-enables).
 * - On fetch failure, `listingsFetchFailed` clears pending so the user can retry.
 */

type ListingsSearchState = {
  /** Increments only after a successful listings fetch + apply on the listings page. */
  successGeneration: number;
  /**
   * When non-null, the availability button stays in "checking" until
   * `successGeneration` reaches this value (set to current + 1 on begin).
   */
  widgetPendingUntilSuccessGeneration: number | null;
  /** Listings page watches this and refetches when it changes (same-URL check). */
  refetchNonce: number;
};

const initialState: ListingsSearchState = {
  successGeneration: 0,
  widgetPendingUntilSuccessGeneration: null,
  refetchNonce: 0,
};

const listingsSearchSlice = createSlice({
  name: "listingsSearch",
  initialState,
  reducers: {
    beginAvailabilityCheck(state) {
      state.widgetPendingUntilSuccessGeneration = state.successGeneration + 1;
    },
    listingsFetchSucceeded(state) {
      state.successGeneration += 1;
      if (
        state.widgetPendingUntilSuccessGeneration != null &&
        state.successGeneration >= state.widgetPendingUntilSuccessGeneration
      ) {
        state.widgetPendingUntilSuccessGeneration = null;
      }
    },
    listingsFetchFailed(state) {
      state.widgetPendingUntilSuccessGeneration = null;
    },
    requestListingsRefetch(state) {
      state.refetchNonce += 1;
    },
    /** e.g. external Campspot flow — no listings success callback */
    clearAvailabilityCheck(state) {
      state.widgetPendingUntilSuccessGeneration = null;
    },
  },
});

export const {
  beginAvailabilityCheck,
  listingsFetchSucceeded,
  listingsFetchFailed,
  requestListingsRefetch,
  clearAvailabilityCheck,
} = listingsSearchSlice.actions;

export default listingsSearchSlice.reducer;

export const selectIsAvailabilityCheckPending = (state: {
  listingsSearch: ListingsSearchState;
}) => state.listingsSearch.widgetPendingUntilSuccessGeneration != null;

export const selectListingsRefetchNonce = (state: {
  listingsSearch: ListingsSearchState;
}) => state.listingsSearch.refetchNonce;
