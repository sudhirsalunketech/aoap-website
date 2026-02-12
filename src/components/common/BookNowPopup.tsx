"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Unit } from "@/lib/api/catalogs";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./styles/BookNowPopup.module.scss";

type BookNowPopupProps = {
  children: React.ReactNode;
  title: string;
  maxGuests?: number;
  units?: Unit[];
  locationName?: string;
  initialUnitId?: string | null;
  onBook?: (bookingData: BookingData) => void;
  // Edit mode props
  isEditMode?: boolean;
  cartItemId?: string;
  cartId?: string;
  productId?: string;
  checkIn?: string;
  checkOut?: string;
  onUpdate?: (bookingData: BookingData) => void;
  initialAdults?: number;
  initialChildren?: number;
  initialPets?: number;
};

export type BookingData = {
  adults: number;
  children: number;
  pets: number;
  unitId: string | null;
};

const DEFAULT_MAX_GUESTS = 4;

export default function BookNowPopup({
  children,
  title,
  maxGuests = DEFAULT_MAX_GUESTS,
  units = [],
  locationName = "Trackside Bunk House",
  initialUnitId = null,
  onBook,
  isEditMode = false,
  cartItemId,
  cartId,
  productId,
  checkIn,
  checkOut,
  onUpdate,
  initialAdults,
  initialChildren,
  initialPets,
}: BookNowPopupProps) {
  const isMobile = useMobile();
  const [open, setOpen] = useState(false);
  const [adults, setAdults] = useState(initialAdults ?? 0);
  const [childrenCount, setChildrenCount] = useState(initialChildren ?? 0);
  const [pets, setPets] = useState(initialPets ?? 0);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(
    initialUnitId
  );

  // Update selectedUnitId and guest counts when dialog opens
  useEffect(() => {
    if (open) {
      if (initialUnitId) {
        setSelectedUnitId(initialUnitId);
      }
      if (isEditMode) {
        // Initialize guest counts for edit mode
        if (initialAdults !== undefined) setAdults(initialAdults);
        if (initialChildren !== undefined) setChildrenCount(initialChildren);
        if (initialPets !== undefined) setPets(initialPets);
      }
    } else {
      // Reset when dialog closes
      setSelectedUnitId(initialUnitId || null);
      if (!isEditMode) {
        setAdults(0);
        setChildrenCount(0);
        setPets(0);
      }
    }
  }, [
    open,
    initialUnitId,
    isEditMode,
    initialAdults,
    initialChildren,
    initialPets,
  ]);

  // Lock body scroll when mobile bottom sheet is open
  useEffect(() => {
    if (isMobile && open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isMobile, open]);

  const handleCounterChange = (
    value: number,
    setter: (value: number) => void,
    currentAdults: number,
    currentChildren: number,
    currentPets: number
  ) => {
    const currentTotal = currentAdults + currentChildren + currentPets;
    if (currentTotal < maxGuests) {
      setter(value + 1);
    }
  };

  const handleCounterDecrement = (
    value: number,
    setter: (value: number) => void
  ) => {
    if (value > 0) {
      setter(value - 1);
    }
  };

  const handleUnitSelect = (unitId: string) => {
    setSelectedUnitId(selectedUnitId === unitId ? null : unitId);
  };

  const handleBook = () => {
    if (!selectedUnitId) {
      return; // Don't allow booking without selecting a unit
    }
    const bookingData: BookingData = {
      adults,
      children: childrenCount,
      pets,
      unitId: selectedUnitId,
    };

    if (isEditMode && onUpdate) {
      onUpdate(bookingData);
    } else {
      onBook?.(bookingData);
    }
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
    // Reset form
    setAdults(0);
    setChildrenCount(0);
    setPets(0);
    setSelectedUnitId(null);
  };

  // Shared popup body content
  const popupContent = (
    <>
      <div className="relative">
        {/* Close Button - Top Right */}
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 z-50 p-2 hover:opacity-70 transition-opacity"
          aria-label="Close booking"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
          >
            <mask
              id="mask0_5702_111534"
              style={{ maskType: "alpha" }}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="28"
              height="28"
            >
              <rect width="28" height="28" fill="#D9D9D9" />
            </mask>
            <g mask="url(#mask0_5702_111534)">
              <path
                d="M8.39994 20.6536L7.34619 19.5998L12.9462 13.9998L7.34619 8.39982L8.39994 7.34607L13.9999 12.9461L19.5999 7.34607L20.6537 8.39982L15.0537 13.9998L20.6537 19.5998L19.5999 20.6536L13.9999 15.0536L8.39994 20.6536Z"
                fill="#5D5D5D"
              />
            </g>
          </svg>
        </button>
        <div className="">
          {/* Header */}
          <div className="flex items-center justify-center py-2.5">
            <div className="flex flex-col items-center mt-12 sm:mt-0">
              <h2 className={styles.bookNowTitle}>Book {title}</h2>
              <p className={styles.selectAccommodation}>Select Accommodation</p>
            </div>
          </div>
          <div className="space-y-4 min-h-[400px] max-h-[400px] overflow-y-auto px-6 pb-4 scrollbar-hide">
            {/* Guest Selection */}
            <div>
              <div className={styles.guestHeader}>
                <span className={styles.guestHeaderText}>
                  No. of Guests in this stay
                </span>
                <span className={styles.maxPeopleText}>
                  (Max {maxGuests} People)
                </span>
              </div>
              <div className={styles.guestCounters}>
                <div className="flex items-center justify-between">
                  <span className={styles.guestLabel}>Adults</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCounterDecrement(adults, setAdults)}
                      className="filter-counter-button"
                    >
                      <Image
                        src="/icons/minus.svg"
                        alt="Decrease"
                        width={12}
                        height={2}
                        unoptimized
                      />
                    </button>
                    <span className={styles.guestValue}>{adults}</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCounterChange(
                          adults,
                          setAdults,
                          adults,
                          childrenCount,
                          pets
                        )
                      }
                      className="filter-counter-button"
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
                <div className="flex items-center justify-between">
                  <span className={styles.guestLabel}>Children</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleCounterDecrement(childrenCount, setChildrenCount)
                      }
                      className="filter-counter-button"
                    >
                      <Image
                        src="/icons/minus.svg"
                        alt="Decrease"
                        width={12}
                        height={2}
                        unoptimized
                      />
                    </button>
                    <span className={styles.guestValue}>{childrenCount}</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCounterChange(
                          childrenCount,
                          setChildrenCount,
                          adults,
                          childrenCount,
                          pets
                        )
                      }
                      className="filter-counter-button"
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
                <div className="flex items-center justify-between">
                  <span className={styles.guestLabel}>Pets</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCounterDecrement(pets, setPets)}
                      className="filter-counter-button"
                    >
                      <Image
                        src="/icons/minus.svg"
                        alt="Decrease"
                        width={12}
                        height={2}
                        unoptimized
                      />
                    </button>
                    <span className={styles.guestValue}>{pets}</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCounterChange(
                          pets,
                          setPets,
                          adults,
                          childrenCount,
                          pets
                        )
                      }
                      className="filter-counter-button"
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
              </div>
            </div>

            {/* Location Map */}
            <div>
              <div className={styles.guestHeader}>
                <span className={styles.locationHeaderText}>
                  Location of {locationName}
                </span>
              </div>
              <div className={styles.mapContainer}>
                <Image
                  src="/images/green-bg-map.png"
                  alt="Location Map"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Available Locations */}
            <div>
              <h3 className={styles.availableLocationsTitle}>
                {units.length} Available Locations
              </h3>
              <div className={styles.cabinGrid}>
                {units.map((unit) => {
                  const isSelected = selectedUnitId === unit.unitId;
                  return (
                    <button
                      key={unit.unitId}
                      type="button"
                      onClick={() => handleUnitSelect(unit.unitId)}
                      className={cn(
                        styles.cabinPill,
                        isSelected && styles.cabinPillSelected
                      )}
                    >
                      Cabin <br /> {unit.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="px-5 pb-4 pt-4 flex justify-between gap-3 border-t shadow-md">
          <button
            type="button"
            onClick={handleCancel}
            className="filter-clear-button"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleBook}
            disabled={!selectedUnitId}
            className={cn(
              "filter-apply-button",
              !selectedUnitId && "opacity-50 cursor-not-allowed"
            )}
          >
            <span>{isEditMode ? "Update this cabin" : "Book this cabin"}</span>
            <div className="filter-apply-button-icon">
              <Image
                src="/icons/orange-circle-arrow.svg"
                alt="Arrow in circle"
                width={28}
                height={28}
                className="w-7 h-7"
                unoptimized
              />
            </div>
          </button>
        </div>
      </div>
    </>
  );

  // Mobile: custom bottom sheet rendered via portal
  if (isMobile) {
    return (
      <>
        <div onClick={() => setOpen(true)}>{children}</div>
        {open &&
          createPortal(
            <div className={styles.mobileOverlay} onClick={handleCancel}>
              <div
                className={styles.mobileBottomSheet}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Grunge border image on top */}
                <div className={styles.mobileTopBorder} />
                {popupContent}
              </div>
            </div>,
            document.body
          )}
      </>
    );
  }

  // Desktop: standard Radix Dialog
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-[500px] w-full max-h-[85vh] h-auto p-0 bg-white shadow-lg [&>button]:hidden">
        {popupContent}
      </DialogContent>
    </Dialog>
  );
}
