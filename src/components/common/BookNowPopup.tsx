"use client";

import { createPortal } from "react-dom";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

import { CounterTipButton } from "@/components/common/CounterTipButton";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CounterInput } from "./CounterInput";
import { Button } from "@/components/ui/Button";
import { ShoppingCart } from "@/components/icons/ShoppingCart";
import CloseButton from "./CloseButton";

import { MAP_PIN_IMAGES } from "@/constants/mapPinImages";
import { useMobile } from "@/hooks/useMobile";
import { Unit } from "@/lib/api/catalogs";
import showToast from "@/lib/toast";
import { canIncrementGuests, cn, pluralize } from "@/lib/utils";
import { selectCartItems } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import type {
  BookNowPopupProps,
  BookingData,
  CabinBookingRow,
} from "@/types/bookNowPopup";
import type { CartGuestAttribute } from "@/types/cart";
import styles from "./styles/BookNowPopup.module.scss";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { selectConfigValue } from "@/store/features/configSlice";
import { ButtonVariant } from "@/types/common";

const TOAST_OPTS = { duration: 6000, position: "top-right" as const };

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

function getGuestReason(adult: number, child: number, maxGuests: number) {
  const canIncrease = canIncrementGuests(adult, child, maxGuests);

  return canIncrease ? undefined : "Cannot add any more guests";
}

