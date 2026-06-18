"use client";

import React from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import styles from "./styles/PriceBreakdownPopover.module.scss";
import { getCurrencyFormat } from "@/lib/utils";

type PriceBreakdownPopoverProps = {
  productName: string;
  item: Record<string, unknown>;
  nights: number;
  children: React.ReactNode;
};

export default function PriceBreakdownPopover({
  productName,
  item,
  nights,
  children,
}: PriceBreakdownPopoverProps) {
  const rateSnapshot = (item.rateSnapshot as Record<string, unknown>) || {};

  const stayNightRaw = rateSnapshot.stayNight ?? item.stayNights ?? nights ?? 0;
  const stayNight =
    typeof stayNightRaw === "string"
      ? parseInt(stayNightRaw, 10) || 0
      : Number(stayNightRaw) || 0;

  const totalMinPrice = rateSnapshot.totalMinPrice ?? item.totalMinPrice;
  const taxAmount = rateSnapshot.taxAmount;
  const totalWithTax = rateSnapshot.totalWithTax;

  const nightLabel = stayNight === 1 ? "night" : "nights";

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>{children}</TooltipTrigger>
        <TooltipContent side="left" align="start">
          <div className={styles.priceBreakdown}>
            <h3 className={styles.productTitle}>{productName}</h3>

            <div className={styles.breakdownSection}>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownLabel}>
                  {getCurrencyFormat(Number(totalMinPrice))} x {stayNight}{" "}
                  {nightLabel}
                </span>
                <span className={styles.breakdownValue}>
                  {getCurrencyFormat(Number(totalMinPrice))}
                </span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownLabel}>Taxes</span>
                <span className={styles.breakdownValue}>
                  {getCurrencyFormat(Number(taxAmount))}
                </span>
              </div>
            </div>

            <div className={styles.totalSection}>
              <div className={styles.breakdownRow}>
                <span className={styles.productTitle}>Total</span>
                <span className={styles.productTitle}>
                  {getCurrencyFormat(Number(totalWithTax))}
                </span>
              </div>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
