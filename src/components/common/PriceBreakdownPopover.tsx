"use client";

import React, { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import styles from "./styles/PriceBreakdownPopover.module.scss";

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
  const [open, setOpen] = useState(false);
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
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        asChild
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </PopoverTrigger>
      <PopoverContent
        className={styles.priceBreakdownContent}
        side="bottom"
        align="end"
        sideOffset={10}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div className={styles.priceBreakdown}>
          <h3 className={styles.productTitle}>{productName}</h3>

          <div className={styles.breakdownSection}>
            <div className={styles.breakdownRow}>
              <span className={styles.breakdownLabel}>
                ${formatApiAmount(totalMinPrice)} x {stayNight} {nightLabel}
              </span>
              <span className={styles.breakdownValue}>
                ${formatApiAmount(totalMinPrice)}
              </span>
            </div>
            <div className={styles.breakdownRow}>
              <span className={styles.breakdownLabel}>Taxes</span>
              <span className={styles.breakdownValue}>
                ${formatApiAmount(taxAmount)}
              </span>
            </div>
          </div>

          <div className={styles.totalSection}>
            <div className={styles.breakdownRow}>
              <span className={styles.productTitle}>Total</span>
              <span className={styles.productTitle}>
                ${formatApiAmount(totalWithTax)}
              </span>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
