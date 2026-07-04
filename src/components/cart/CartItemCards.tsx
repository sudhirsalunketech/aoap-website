"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Tag } from "lucide-react";

import LoadingSpinner from "@/components/common/LoadingSpinner";
import { BookedItemCard } from "./BookedItemCard";
import { CartItemUnavailable } from "./CartItemUnavailable";
import {
  Disclaimer,
  DisclaimerText,
  DisclaimerTitle,
} from "@/components/common/disclaimer";

import { useMounted } from "@/hooks/useMounted";
import { selectCartId, selectCartLoading } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import { CartItem, CartPricingComparisonResponse } from "@/types/cart";
import {
  calculatePercentage,
  cn,
  debugLog,
  getCurrencyFormat,
} from "@/lib/utils";
import { cartRequests } from "@/lib/api/cart";
import {
  CartPricingComparisonDataItem,
  cartPricingComparisonSchema,
} from "@/schemas/cart";
import styles from "./CartItemCards.module.scss";

type CartItemCardsProps = {
  cartItems: CartItem[];
  handleEdit: (cartItem: CartItem) => void;
  handleDelete: (cartItem: CartItem) => void;
};
export function CartItemCards({
  cartItems,
  handleEdit,
  handleDelete,
}: CartItemCardsProps) {
  const [isEmptyMap, setIsEmptyMap] = useState<Record<string, boolean>>({});
  const mounted = useMounted();
  const isCartLoading = useAppSelector(selectCartLoading);
  const cartId = useAppSelector(selectCartId);
  const [itemsWithPricingChange, setItemsWithPricingChange] = useState<
    Record<string, CartPricingComparisonDataItem>
  >({});

  const fetchPricingComparison = useCallback(async () => {
    try {
      const response = (await cartRequests.getPricingComparison(
        cartId ?? ""
      )) as unknown as CartPricingComparisonResponse;

      if (response.status && response?.data) {
        const cartPricingComparison = cartPricingComparisonSchema.parse(
          response.data
        );
        if (cartPricingComparison.hasAnyPriceChange) {
          debugLog.info("price change detected");
          setItemsWithPricingChange((prev) => {
            cartPricingComparison.items.forEach((item) => {
              if (item.priceComparison.hasPriceChanged) {
                prev[item.cartItemId] = item;
              }
            });

            return { ...prev };
          });
        }
      }
    } catch (e) {
      debugLog.error(e);
    }
  }, [cartId]);

  useEffect(() => {
    fetchPricingComparison();
  }, [fetchPricingComparison]);

  return isCartLoading || !mounted ? (
    <LoadingSpinner message="Loading cart items..." />
  ) : (
    cartItems.map((item) => {
      const itemWithPricingChange: CartPricingComparisonDataItem | undefined =
        itemsWithPricingChange[String(item?.cartItemId)];

      const hasPriceChanged = Boolean(itemWithPricingChange);
      const oldTotalPrice =
        itemWithPricingChange?.priceComparison?.oldTotalPrice;
      const newTotalPrice =
        itemWithPricingChange?.priceComparison?.newTotalPrice;
      const priceDifference =
        itemWithPricingChange?.priceComparison?.priceDifference;
      const percentage = calculatePercentage(priceDifference, oldTotalPrice);
      const isNegative = priceDifference < 0;
      return (
        <BookedItemCard
          key={item.cartItemId}
          item={item}
          onEdit={handleEdit}
          onDelete={handleDelete}
          containerClassName={cn(
            isEmptyMap[String(item?.cartItemId)] && "border-(--alert-dark)"
          )}
        >
          <CartItemUnavailable
            item={item}
            handleDelete={handleDelete}
            isEmpty={isEmptyMap[String(item.cartItemId)] || false}
            setIsEmpty={(cartItemId, isItemEmpty) =>
              setIsEmptyMap({ ...isEmptyMap, [cartItemId]: isItemEmpty })
            }
          />
          {hasPriceChanged && (
            <div className="flex flex-col gap-4 w-full items-start">
              <Disclaimer startIcon={Tag} className="w-full">
                <div className="flex items-start lg:items-center justify-between gap-4 w-full flex-col lg:flex-row">
                  <div className="space-y-4 max-w-sm w-full">
                    <DisclaimerTitle>Price Has Changed</DisclaimerTitle>
                    <DisclaimerText>
                      The price for this accommodation has changed since it was
                      added to your cart.
                    </DisclaimerText>
                  </div>
                  <PriceChangeBreakdown
                    oldTotalPrice={oldTotalPrice}
                    newTotalPrice={newTotalPrice}
                    className="hidden lg:flex"
                    priceDifference={priceDifference}
                    percentage={percentage}
                    isNegative={isNegative}
                  />
                </div>
              </Disclaimer>
              <PriceChangeBreakdown
                oldTotalPrice={oldTotalPrice}
                className="lg:hidden w-full justify-between"
                newTotalPrice={newTotalPrice}
                priceDifference={priceDifference}
                percentage={percentage}
                isNegative={isNegative}
              />
            </div>
          )}
        </BookedItemCard>
      );
    })
  );
}

type PriceChangeBreakdownProps = {
  oldTotalPrice: number;
  newTotalPrice: number;
  priceDifference: number;
  percentage: number;
  isNegative: boolean;
  className?: string;
};

function PriceChangeBreakdown({
  oldTotalPrice,
  newTotalPrice,
  priceDifference,
  percentage,
  isNegative,
  className,
}: PriceChangeBreakdownProps) {
  return (
    <div className={cn("flex items-center gap-5", className)}>
      <PriceChangeLabelValue
        label="Old Price"
        labelClassName="font-medium"
        value={oldTotalPrice}
        valueClassName="line-through"
      />

      <ArrowRight size={16} />

      <PriceChangeLabelValue
        label="New Price"
        labelClassName="font-normal"
        value={newTotalPrice}
        valueClassName={`text-(--brand-orange) ${styles.newPriceValue} font-semibold`}
      />

      <div
        className={cn(
          "p-3 rounded-xl border border-(--success-green) bg-(--success-soft) text-(--success-green) font-medium flex flex-col items-center",
          isNegative &&
            "border-(--red-medium) text-(--red-medium) bg-(--alert-soft)"
        )}
      >
        <span>
          {!isNegative && "+"}
          {getCurrencyFormat(priceDifference)}
        </span>
        <span>({percentage.toFixed(2)}%)</span>
      </div>
    </div>
  );
}

type PriceChangeLabelValueProps = {
  label: string;
  value: number;
  valueClassName?: string;
  labelClassName?: string;
};
function PriceChangeLabelValue({
  label,
  value,
  labelClassName,
  valueClassName,
}: PriceChangeLabelValueProps) {
  return (
    <div className="flex flex-col items-center gap-2.5 text-black-600 base-text">
      <div className={labelClassName}>{label}</div>
      <div
        className={cn("font-medium", styles.priceChangeValue, valueClassName)}
      >
        {getCurrencyFormat(value)}
      </div>
    </div>
  );
}