function getAdultReason(
  adult: number,
  child: number,
  maxGuests: number,
  isIncrement: boolean
) {
  if (isIncrement) {
    const guestReason = getGuestReason(adult, child, maxGuests);
    if (guestReason && isIncrement) return guestReason;
  } else {
    if (adult === 1) return "At least one adult is required";
  }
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
  const [cabinBookings, setCabinBookings] = useState<CabinBookingRow[]>([]);
  const [expandedUnitIds, setExpandedUnitIds] = useState<Set<string>>(
    () => new Set()
  );
  const maxPets = useAppSelector((state) =>
    selectConfigValue(state, CONFIG_KEYS.MAX_PETS)
  );

  // Existing cart items
  const cartItems = useAppSelector(selectCartItems);
  const cartItemUnitMap = useMemo(
    () => new Map(cartItems.map((item) => [item.unitId, item])),
    [cartItems]
  );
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
        const adults = fromCart.adults > 0 ? fromCart.adults : 1;
        return {
          unitId: unit.unitId,
          unitCode: displayCabinCode(unit),
          adults: adults,
          children: fromCart.children,
          pets: fromCart.pets,
          booked: unit.booked,
        };
      });
      setCabinBookings(initialized);
    } else {
      // Reset when dialog closes
      setCabinBookings([]);
      setExpandedUnitIds(new Set());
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

  const setCount = (
    unitId: string,
    value: number,
    field: "adults" | "children" | "pets"
  ) => {
    setCabinBookings((prev) => {
      return prev.map((booking) => {
        if (booking.unitId !== unitId) return booking;
        return { ...booking, [field]: value };
      });
    });
  };

  const activeCabins = cabinBookings.filter(
    (booking) =>
      booking.adults > 0 && booking.adults + booking.children + booking.pets > 0
  );
  /** Book stays enabled when units exist; validation messages are toasts on submit only. */
  const canBook = catalogUnits.length > 0;

  const handleBook = () => {
    if (activeCabins.length === 0) {
      showToast.error(
        "Select a cabin",
        "Add at least one adult with guests in a cabin before booking.",
        TOAST_OPTS
      );
      return;
    }

    for (const b of activeCabins) {
      if (b.adults + b.children > maxGuests) {
        showToast.error(
          "Cabin capacity",
          `Cabin ${b.unitCode} allows at most ${maxGuests} people (adults + children).`,
          TOAST_OPTS
        );
        return;
      }
    }

    const firstCabin = activeCabins[0];
    const bookingData: BookingData = {
      adults: firstCabin.adults,
      children: firstCabin.children,
      pets: firstCabin.pets,
      unitId: firstCabin.unitId,
      cabinBookings: activeCabins.filter((booking) => {
        if (expandedUnitIds.has(booking.unitId)) {
          return {
            unitId: booking.unitId,
            adults: booking.adults,
            children: booking.children,
            pets: booking.pets,
          };
        }
        return false;
      }),
    };

    void Promise.resolve(onBook?.(bookingData));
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
        <CloseButton onClick={() => setOpen(false)} />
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
                  <Button
                    variant={ButtonVariant.NONE}
                    type="button"
                    className={`${styles.cabinAreaPinTrigger} inline`}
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
                  </Button>
                </div>
              </div>
            </div>

            {/* Location Map */}
            <div>
              <div className={styles.guestHeader}>
                <span className={styles.guestHeaderText}>
                  Number of Guests for this Stay
                </span>
                <span className={styles.maxPeopleText}>
                  (Maximum {maxGuests} {""}
                  {pluralize({
                    length: maxGuests,
                    singular: "Guest",
                    plural: "Guests",
                  })}
                  )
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
                cabinBookings.map((booking) => {
                  const adults = booking.adults;
                  const children = booking.children;
                  const pets = booking.pets;
                  const canIncreaseGuests = canIncrementGuests(
                    adults,
                    children,
                    maxGuests
                  );
                  const inCart = cartItemUnitMap.has(booking.unitId);
                  const isExpanded =
                    expandedUnitIds.has(booking.unitId) || inCart;
                  return (
                    <div
                      key={booking.unitId}
                      className={cn(
                        "self-start rounded-lg border border-[var(--brand-black)] bg-white p-2",
                        booking.booked &&
                          "cursor-not-allowed border-gray-300 bg-gray-100 opacity-60",
                        !booking.booked &&
                          isExpanded &&
                          "border-[var(--brand-orange)] bg-[var(--light-orange-100)]"
                      )}
                    >
                      <Button
                        variant={ButtonVariant.NONE}
                        type="button"
                        disabled={booking.booked}
                        onClick={() => {
                          if (!booking.booked) {
                            toggleCabinExpanded(booking.unitId);
                          }
                        }}
                        className={cn(
                          "w-full px-2 pb-3 pt-2 text-left cursor-pointer block",
                          booking.booked && "cursor-not-allowed opacity-60"
                        )}
                        aria-expanded={isExpanded}
                      >
                        <div className="w-full">
                          <div className="flex items-center justify-center gap-2">
                            <p className="text-center text-xl font-medium leading-none text-black">
                              Cabin
                            </p>
                            {inCart && <ShoppingCart />}
                          </div>

                          <p className="mt-2 text-center text-lg font-medium leading-none text-black">
                            {booking.unitCode}
                          </p>
                        </div>

                        {isExpanded && !booking.booked && (
                          <div className="mt-3 h-0.5 w-full bg-[var(--brand-orange)]" />
                        )}
                      </Button>
                      {isExpanded && (
                        <div className={styles.guestCounters}>
                          <div className="flex items-center justify-between">
                            <span className={styles.guestLabel}>Adults</span>
                            <CounterInput
                              minValue={inCart ? adults : 1}
                              count={adults}
                              canIncrement={!inCart && canIncreaseGuests}
                              incrementTitle={
                                inCart
                                  ? undefined
                                  : getAdultReason(
                                      adults,
                                      children,
                                      maxGuests,
                                      true
                                    )
                              }
                              decrementTitle={
                                inCart
                                  ? undefined
                                  : getAdultReason(
                                      adults,
                                      children,
                                      maxGuests,
                                      false
                                    )
                              }
                              setCount={(count) => {
                                setCount(booking.unitId, count, "adults");
                              }}
                              label=""
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className={styles.guestLabel}>Children</span>
                            <CounterInput
                              minValue={inCart ? children : 0}
                              count={children}
                              canIncrement={!inCart && canIncreaseGuests}
                              incrementTitle={
                                inCart
                                  ? undefined
                                  : getGuestReason(adults, children, maxGuests)
                              }
                              setCount={(count) => {
                                setCount(booking.unitId, count, "children");
                              }}
                              label=""
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className={styles.guestLabel}>Pets</span>
                            <CounterInput
                              minValue={inCart ? pets : 0}
                              count={pets}
                              canIncrement={!inCart && pets < Number(maxPets)}
                              setCount={(count) => {
                                setCount(booking.unitId, count, "pets");
                              }}
                              label=""
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex shrink-0 justify-between gap-3 border-t px-5 pb-4 pt-4 shadow-md">
          <Button
            type="button"
            variant={ButtonVariant.NONE}
            onClick={handleCancel}
            className="filter-clear-button"
          >
            Cancel
          </Button>
          <CounterTipButton
            type="button"
            onClick={handleBook}
            disabledReason={
              !canBook
                ? "No cabins are available to book for this listing."
                : null
            }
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
          </CounterTipButton>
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
