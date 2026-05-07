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
import type { CartGuestAttribute } from "@/types/cart";
import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./styles/BookNowPopup.module.scss";

type BookNowPopupProps = {
  children: React.ReactNode;
  title: string;
  maxGuests: number;
  units: Unit[];
  locationName: string;
  productId?: string;
  onBook?: (bookingData: BookingData) => void | Promise<void>;
};

export type BookingData = {
  adults: number;
  children: number;
  pets: number;
  unitId: string | null;
  cabinBookings?: Array<{
    unitId: string;
    adults: number;
    children: number;
    pets: number;
  }>;
};

function displayCabinCode(unit: Unit): string {
  const raw =
    String(unit.name || "").trim() ||
    String(unit.unitCode || "").trim() ||
    String(unit.unitId || "").trim();
  if (!raw) return "";
  const normalized = raw.toUpperCase().replace(/^STAY_CABINS_/i, "");
  return normalized.split("_").pop()?.trim() || normalized;
}

function resolveCartItemProductId(item: {
  productId?: unknown;
  catalogProduct?: { productId?: string | number };
}): string {
  const catalogProduct = item.catalogProduct;
  const direct = item.productId;
  if (direct != null && String(direct).trim() !== "") {
    return String(direct).trim();
  }
  if (catalogProduct?.productId != null) {
    return String(catalogProduct.productId).trim();
  }
  return "";
}

