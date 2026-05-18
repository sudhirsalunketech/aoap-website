"use client";

import {
  ADULTS_MAX_COUNT,
  CHILDREN_MAX_COUNT,
  PETS_MAX_COUNT,
} from "@/constants/configKeys";
import { useBookingLimits } from "@/hooks/useBookingLimits";
import { showToast } from "@/lib/toast";
import { pluralize } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import React from "react";
import styles from "./MobileBookingGuestSection.module.scss";

export type MobileBookingGuestSectionProps = {
  adults: number;
  childrenCount: number;
  pets: number;
  onAdultsChange: (count: number) => void;
  onChildrenChange: (count: number) => void;
  onPetsChange: (count: number) => void;
};

type GuestCounterProps = {
  label: string;
  count: number;
  onDecrement: () => void;
  onIncrement: () => void;
  disableDecrement?: boolean;
  disableIncrement?: boolean;
};

function getGuestSummaryText(
  adults: number,
  childrenCount: number,
  pets: number
): string {
  const parts: string[] = [];
  if (adults > 0) parts.push(`${adults} Adult${adults > 1 ? "s" : ""}`);
  if (childrenCount > 0)
    parts.push(`${childrenCount} Child${childrenCount > 1 ? "ren" : ""}`);
  if (pets > 0) parts.push(`${pets} Pet${pets > 1 ? "s" : ""}`);
  return parts.length > 0 ? parts.join(", ") : "Add Guests";
}

const GuestCounter = React.memo(function GuestCounter({
  label,
  count,
  onDecrement,
  onIncrement,
  disableDecrement = false,
  disableIncrement = false,
}: GuestCounterProps) {
  return (
    <div className={`flex items-center justify-between ${styles.guestRow}`}>
      <span className={styles.guestRowLabel}>{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDecrement}
          disabled={disableDecrement}
          className={styles.counterButton}
          aria-label={`Decrease ${label}`}
        >
          <Minus size={14} aria-hidden />
        </button>
        <span className="guest-selector-count">{count}</span>
        <button
          type="button"
          onClick={onIncrement}
          disabled={disableIncrement}
          className={styles.counterButton}
          aria-label={`Increase ${label}`}
        >
          <Plus size={14} aria-hidden />
        </button>
      </div>
    </div>
  );
});

export default function MobileBookingGuestSection({
  adults,
  childrenCount,
  pets,
  onAdultsChange,
  onChildrenChange,
  onPetsChange,
}: MobileBookingGuestSectionProps) {
  const { maxGuests, maxChildren, maxPets } = useBookingLimits();
  const maxAdultsAllowed = Math.min(maxGuests, ADULTS_MAX_COUNT);
  const maxChildrenAllowed = Math.min(maxChildren, CHILDREN_MAX_COUNT);
  const maxPetsAllowed = Math.min(maxPets, PETS_MAX_COUNT);
  const MIN_ADULTS = 1;

  const handleDecrement = (
    current: number,
    onChange: (count: number) => void
  ) => {
    if (current > 0) onChange(current - 1);
  };

  const handleIncrement = (
    current: number,
    onChange: (count: number) => void
  ) => {
    onChange(current + 1);
  };

  const summaryText = getGuestSummaryText(adults, childrenCount, pets);
  const hasGuests = adults + childrenCount + pets > 0;

  return (
    <section className={styles.root}>
      <div className={styles.guestSectionHeader}>
        <div className={styles.headerRow}>
          <div className={`${styles.headerIconWrap} mr-3`}>
            <span
              className={`material-symbols-outlined ${styles.groupIcon}`}
              aria-hidden
            >
              group
            </span>
          </div>
          <div className={styles.headerLabelWrap}>
            <span className={styles.guestLabel}>No. of Guests</span>
            <p
              className={`${styles.guestSummaryValue} ${!hasGuests ? styles.placeholder : ""}`}
            >
              {summaryText}
            </p>
          </div>
        </div>
      </div>

      <div className={styles.guestRows}>
        <GuestCounter
          label="Adults"
          count={adults}
          onDecrement={() => {
            if (adults > MIN_ADULTS) handleDecrement(adults, onAdultsChange);
          }}
          onIncrement={() => {
            if (adults >= maxAdultsAllowed) {
              showToast.warning(
                "Guest limit",
                `You can add up to ${pluralize({
                  length: maxAdultsAllowed,
                  singular: "adult",
                  plural: "adults",
                  showCount: true,
                })}.`
              );
              return;
            }
            handleIncrement(adults, onAdultsChange);
          }}
          disableDecrement={adults <= MIN_ADULTS}
          disableIncrement={adults >= maxAdultsAllowed}
        />
        <GuestCounter
          label="Children"
          count={childrenCount}
          onDecrement={() => handleDecrement(childrenCount, onChildrenChange)}
          onIncrement={() => {
            if (childrenCount >= maxChildrenAllowed) {
              showToast.warning(
                "Guest limit",
                `You can add up to ${pluralize({
                  length: maxChildrenAllowed,
                  singular: "child",
                  plural: "children",
                  showCount: true,
                })}.`
              );
              return;
            }
            handleIncrement(childrenCount, onChildrenChange);
          }}
          disableDecrement={childrenCount === 0}
          disableIncrement={childrenCount >= maxChildrenAllowed}
        />
        <GuestCounter
          label="Pets"
          count={pets}
          onDecrement={() => handleDecrement(pets, onPetsChange)}
          onIncrement={() => {
            if (pets >= maxPetsAllowed) {
              showToast.warning(
                "Pet limit",
                `You can add up to ${pluralize({
                  length: maxPetsAllowed,
                  singular: "pet",
                  plural: "pets",
                  showCount: true,
                })}.`
              );
              return;
            }
            handleIncrement(pets, onPetsChange);
          }}
          disableDecrement={pets === 0}
          disableIncrement={pets >= maxPets}
        />
      </div>
    </section>
  );
}
