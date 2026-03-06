"use client";

import { useBookingLimits } from "@/hooks/useBookingLimits";
import Image from "next/image";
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

export default function MobileBookingGuestSection({
  adults,
  childrenCount,
  pets,
  onAdultsChange,
  onChildrenChange,
  onPetsChange,
}: MobileBookingGuestSectionProps) {
  const { maxGuests, maxChildren, maxPets } = useBookingLimits();
  const [pressedButton, setPressedButton] = React.useState<string | null>(null);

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

  const GuestCounter = ({
    keyName,
    label,
    count,
    onDecrement,
    onIncrement,
  }: {
    keyName: string;
    label: string;
    count: number;
    onDecrement: () => void;
    onIncrement: () => void;
  }) => (
    <div className={`flex items-center justify-between ${styles.guestRow}`}>
      <span className={styles.guestRowLabel}>{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDecrement}
          disabled={count === 0}
          className={`${styles.counterButton} ${pressedButton === `${keyName}-dec` ? styles.counterButtonActive : ""}`}
          onPointerDown={() => setPressedButton(`${keyName}-dec`)}
          onPointerUp={() => setPressedButton(null)}
          onPointerLeave={() => setPressedButton(null)}
          onPointerCancel={() => setPressedButton(null)}
          aria-label={`Decrease ${label}`}
        >
          <Image
            src="/icons/minus.svg"
            alt=""
            width={12}
            height={2}
            unoptimized
          />
        </button>
        <span className="guest-selector-count">{count}</span>
        <button
          type="button"
          onClick={onIncrement}
          className={`${styles.counterButton} ${pressedButton === `${keyName}-inc` ? styles.counterButtonActive : ""}`}
          onPointerDown={() => setPressedButton(`${keyName}-inc`)}
          onPointerUp={() => setPressedButton(null)}
          onPointerLeave={() => setPressedButton(null)}
          onPointerCancel={() => setPressedButton(null)}
          aria-label={`Increase ${label}`}
        >
          <Image
            src="/icons/plus.svg"
            alt=""
            width={14}
            height={14}
            unoptimized
          />
        </button>
      </div>
    </div>
  );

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
          keyName="adults"
          label="Adults"
          count={adults}
          onDecrement={() => handleDecrement(adults, onAdultsChange)}
          onIncrement={() => {
            if (adults < maxGuests) handleIncrement(adults, onAdultsChange);
          }}
        />
        <GuestCounter
          keyName="children"
          label="Children"
          count={childrenCount}
          onDecrement={() => handleDecrement(childrenCount, onChildrenChange)}
          onIncrement={() => {
            if (childrenCount < maxChildren)
              handleIncrement(childrenCount, onChildrenChange);
          }}
        />
        <GuestCounter
          keyName="pets"
          label="Pets"
          count={pets}
          onDecrement={() => handleDecrement(pets, onPetsChange)}
          onIncrement={() => {
            if (pets < maxPets) handleIncrement(pets, onPetsChange);
          }}
        />
      </div>
    </section>
  );
}
