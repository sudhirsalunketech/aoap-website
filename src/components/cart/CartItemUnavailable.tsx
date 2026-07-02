"use client";

import { Info, Search, TriangleAlert } from "lucide-react";
import { isAxiosError } from "axios";
import { addDays } from "date-fns";
import { useCallback, useEffect, useState } from "react";

import {
  Disclaimer,
  DisclaimerText,
  DisclaimerTitle,
} from "@/components/common/disclaimer";
import { UnitCarousel } from "./UnitCarousel";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { Button } from "@/components/ui/Button";
import { CartDeleteIcon } from "@/components/icons/CartDeleteIcon";

import { extractFeaturesFromAmenities } from "@/lib/utils/cart";
import { CartItem } from "@/types/cart";
import {
  buildListingLinkUsingSummary,
  debugLog,
  getDateFormat,
  getTodaysDate,
} from "@/lib/utils";
import { selectCartSummary } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import {
  BulkProductPricingParams,
  fetchBulkProductPricing,
  Unit,
} from "@/lib/api/catalogs";
import { DateFormat } from "@/types/utils";
import { Link } from "@/i18n/navigation";
import { DisclaimerVariant } from "@/types/common";
import styles from "./CartItemUnavailable.module.scss";

type CartItemUnavailableProps = {
  item: CartItem;
  handleDelete: (item: CartItem) => void;
  isEmpty: boolean;
  setIsEmpty: (cartItemId: string, isEmpty: boolean) => void;
};

export function CartItemUnavailable({
  item,
  isEmpty,
  setIsEmpty,
  handleDelete,
}: CartItemUnavailableProps) {
  const isBooked = item?.booked;

  const [isListingLoading, setIsListingLoading] = useState<boolean>(true);
  const [units, setUnits] = useState<Unit[]>([]);
  const today = getTodaysDate();
  const rangeStart = item?.startDate || today;
  const rangeEnd = item?.endDate || addDays(today, 1);
  const summary = useAppSelector(selectCartSummary);

  const fetchUnits = useCallback(async () => {
    setIsListingLoading(true);
    if (!item?.productCode || !isBooked) {
      return;
    }
    const cartItemId = String(item.cartItemId);

    try {
      const params: BulkProductPricingParams = {
        startDate: getDateFormat(rangeStart, DateFormat.DATE_IN_YYYY_MM_DD),
        endDate: getDateFormat(rangeEnd, DateFormat.DATE_IN_YYYY_MM_DD),
        numberOfGuests: summary?.totalGuests || 1,
        productCodes: [item?.productCode ?? ""],
      };

      const response = await fetchBulkProductPricing(params);

      if (response.data) {
        response.data.forEach((product) => {
          if (product.catalogProduct?.units) {
            setUnits(product.catalogProduct.units);
          }
        });
        if (response.data.length === 0) {
          setIsEmpty(cartItemId, true);
        } else {
          setIsEmpty(cartItemId, false);
        }
      }
    } catch (e) {
      let message = "Failed to fetch units.";
      setIsEmpty(cartItemId, true);

      if (isAxiosError(e) && e.response?.data?.message) {
        message = e.response?.data?.message;
      }

      debugLog.error(e, message);
    } finally {
      setIsListingLoading(false);
    }
  }, [rangeStart, rangeEnd, item?.productCode, summary?.totalGuests]);

  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);
  return (
    isBooked && (
      <div className="space-y-6 base-text">
        <Disclaimer
          startIcon={isEmpty ? TriangleAlert : Info}
          variant={isEmpty ? DisclaimerVariant.DANGER : undefined}
        >
          <div className="space-y-4">
            <DisclaimerTitle>This unit is no longer available</DisclaimerTitle>
            <DisclaimerText>
              But don’t worry! Other units in the cabin are still available.
            </DisclaimerText>
          </div>
        </Disclaimer>
        {isListingLoading ? (
          <LoadingSpinner message="Loading units..." />
        ) : units.length > 0 ? (
          <UnitCarousel
            units={units}
            item={item}
            imageSrc={item.productImage}
            amenities={extractFeaturesFromAmenities(item)}
          />
        ) : (
          <div className="flex flex-col items-start gap-3">
            <h5>What would you like to do?</h5>
            <div className="flex items-center justify-between lg:gap-7.5 gap-2">
              <Link
                className={`flex items-center gap-2.5 bg-gray-200 rounded-3xl hover:cursor-pointer hover:bg-gray-300 ${styles.optionButton} ${styles.searchButton}`}
                href={buildListingLinkUsingSummary({ item })}
              >
                <Search className={styles.icon} />
                <span className="hidden lg:inline">Find Different Stay</span>
              </Link>

              <Button
                className={`bg-(--red-medium) hover:bg-(--red-dark) text-white ${styles.optionButton}`}
                onClick={() => handleDelete(item)}
              >
                <CartDeleteIcon className={styles.icon} />
                Remove From Cart
              </Button>
            </div>
          </div>
        )}
      </div>
    )
  );
}
