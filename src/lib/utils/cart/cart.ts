import { getDateFormat } from "@/lib/utils";
import { selectCartSummarySubTotalAmount } from "@/store/features/cartSlice";
import { CartItem, CartSummary } from "@/types/cart";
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
