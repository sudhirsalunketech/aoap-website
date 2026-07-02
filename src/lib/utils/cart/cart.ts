import { getDateFormat } from "@/lib/utils";
import { AppDispatch } from "@/store";
import { updateCartItemThunk } from "@/store/features/cartSlice";
import { BookingModalCounter, CartItem, CartSummary } from "@/types/cart";
import { RequiredDateRange } from "@/types/common";
import { DateFormat } from "@/types/utils";

export function getBookingCardCheckInCheckOutString(
  startDate?: string,
  endDate?: string
) {
  if (!startDate || !endDate) {
    return "N/A";
  }
  return `${getDateFormat(
    startDate,
    DateFormat.DATE_IN_WORDS_WITHOUT_YEAR
  )} - ${getDateFormat(endDate, DateFormat.DATE_IN_WORDS_WITHOUT_YEAR)}`;
}

export function extractFeaturesFromAmenities(item: CartItem): string[] {
  const amenities = item.amenities;
  if (!amenities) return [];

  const features: string[] = amenities
    .slice(0, Math.min(amenities.length, 2))
    .map((amenity) => amenity.name);

  if (amenities.length > 2) {
    features.push(`+${amenities.length - 2} more`);
  }

  return features;
}

export function getCartItemTotal(item: CartItem): number {
  const totalMinPrice = item.rateSnapshot?.totalMinPrice || 0;
  const totalPetFee = item.rateSnapshot?.pet?.petFeeAmount || 0;
  return totalMinPrice + totalPetFee;
}

export function getCartSubTotal(summary: CartSummary | undefined): number {
  const subTotal = summary?.subTotalAmount || 0;
  const petFee = summary?.pet_fee || 0;
  return subTotal + petFee;
}

export const handleCartItemUpdate = async (
  item: CartItem | null,
  counterCounts: BookingModalCounter,
  dispatch: AppDispatch,
  bookingDateRange?: RequiredDateRange
) => {
  if (item?.productId && bookingDateRange) {
    const startDate = getDateFormat(
      bookingDateRange.from,
      DateFormat.DATE_IN_YYYY_MM_DD
    );
    const endDate = getDateFormat(
      bookingDateRange.to,
      DateFormat.DATE_IN_YYYY_MM_DD
    );
    const guestsCount = counterCounts.adult + counterCounts.child;
    return await dispatch(
      updateCartItemThunk({
        ...item,
        startDate,
        endDate,
        attribute: counterCounts,
        guestsCount,
      })
    );
  }
};
