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

export default function PriceBreakdownPopover({
  productName,
  item,
  nights,
  children,
}: PriceBreakdownPopoverProps) {
  const [open, setOpen] = useState(false);
  // Extract data from item
  const stayNights = (item.stayNights as number) || nights;
  const guestsCount = (item.guestsCount as number) || 0;
  const totalMinPrice = (item.totalMinPrice as number) || 0;
  const rateSnapshot = (item.rateSnapshot as Record<string, unknown>) || {};

  // Calculate breakdown (these values would ideally come from API)
  // For now, we'll calculate approximate values
  const basePricePerNight = rateSnapshot.totalMinPrice
    ? ((rateSnapshot.totalMinPrice as number) / stayNights) * 0.1 // Approximate 10% of total
    : totalMinPrice / stayNights / 1.1; // Rough estimate
  const basePrice = basePricePerNight * stayNights;
  const campgroundFees = 3.5; // This should come from API
  const taxes = totalMinPrice * 0.0615; // Approximate 6.15% tax
  const allInclusivePerNight = rateSnapshot.totalMinPrice
    ? ((rateSnapshot.totalMinPrice as number) / stayNights) * 0.9 // Approximate 90% of total
    : (totalMinPrice / stayNights) * 0.9;
  const allInclusiveTotal = allInclusivePerNight * stayNights * guestsCount;
  const discountPercent = 10; // This should come from API
  const discountAmount = allInclusiveTotal * (discountPercent / 100);
  const finalTotal =
    basePrice + campgroundFees + taxes + allInclusiveTotal - discountAmount;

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
                ${basePricePerNight.toFixed(2)} x {stayNights} nights
              </span>
              <span className={styles.breakdownValue}>
                ${basePrice.toFixed(2)}
              </span>
            </div>
            <div className={styles.breakdownRow}>
              <span className={styles.breakdownLabel}>Campground Fees</span>
              <span className={styles.breakdownValue}>
                ${campgroundFees.toFixed(2)}
              </span>
            </div>
            <div className={styles.breakdownRow}>
              <span className={styles.breakdownLabel}>Taxes</span>
              <span className={styles.breakdownValue}>${taxes.toFixed(2)}</span>
            </div>
          </div>

          <div className={styles.allInclusiveSection}>
            <h4 className={styles.allInclusiveTitle}>All Inclusive Package</h4>
            <div className={styles.breakdownRow}>
              <span className={styles.breakdownLabel}>
                ${allInclusivePerNight.toFixed(2)} x {stayNights} nights x{" "}
                {guestsCount}
              </span>
              <span className={styles.breakdownValue}>
                ${allInclusiveTotal.toFixed(2)}
              </span>
            </div>
            <div className={styles.breakdownRow}>
              <span className={styles.breakdownLabel}>
                Discount {discountPercent}%
              </span>
              <span className={styles.discountValue}>
                -${discountAmount.toFixed(2)}
              </span>
            </div>
          </div>

          <div className={styles.totalSection}>
            <div className={styles.breakdownRow}>
              <span className={styles.productTitle}>Total</span>
              <span className={styles.productTitle}>
                ${finalTotal.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