export default function BookNowPopup({
  children,
  title,
  maxGuests,
  units,
  locationName,
  productId,
  onBook,
}: BookNowPopupProps) {
  const mapLocationLabel = locationName.trim();
  const isMobile = useMobile();
  const [open, setOpen] = useState(false);
  const [cabinBookings, setCabinBookings] = useState<
    Array<{
      unitId: string;
      unitCode: string;
      adults: number;
      children: number;
      pets: number;
    }>
  >([]);
  const [expandedUnitIds, setExpandedUnitIds] = useState<Set<string>>(
    () => new Set()
  );
  const hasInitializedExpandedUnits = useRef(false);

  // Widget (search bar) guest counts
  const widgetAdults = useAppSelector(selectWidgetAdults);
  const widgetChildren = useAppSelector(selectWidgetChildren);
  const widgetTotal = widgetAdults + widgetChildren;

  // Existing cart items
  const cartItems = useAppSelector(selectCartItems);
  const normalizedProductId = productId?.toString().trim();

  /** Catalog units only — no synthetic cabins when the API sends none. */
  const catalogUnits = units;

  // Update guest counts when dialog opens
  useEffect(() => {
    if (open) {
      const getCartGuestsForUnit = (unitId: string) => {
        if (!normalizedProductId) {
          return { adults: 0, children: 0, pets: 0 };
        }
        const existingItem = cartItems.find((item) => {
          const itemUnitId = String(item.unitId ?? "").trim();
          const itemProductId = resolveCartItemProductId(item);
          return itemUnitId === unitId && itemProductId === normalizedProductId;
        });
        if (!existingItem) {
          return { adults: 0, children: 0, pets: 0 };
        }
        const attr = existingItem.attribute as CartGuestAttribute | undefined;
        return {
          adults: attr?.adult ?? attr?.adults ?? 0,
          children: attr?.child ?? attr?.children ?? 0,
          pets: attr?.pet ?? attr?.pets ?? 0,
        };
      };

      const initialized = catalogUnits.map((unit) => {
        const fromCart = getCartGuestsForUnit(unit.unitId);
        return {
          unitId: unit.unitId,
          unitCode: displayCabinCode(unit),
          adults: fromCart.adults,
          children: fromCart.children,
          pets: fromCart.pets,
        };
      });
      setCabinBookings(initialized);
      if (!hasInitializedExpandedUnits.current) {
        setExpandedUnitIds(
          new Set(
            initialized
              .filter(
                (booking) =>
                  booking.adults + booking.children + booking.pets > 0
              )
              .map((booking) => booking.unitId)
          )
        );
        hasInitializedExpandedUnits.current = true;
      }
    } else {
      // Reset when dialog closes
      setCabinBookings([]);
      setExpandedUnitIds(new Set());
      hasInitializedExpandedUnits.current = false;
    }
  }, [open, catalogUnits, cartItems, normalizedProductId]);

  const toggleCabinExpanded = (unitId: string) => {
    setExpandedUnitIds((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) {
        next.delete(unitId);
      } else {
        next.add(unitId);
      }
      return next;
    });
  };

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
    unitId: string,
    field: "adults" | "children" | "pets"
  ) => {
    setCabinBookings((prev) =>
      prev.map((booking) => {
        if (booking.unitId !== unitId) return booking;
        if (field === "pets") {
          if (booking.pets >= PETS_MAX_COUNT) return booking;
          return { ...booking, pets: booking.pets + 1 };
        }
        const currentAdults = booking.adults;
        const currentChildren = booking.children;
        const guestTotal = currentAdults + currentChildren;
        if (guestTotal >= maxGuests) return booking;
        if (field === "adults" && booking.adults >= ADULTS_MAX_COUNT) {
          return booking;
        }
        if (field === "children" && booking.children >= CHILDREN_MAX_COUNT) {
          return booking;
        }
        return { ...booking, [field]: booking[field] + 1 };
      })
    );
  };

  const handleCounterDecrement = (
    unitId: string,
    field: "adults" | "children" | "pets"
  ) => {
    setCabinBookings((prev) =>
      prev.map((booking) => {
        if (booking.unitId !== unitId) return booking;
        if (booking[field] <= 0) return booking;
        return { ...booking, [field]: booking[field] - 1 };
      })
    );
  };

  const activeCabins = cabinBookings.filter(
    (booking) =>
      booking.adults > 0 && booking.adults + booking.children + booking.pets > 0
  );
  const canBook = activeCabins.length > 0;

  const handleBook = () => {
    if (activeCabins.length === 0) {
      return;
    }
    const firstCabin = activeCabins[0];
    const bookingData: BookingData = {
      adults: firstCabin.adults,
      children: firstCabin.children,
      pets: firstCabin.pets,
      unitId: firstCabin.unitId,
      cabinBookings: activeCabins.map((booking) => ({
        unitId: booking.unitId,
        adults: booking.adults,
        children: booking.children,
        pets: booking.pets,
      })),
    };

    void Promise.resolve(onBook?.(bookingData));

    // Check if total cabin guests exceed the BookingWidget guest count
    if (widgetTotal > 0) {
      const activeCabinUnitIds = new Set(
        activeCabins.map((booking) => booking.unitId)
      );
      const existingCartTotal = cartItems.reduce((sum, item) => {
        const attr = item.attribute as CartGuestAttribute | undefined;
        const itemUnitId = String(item.unitId ?? "").trim();
        const itemProductId = resolveCartItemProductId(item);

        // For the same product, if a unit is in current popup selection,
        // the popup value replaces cart value (avoid double counting).
        if (
          normalizedProductId &&
          itemProductId === normalizedProductId &&
          activeCabinUnitIds.has(itemUnitId)
        ) {
          return sum;
        }

        return (
          sum +
          (attr?.adult ?? attr?.adults ?? 0) +
          (attr?.child ?? attr?.children ?? 0)
        );
      }, 0);

      const newCabinTotal =
        existingCartTotal +
        activeCabins.reduce(
          (sum, booking) => sum + booking.adults + booking.children,
          0
        );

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
    setCabinBookings([]);
  };

  // Shared popup body content — flex column so header/footer stay visible and body scrolls within viewport
  const popupContent = (
    <>
      <div
        className={cn(
          "relative flex min-h-0 flex-col overflow-hidden",
          isMobile ? "max-h-full" : "max-h-[85vh]"
        )}
      >
        {/* Close Button - Top Right */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-1 top-4 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-transparent p-0 transition-colors hover:bg-[var(--off-white)]"
          aria-label="Close booking"
        >
          <X
            className="h-4 w-4 text-brand-black"
            strokeWidth={1.5}
            aria-hidden
          />
        </button>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Header — horizontal padding keeps long titles clear of the close control */}
          <div className="flex shrink-0 items-center justify-center px-12 pb-0 pt-6 sm:px-14">
            <div className="flex w-full min-w-0 max-w-full flex-col items-center text-center mt-10 mb-2 sm:mt-0">
              <h2
                className={cn(styles.bookNowTitle, "text-balance break-words")}
              >
                Book {title}
              </h2>
              <p className={styles.selectAccommodation}>Select Accommodation</p>
            </div>
          </div>
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 pb-4">
            {/* Guest Selection */}
            <div>
              <div className={styles.guestHeader}>
                <span className={styles.locationHeaderText}>
                  Location of {mapLocationLabel}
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
                  className={cn(
                    styles.cabinAreaPinWrap,
                    isMobile
                      ? styles.cabinAreaPinWrapMobile
                      : styles.cabinAreaPinWrapDesktop
                  )}
                >
                  <button
                    type="button"
                    className={styles.cabinAreaPinTrigger}
                    aria-label={`Select ${title}`}
                  >
                    <div className={styles.cabinAreaPinImage}>
                      {MAP_PIN_IMAGES.CABINS[0] ? (
                        <Image
                          src={MAP_PIN_IMAGES.CABINS[0]}
                          alt={title}
                          fill
                          className="object-cover"
                        />
                      ) : null}
                    </div>
                    <div className={styles.cabinAreaPinLine} />
                    <div className={styles.cabinAreaPinLabel}>{title}</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Location Map */}
            <div>
              <div className={styles.guestHeader}>
                <span className={styles.guestHeaderText}>
                  No. of Guests in this stay
                </span>
                <span className={styles.maxPeopleText}>
                  (Max {maxGuests} People)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-3">
              {cabinBookings.length === 0 ? (
                <div className={styles.noCabinsEmptyState}>
                  <p className={styles.noCabinsTitle}>No cabins available</p>
                  <p className={styles.noCabinsDescription}>
                    We could not load any bookable units for this property. Try
                    again later or pick another listing.
                  </p>
                </div>
              ) : (
                cabinBookings.map((booking) => (
                  <div
                    key={booking.unitId}
                    className={cn(
                      "self-start rounded-lg border p-2",
                      expandedUnitIds.has(booking.unitId)
                        ? "border-[var(--brand-orange)] bg-[var(--light-orange-100)]"
                        : "border-[var(--brand-black)] bg-white"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCabinExpanded(booking.unitId)}
                      className="w-full px-2 pb-3 pt-2 text-left"
                      aria-expanded={expandedUnitIds.has(booking.unitId)}
                    >
                      <div className="w-full">
                        <p className="text-center text-xl font-medium leading-none text-black">
                          Cabin
                        </p>
                        <p className="mt-2 text-center text-lg font-medium leading-none text-black">
                          {booking.unitCode}
                        </p>
                      </div>
                      {expandedUnitIds.has(booking.unitId) && (
                        <div className="mt-3 h-[2px] w-full bg-[var(--brand-orange)]" />
                      )}
                    </button>
                    {expandedUnitIds.has(booking.unitId) && (
                      <div className={styles.guestCounters}>
                        <div className="flex items-center justify-between">
                          <span className={styles.guestLabel}>Adults</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                handleCounterDecrement(booking.unitId, "adults")
                              }
                              className={styles.counterButton}
                            >
                              <Minus
                                className="h-8 w-7"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </button>
                            <span className={styles.guestValue}>
                              {booking.adults}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCounterChange(booking.unitId, "adults")
                              }
                              className={styles.counterButton}
                            >
                              <Plus
                                className="h-6 w-6"
                                strokeWidth={2}
                                aria-hidden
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
                                handleCounterDecrement(
                                  booking.unitId,
                                  "children"
                                )
                              }
                              className={styles.counterButton}
                            >
                              <Minus
                                className="h-8 w-7"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </button>
                            <span className={styles.guestValue}>
                              {booking.children}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCounterChange(booking.unitId, "children")
                              }
                              className={styles.counterButton}
                            >
                              <Plus
                                className="h-6 w-6"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={styles.guestLabel}>Pets</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                handleCounterDecrement(booking.unitId, "pets")
                              }
                              className={styles.counterButton}
                            >
                              <Minus
                                className="h-8 w-7"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </button>
                            <span className={styles.guestValue}>
                              {booking.pets}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCounterChange(booking.unitId, "pets")
                              }
                              className={styles.counterButton}
                            >
                              <Plus
                                className="h-6 w-6"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex shrink-0 justify-between gap-3 border-t px-5 pb-4 pt-4 shadow-md">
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
            <span>Book this cabin</span>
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
                className={cn(
                  styles.mobileBottomSheet,
                  "flex max-h-[90vh] min-h-0 flex-col overflow-hidden rounded-t-[12px]"
                )}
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
      <DialogContent className="flex max-h-[85vh] min-h-0 w-full max-w-[600px] flex-col gap-0 overflow-hidden bg-white p-0 shadow-lg rounded-xl [&>button]:hidden">
        <DialogTitle className="sr-only">Book Now</DialogTitle>
        {popupContent}
      </DialogContent>
    </Dialog>
  );
}
