import { useAppSelector } from "@/store/hooks";
import { selectBookingLimits } from "@/store/features/configSlice";

/**
 * Returns booking guest/pet limits from the config store.
 *
 * Values come from the API (`BUSINESS.BOOKING.MAX_*` keys) and are
 * pre-populated with static fallbacks during hydration, so callers
 * never need to handle the "missing" case themselves.
 */
export function useBookingLimits() {
  return useAppSelector(selectBookingLimits);
}
