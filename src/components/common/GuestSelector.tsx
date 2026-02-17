"use client";

import Image from "next/image";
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

type GuestSelectorProps = {
  adults: number;
  childrenCount: number;
  pets: number;
  onAdultsChange: (count: number) => void;
  onChildrenChange: (count: number) => void;
  onPetsChange: (count: number) => void;
  children: React.ReactNode;
};

export default function GuestSelector({
  adults,
  childrenCount,
  pets,
  onAdultsChange,
  onChildrenChange,
  onPetsChange,
  children,
}: GuestSelectorProps) {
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

  const GuestCounter = ({
    label,
    count,
    onDecrement,
    onIncrement,
  }: {
    label: string;
    count: number;
    onDecrement: () => void;
    onIncrement: () => void;
  }) => (
    <div className="flex items-center justify-between guest-selector-row">
      <span className="guest-selector-label">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDecrement}
          disabled={count === 0}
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

  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent className="w-80 p-4 mt-1.5" align="start" sideOffset={8}>
        <h3 className="guest-selector-title">No. of Guests</h3>
        <div className="space-y-4 mt-4">
          <GuestCounter
            label="Adults"
            count={adults}
            onDecrement={() => handleDecrement(adults, onAdultsChange)}
            onIncrement={() => {
              if (adults < ADULTS_MAX_COUNT)
                handleIncrement(adults, onAdultsChange);
            }}
          />
          <GuestCounter
            label="Children"
            count={childrenCount}
            onDecrement={() => handleDecrement(childrenCount, onChildrenChange)}
            onIncrement={() => {
              if (childrenCount < CHILDREN_MAX_COUNT)
                handleIncrement(childrenCount, onChildrenChange);
            }}
          />
          <GuestCounter
            label="Pets"
            count={pets}
            onDecrement={() => handleDecrement(pets, onPetsChange)}
            onIncrement={() => {
              if (pets < PETS_MAX_COUNT) handleIncrement(pets, onPetsChange);
            }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
