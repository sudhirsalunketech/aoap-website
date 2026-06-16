"use client";

import React from "react";
import styles from "./styles/PriceBreakdownPopover.module.scss";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { getCurrencyFormat } from "@/lib/utils";

type PriceBreakdownPopoverProps = {
  productName: string;
  item: Record<string, unknown>;
  nights: number;
  children: React.ReactNode;
};

/** Show API numeric values without rounding or padding (no toFixed). */
function formatApiAmount(value: unknown): string {
  if (value === null || value === undefined) return "0";
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  const n = Number(value);
  return Number.isFinite(n) ? String(n) : "0";
}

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
