"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ADULTS_MAX_COUNT,
  CHILDREN_MAX_COUNT,
  PETS_MAX_COUNT,
} from "@/constants/configKeys";
import { useBookingLimits } from "@/hooks/useBookingLimits";
import { showToast } from "@/lib/toast";
import Image from "next/image";
import React from "react";

type GuestCounterProps = {
  label: string;
  count: number;
  onDecrement: () => void;
  onIncrement: () => void;
  disableDecrement?: boolean;
};

const GuestCounter = React.memo(function GuestCounter({
  label,
  count,
  onDecrement,
  onIncrement,
  disableDecrement = false,
}: GuestCounterProps) {
  return (
    <div className="flex items-center justify-between guest-selector-row">
      <span className="guest-selector-label">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDecrement}
          disabled={disableDecrement || count === 0}
          className="guest-selector-button"
        >
          <Image
            src="/icons/minus.svg"
            alt="Decrease"
            width={12}
            height={2}
            unoptimized
          />
        </button>
        <span className="guest-selector-count">{count}</span>
        <button
          type="button"
          onClick={onIncrement}
          className="guest-selector-button"
        >
          <Image
            src="/icons/plus.svg"
            alt="Increase"
            width={14}
            height={14}
            unoptimized
          />
        </button>
      </div>
    </div>
  );
});

type GuestSelectorProps = {
  adults: number;
  childrenCount: number;
  pets: number;
  onAdultsChange: (count: number) => void;
  onChildrenChange: (count: number) => void;
  onPetsChange: (count: number) => void;
  onOpenChange?: (open: boolean) => void;
  alignOffset?: number;
  children: React.ReactNode;
};

export default function GuestSelector({
  adults,
  childrenCount,
  pets,
  onAdultsChange,
  onChildrenChange,
  onPetsChange,
  onOpenChange,
  alignOffset = 0,
  children,
}: GuestSelectorProps) {
  const { maxGuests, maxChildren, maxPets } = useBookingLimits();
  const MIN_ADULTS = 1;

  const maxAdultsAllowed = Math.min(maxGuests, ADULTS_MAX_COUNT);
  const maxChildrenAllowed = Math.min(maxChildren, CHILDREN_MAX_COUNT);
  const maxPetsAllowed = Math.min(maxPets, PETS_MAX_COUNT);

  const handleDecrement = (
    current: number,
    onChange: (count: number) => void
  ) => {
    if (current > 0) {
      onChange(current - 1);
    }
  };

  const handleIncrement = (
    current: number,
    onChange: (count: number) => void
  ) => {
    onChange(current + 1);
  };

  return (
    <Popover onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        className="w-80 p-4 mt-1.5"
        align="start"
        alignOffset={alignOffset}
        sideOffset={8}
      >
        <h3 className="guest-selector-title">No. of Guests</h3>
        <div className="space-y-4 mt-4">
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
                  `You can add up to ${maxAdultsAllowed} adult${
                    maxAdultsAllowed === 1 ? "" : "s"
                  }.`
                );
                return;
              }
              handleIncrement(adults, onAdultsChange);
            }}
            disableDecrement={adults <= MIN_ADULTS}
          />
          <GuestCounter
            label="Children"
            count={childrenCount}
            onDecrement={() => handleDecrement(childrenCount, onChildrenChange)}
            onIncrement={() => {
              if (childrenCount >= maxChildrenAllowed) {
                showToast.warning(
                  "Guest limit",
                  `You can add up to ${maxChildrenAllowed} ${
                    maxChildrenAllowed === 1 ? "child" : "children"
                  }.`
                );
                return;
              }
              handleIncrement(childrenCount, onChildrenChange);
            }}
          />
          <GuestCounter
            label="Pets"
            count={pets}
            onDecrement={() => handleDecrement(pets, onPetsChange)}
            onIncrement={() => {
              if (pets >= maxPetsAllowed) {
                showToast.warning(
                  "Pet limit",
                  `You can add up to ${maxPetsAllowed} pet${
                    maxPetsAllowed === 1 ? "" : "s"
                  }.`
                );
                return;
              }
              handleIncrement(pets, onPetsChange);
            }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
