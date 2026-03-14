"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ADULTS_MAX_COUNT,
  CHILDREN_MAX_COUNT,
  PETS_MAX_COUNT,
} from "@/constants/configKeys";
import { MAP_PIN_IMAGES } from "@/constants/mapPinImages";
import { useMobile } from "@/hooks/useMobile";
import { Unit } from "@/lib/api/catalogs";
import showToast from "@/lib/toast";
import { cn } from "@/lib/utils";
import {
  selectAdults as selectWidgetAdults,
  selectChildren as selectWidgetChildren,
} from "@/store/features/bookingSlice";
import { selectCartItems } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { useEffect, useState } from "react";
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
const CABIN_AREA_PIN_LEFT = "19%";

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

  // Widget (search bar) guest counts
  const widgetAdults = useAppSelector(selectWidgetAdults);
  const widgetChildren = useAppSelector(selectWidgetChildren);
  const widgetTotal = widgetAdults + widgetChildren;

  // Existing cart items
  const cartItems = useAppSelector(selectCartItems);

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
    currentChildren: number
  ) => {
    const guestTotal = currentAdults + currentChildren;
    if (guestTotal < maxGuests) {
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

  const handleCabinAreaPinClick = () => {
    if (!selectedUnitId && units.length > 0) {
      setSelectedUnitId(units[0].unitId);
    }
  };

  const totalGuests = adults + childrenCount + pets;
  const canBook = Boolean(selectedUnitId) && totalGuests > 0 && adults > 0;

  const handleBook = () => {
    if (!selectedUnitId || totalGuests < 1 || adults < 1) {
      return;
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

    // Check if total cabin guests exceed the BookingWidget guest count
    if (widgetTotal > 0) {
      const existingCartTotal = cartItems.reduce((sum, item) => {
        const attr = item.attribute as
          | { adult?: number; child?: number }
          | undefined;
        // In edit mode, exclude the current item being edited
        if (isEditMode && (item.cartItemId as string) === cartItemId) {
          return sum;
        }
        return sum + (attr?.adult ?? 0) + (attr?.child ?? 0);
      }, 0);

      const newCabinTotal = existingCartTotal + adults + childrenCount;

      if (newCabinTotal > widgetTotal) {
        showToast.warning(
          "Guest count exceeded",
          `Your cabin selections total ${newCabinTotal} guests, but your search is for ${widgetTotal}. Consider updating your guest count in the booking bar.`,
          { duration: 5000, position: "top-right" }
        );
      }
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
          className="absolute right-1 top-4 z-50 p-2 hover:opacity-70 transition-opacity"
          aria-label="Close booking"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="14" cy="14" r="13" fill="#F1F1F1" />
            <path
              d="M18 10L10 18"
              stroke="#494745"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M10 10L18 18"
              stroke="#494745"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <div className="">
          {/* Header */}
          <div className="flex items-center justify-center pt-6">
            <div className="flex flex-col items-center mt-10 mb-2 sm:mt-0">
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
                      className={styles.counterButton}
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
                      onClick={() => {
                        if (adults < ADULTS_MAX_COUNT)
                          handleCounterChange(
                            adults,
                            setAdults,
                            adults,
                            childrenCount
                          );
                      }}
                      className={styles.counterButton}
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
                      className={styles.counterButton}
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
                      onClick={() => {
                        if (childrenCount < CHILDREN_MAX_COUNT)
                          handleCounterChange(
                            childrenCount,
                            setChildrenCount,
                            adults,
                            childrenCount
                          );
                      }}
                      className={styles.counterButton}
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
                      className={styles.counterButton}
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
                      onClick={() => {
                        if (pets < PETS_MAX_COUNT) setPets(pets + 1);
                      }}
                      className={styles.counterButton}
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
                  src="/images/maps-and-directions-images/map-enhanced.png"
                  alt="Location Map"
                  fill
                  className="object-cover"
                />
                <div
                  className={styles.cabinAreaPinWrap}
                  style={{
                    left: CABIN_AREA_PIN_LEFT,
                    top: isMobile ? "85%" : "95%",
                  }}
                >
                  <button
                    type="button"
                    className={styles.cabinAreaPinTrigger}
                    aria-label={`Select ${title}`}
                  >
                    <div className={styles.cabinAreaPinImage}>
                      <Image
                        src={
                          MAP_PIN_IMAGES.CABINS[0] ||
                          "/images/default-booking.webp"
                        }
                        alt={title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className={styles.cabinAreaPinLine} />
                    <div className={styles.cabinAreaPinLabel}>{title}</div>
                  </button>
                </div>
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
            disabled={!canBook}
            className={cn(
              "filter-apply-button",
              !canBook && "opacity-50 cursor-not-allowed"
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
                className={cn(styles.mobileBottomSheet, "rounded-t-[12px]")}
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
      <DialogContent className="max-w-[500px] w-full max-h-[85vh] h-auto p-0 bg-white shadow-lg rounded-xl [&>button]:hidden">
        <DialogTitle className="sr-only">Book Now</DialogTitle>
        {popupContent}
      </DialogContent>
    </Dialog>
  );
}
