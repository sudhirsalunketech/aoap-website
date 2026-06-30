"use client";

import React from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SummaryLineItem } from "@/components/cart";
import { Divider } from "./Divider";

import styles from "./styles/PriceBreakdownPopover.module.scss";
import { getCurrencyFormat, pluralize } from "@/lib/utils";
import { CartItem } from "@/types/cart";
import { getCartItemTotal } from "@/lib/utils/cart";

type PriceBreakdownPopoverProps = {
  productName: string;
  item: CartItem;
  nights: number;
  children: React.ReactNode;
};

export default function PriceBreakdownPopover({
  productName,
  item,
  nights,
  children,
}: PriceBreakdownPopoverProps) {
  const rateSnapshot = item.rateSnapshot;

  const totalMinPrice = Number(
    rateSnapshot?.totalMinPrice ?? item.totalMinPrice
  );
  const totalMinPriceLabel = getCurrencyFormat(totalMinPrice);
  const totalPrice = getCurrencyFormat(Number(getCartItemTotal(item)));
  const pricePerNight = getCurrencyFormat(Number(rateSnapshot?.pricePerNight));
  const calculatedPricePerNight = getCurrencyFormat(totalMinPrice / nights);
  const petFeeSingle = getCurrencyFormat(rateSnapshot?.pet?.petFeePerUnit || 0);
  const petFeeTotal = getCurrencyFormat(rateSnapshot?.pet?.totalPetAmount || 0);
  const petCount = rateSnapshot?.pet?.petCount || 0;

  const nightLabel = pluralize({
    length: nights,
    singular: "Night",
    plural: "Nights",
    showCount: true,
  });
  const petLabel = pluralize({
    length: petCount,
    singular: "Pet",
    plural: "Pets",
    showCount: true,
  });

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>{children}</TooltipTrigger>
        <TooltipContent side="left" align="start">
          <div className={styles.priceBreakdown}>
            <h3 className={styles.productTitle}>
              {productName}-&nbsp;{item?.unitName || "Unit name N/A"}
            </h3>

            <div className={styles.breakdownSection}>
              <SummaryLineItem
                label={`${pricePerNight || calculatedPricePerNight} x ${nightLabel}`}
                price={totalMinPriceLabel}
                labelClassName="text-gray-500"
              />
              {petCount > 0 && (
                <SummaryLineItem
                  label={`${petFeeSingle} x ${petLabel}`}
                  price={petFeeTotal}
                  labelClassName="text-gray-500"
                />
              )}
            </div>
            <Divider />
            <SummaryLineItem
              label={"Total"}
              labelClassName="font-semibold"
              price={totalPrice}
              priceClassName="font-semibold"
            />
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
