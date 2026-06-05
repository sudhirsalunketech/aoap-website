"use client";
import { CounterTipButton } from "@/components/common/CounterTipButton";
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
import { cn, pluralize } from "@/lib/utils";
import {
  selectAdults as selectWidgetAdults,
  selectChildren as selectWidgetChildren,
  selectPets as selectWidgetPets,
} from "@/store/features/bookingSlice";
import { selectCartItems } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import type {
  BookNowPopupProps,
  BookingData,
  CabinBookingRow,
  CartGuestPetTotals,
  GuestCounterReasonCtx,
  TotalsAcrossCabins,
} from "@/types/bookNowPopup";
import type { CartGuestAttribute } from "@/types/cart";
import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./styles/BookNowPopup.module.scss";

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

/** Mirrors `handleCounterChange` for adults + — first matching rule wins. */
function adultPlusBlockedReason(
  booking: CabinBookingRow,
  ctx: GuestCounterReasonCtx
): string | null {
  const guestTotal = booking.adults + booking.children;
  if (guestTotal >= ctx.maxGuests) {
    return `This cabin allows up to ${ctx.maxGuests} people.`;
  }
  if (booking.adults >= ADULTS_MAX_COUNT) {
    return `You can add at most ${ADULTS_MAX_COUNT} adults per cabin.`;
  }
  return null;
}

/** Mirrors `handleCounterChange` for children + */
function childPlusBlockedReason(
  booking: CabinBookingRow,
  ctx: GuestCounterReasonCtx
): string | null {
  if (booking.adults < 1) {
    return "An adult is required to book for children.";
  }
  const guestTotal = booking.adults + booking.children;
  if (guestTotal >= ctx.maxGuests) {
    return `This cabin allows up to ${ctx.maxGuests} people.`;
  }
  if (booking.children >= CHILDREN_MAX_COUNT) {
    return `You can add at most ${CHILDREN_MAX_COUNT} children per cabin.`;
  }
  return null;
}

/** Mirrors `handleCounterChange` for pets + */
function petPlusBlockedReason(
  booking: CabinBookingRow,
  totals: TotalsAcrossCabins,
  ctx: GuestCounterReasonCtx
): string | null {
  if (ctx.searchPartyActive && ctx.widgetPets === 0) {
    return "Your search does not include pets. Add pets in the booking bar if you need them, or keep this cabin without pets.";
  }
  if (!ctx.petsAllowed && !ctx.petsFromSearch) {
    return "This cabin is not pet friendly and your search does not include pets, so pets cannot be added here.";
  }
  if (booking.adults < 1) {
    return "An adult is required to book for pet.";
  }
  if (!ctx.petsAllowed) {
    return "This cabin is not pet friendly. Please select a different cabin.";
  }
  if (booking.pets >= PETS_MAX_COUNT) {
    return `You can add at most ${PETS_MAX_COUNT} pets per cabin.`;
  }
  return null;
}

/** Mirrors `handleCounterDecrement` for adults − */
function adultMinusBlockedReason(booking: CabinBookingRow): string | null {
  if (booking.adults <= 0) {
    return "Adult count is already at the minimum for this cabin.";
  }
  if (booking.adults === 1 && (booking.children > 0 || booking.pets > 0)) {
    return "Remove children and pets from this cabin first; then you can reduce adults below one.";
  }
  return null;
}

function childMinusBlockedReason(booking: CabinBookingRow): string | null {
  if (booking.children <= 0) {
    return "Child count is already at the minimum for this cabin.";
  }
  return null;
}

function petMinusBlockedReason(booking: CabinBookingRow): string | null {
  if (booking.pets <= 0) {
    return "Pet count is already at the minimum for this cabin.";
  }
  return null;
}

export default function BookNowPopup({
  children,
  title,
  maxGuests,
  units,
  locationName,
  productId,
  petsAllowed = true,
  onBook,
}: BookNowPopupProps) {
  const mapLocationLabel = locationName.trim();
  const isMobile = useMobile();
  const [open, setOpen] = useState(false);
  const [cabinBookings, setCabinBookings] = useState<CabinBookingRow[]>([]);
  const [expandedUnitIds, setExpandedUnitIds] = useState<Set<string>>(
    () => new Set()
  );
  const hasInitializedExpandedUnits = useRef(false);

  // Widget (search bar) guest counts
  const widgetAdults = useAppSelector(selectWidgetAdults);
  const widgetChildren = useAppSelector(selectWidgetChildren);
  const widgetPets = useAppSelector(selectWidgetPets);
  const widgetTotal = widgetAdults + widgetChildren;
  /** API guest count from search: adults + children only (pets tracked separately). */
  const widgetGuestTotal = widgetAdults + widgetChildren;
  const searchPartyActive = useMemo(
    () => widgetAdults + widgetChildren + widgetPets > 0,
    [widgetAdults, widgetChildren, widgetPets]
  );
  /** Search includes pets: allow pet counts in UI; pet-friendly policy is enforced on Book only. */
  const petsFromSearch = searchPartyActive && widgetPets > 0;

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
          booked: unit.booked,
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
    setCabinBookings((prev) => {
      const booking = prev.find((b) => b.unitId === unitId);
      if (!booking) return prev;

      const sum = prev.reduce(
        (acc, b) => {
          acc.adults += b.adults;
          acc.children += b.children;
          acc.pets += b.pets;
          return acc;
        },
        { adults: 0, children: 0, pets: 0 }
      );

      if (field === "pets") {
        if (searchPartyActive && widgetPets === 0) {
          return prev;
        }
        if (!petsAllowed && !petsFromSearch) {
          return prev;
        }
        if (!petsAllowed) {
          return prev;
        }
        if (booking.adults < 1) {
          return prev;
        }
        if (booking.pets >= PETS_MAX_COUNT) return prev;

        return prev.map((b) =>
          b.unitId === unitId ? { ...b, pets: b.pets + 1 } : b
        );
      }

      if (field === "children" && booking.adults < 1) {
        return prev;
      }

      const guestTotal = booking.adults + booking.children;
      if (guestTotal >= maxGuests) {
        return prev;
      }

      if (field === "adults") {
        if (booking.adults >= ADULTS_MAX_COUNT) return prev;
        return prev.map((b) =>
          b.unitId === unitId ? { ...b, adults: b.adults + 1 } : b
        );
      }

      if (booking.children >= CHILDREN_MAX_COUNT) return prev;
      return prev.map((b) =>
        b.unitId === unitId ? { ...b, children: b.children + 1 } : b
      );
    });
  };

  const handleCounterDecrement = (
    unitId: string,
    field: "adults" | "children" | "pets"
  ) => {
    setCabinBookings((prev) =>
      prev.map((booking) => {
        if (booking.unitId !== unitId) return booking;
        if (booking[field] <= 0) return booking;
        if (
          field === "adults" &&
          booking.adults === 1 &&
          (booking.children > 0 || booking.pets > 0)
        ) {
          return booking;
        }
        return { ...booking, [field]: booking[field] - 1 };
      })
    );
  };

  const activeCabins = cabinBookings.filter(
    (booking) =>
      booking.adults > 0 && booking.adults + booking.children + booking.pets > 0
  );
  /** Book stays enabled when units exist; validation messages are toasts on submit only. */
  const canBook = catalogUnits.length > 0;
  const totalsAcrossCabins = cabinBookings.reduce(
    (acc, b) => {
      acc.adults += b.adults;
      acc.children += b.children;
      acc.pets += b.pets;
      return acc;
    },
    { adults: 0, children: 0, pets: 0 }
  );

  const guestCounterReasonCtx = useMemo(
    (): GuestCounterReasonCtx => ({
      maxGuests,
      searchPartyActive,
      widgetAdults,
      widgetChildren,
      widgetPets,
      widgetTotal,
      petsAllowed,
      petsFromSearch,
    }),
    [
      maxGuests,
      searchPartyActive,
      widgetAdults,
      widgetChildren,
      widgetPets,
      widgetTotal,
      petsAllowed,
      petsFromSearch,
    ]
  );

  const handleBook = () => {
    if (activeCabins.length === 0) {
      showToast.error(
        "Select a cabin",
        "Add at least one adult with guests in a cabin before booking.",
        TOAST_OPTS
      );
      return;
    }

    const cabinChildNoAdult = cabinBookings.find(
      (b) => b.children > 0 && b.adults < 1
    );
    if (cabinChildNoAdult) {
      showToast.error(
        "Adult required",
        "Children and pets require at least one adult in each cabin to book.",
        TOAST_OPTS
      );
      return;
    }

    const cabinPetNoAdult = cabinBookings.find(
      (b) => b.pets > 0 && b.adults < 1
    );
    if (cabinPetNoAdult) {
      showToast.error(
        "Adult required",
        "Children and pets require at least one adult in each cabin to book.",
        TOAST_OPTS
      );
      return;
    }

    if (searchPartyActive && widgetPets === 0 && totalsAcrossCabins.pets > 0) {
      showToast.error(
        "Guest count exceeded",
        "Guest count exceeded. Please update your search in the booking bar.",
        TOAST_OPTS
      );
      return;
    }

    if (
      searchPartyActive &&
      (totalsAcrossCabins.adults > widgetAdults ||
        totalsAcrossCabins.children > widgetChildren)
    ) {
      showToast.error(
        "Above search guest count",
        "Guest count exceeded. Please update your search or reduce adults and children before continuing.",
        TOAST_OPTS
      );
      return;
    }

    if (
      searchPartyActive &&
      widgetPets > 0 &&
      totalsAcrossCabins.pets > widgetPets
    ) {
      showToast.error(
        "Guest count exceeded",
        "Guest count exceeded. Please update your search in the booking bar.",
        TOAST_OPTS
      );
      return;
    }

    const activeCabinUnitIds = new Set(activeCabins.map((b) => b.unitId));
    const {
      existingCartGuests,
      existingCartPets,
      existingCartAdults,
      existingCartChildren,
    } = cartItems.reduce(
      (acc: CartGuestPetTotals, item) => {
        const attr = item.attribute as CartGuestAttribute | undefined;
        const itemUnitId = String(item.unitId ?? "").trim();
        const itemProductId = resolveCartItemProductId(item);
        if (
          normalizedProductId &&
          itemProductId === normalizedProductId &&
          activeCabinUnitIds.has(itemUnitId)
        ) {
          return acc;
        }
        const a = attr?.adult ?? attr?.adults ?? 0;
        const c = attr?.child ?? attr?.children ?? 0;
        const p = attr?.pet ?? attr?.pets ?? 0;
        acc.existingCartGuests += a + c;
        acc.existingCartPets += p;
        acc.existingCartAdults += a;
        acc.existingCartChildren += c;
        return acc;
      },
      {
        existingCartGuests: 0,
        existingCartPets: 0,
        existingCartAdults: 0,
        existingCartChildren: 0,
      } satisfies CartGuestPetTotals
    );

    const { thisBookingGuests, thisBookingPets } = activeCabins.reduce(
      (acc, b) => {
        acc.thisBookingGuests += b.adults + b.children;
        acc.thisBookingPets += b.pets;
        return acc;
      },
      { thisBookingGuests: 0, thisBookingPets: 0 }
    );

    const totalAllocatedGuests = existingCartGuests + thisBookingGuests;
    const totalAllocatedPets = existingCartPets + thisBookingPets;
    if (searchPartyActive) {
      if (totalAllocatedGuests > widgetGuestTotal) {
        showToast.error(
          "Guest count exceeded",
          "Guest count exceeded. Please update your search in the booking bar.",
          TOAST_OPTS
        );
        return;
      }
      if (totalAllocatedPets > widgetPets) {
        showToast.error(
          "Guest count exceeded",
          "Pet count exceeds your search. Please update your search in the booking bar.",
          TOAST_OPTS
        );
        return;
      }

      const totalAllocatedAdults =
        existingCartAdults + totalsAcrossCabins.adults;
      const totalAllocatedChildren =
        existingCartChildren + totalsAcrossCabins.children;

      // Trigger the check if the user is assigning their last remaining adult from the search criteria
      if (totalAllocatedAdults === widgetAdults) {
        const isChildrenRemaining = totalAllocatedChildren < widgetChildren;
        const isPetsRemaining =
          widgetPets > 0 && totalAllocatedPets < widgetPets;

        if (isChildrenRemaining && isPetsRemaining) {
          showToast.error(
            "Assign remaining guests",
            "Please assign your remaining children and pets to a cabin before completing your booking.",
            TOAST_OPTS
          );
          return;
        }

        if (isChildrenRemaining) {
          const remainingCount = widgetChildren - totalAllocatedChildren;
          showToast.error(
            "Assign remaining children",
            `Please assign the remaining ${pluralize({ length: remainingCount, singular: "child", plural: "children", showCount: true })} from your search to a cabin before completing your booking.`,
            TOAST_OPTS
          );
          return;
        }

        if (isPetsRemaining) {
          showToast.error(
            "Assign remaining pets",
            "Please assign all pets from your search to pet-friendly cabins before completing your booking.",
            TOAST_OPTS
          );
          return;
        }
      }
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
      cabinBookings: activeCabins.map((booking) => ({
        unitId: booking.unitId,
        adults: booking.adults,
        children: booking.children,
        pets: booking.pets,
      })),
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
                cabinBookings.map((booking) => (
                  <div
                    key={booking.unitId}
                    className={cn(
                      "self-start rounded-lg border border-[var(--brand-black)] bg-white p-2",
                      booking.booked &&
                        "cursor-not-allowed border-gray-300 bg-gray-100 opacity-60",
                      !booking.booked &&
                        expandedUnitIds.has(booking.unitId) &&
                        "border-[var(--brand-orange)] bg-[var(--light-orange-100)]"
                    )}
                  >
                    <button
                      type="button"
                      disabled={booking.booked}
                      onClick={() => {
                        if (!booking.booked) {
                          toggleCabinExpanded(booking.unitId);
                        }
                      }}
                      className={cn(
                        "w-full px-2 pb-3 pt-2 text-left cursor-pointer",
                        booking.booked && "cursor-not-allowed opacity-60"
                      )}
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

                      {expandedUnitIds.has(booking.unitId) &&
                        !booking.booked && (
                          <div className="mt-3 h-0.5 w-full bg-[var(--brand-orange)]" />
                        )}
                    </button>
                    {expandedUnitIds.has(booking.unitId) && (
                      <div className={styles.guestCounters}>
                        <div className="flex items-center justify-between">
                          <span className={styles.guestLabel}>Adults</span>
                          <div className="flex items-center gap-3">
                            <CounterTipButton
                              type="button"
                              onClick={() =>
                                handleCounterDecrement(booking.unitId, "adults")
                              }
                              disabledReason={adultMinusBlockedReason(booking)}
                              className={styles.counterButton}
                            >
                              <Minus
                                className="h-8 w-7"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </CounterTipButton>
                            <span className={styles.guestValue}>
                              {booking.adults}
                            </span>
                            <CounterTipButton
                              type="button"
                              onClick={() =>
                                handleCounterChange(booking.unitId, "adults")
                              }
                              disabledReason={adultPlusBlockedReason(
                                booking,
                                guestCounterReasonCtx
                              )}
                              className={styles.counterButton}
                            >
                              <Plus
                                className="h-6 w-6"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </CounterTipButton>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={styles.guestLabel}>Children</span>
                          <div className="flex items-center gap-3">
                            <CounterTipButton
                              type="button"
                              onClick={() =>
                                handleCounterDecrement(
                                  booking.unitId,
                                  "children"
                                )
                              }
                              disabledReason={childMinusBlockedReason(booking)}
                              className={styles.counterButton}
                            >
                              <Minus
                                className="h-8 w-7"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </CounterTipButton>
                            <span className={styles.guestValue}>
                              {booking.children}
                            </span>
                            <CounterTipButton
                              type="button"
                              onClick={() =>
                                handleCounterChange(booking.unitId, "children")
                              }
                              disabledReason={childPlusBlockedReason(
                                booking,
                                guestCounterReasonCtx
                              )}
                              className={styles.counterButton}
                            >
                              <Plus
                                className="h-6 w-6"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </CounterTipButton>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={styles.guestLabel}>Pets</span>
                          <div className="flex items-center gap-3">
                            <CounterTipButton
                              type="button"
                              onClick={() =>
                                handleCounterDecrement(booking.unitId, "pets")
                              }
                              disabledReason={petMinusBlockedReason(booking)}
                              className={styles.counterButton}
                            >
                              <Minus
                                className="h-8 w-7"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </CounterTipButton>
                            <span className={styles.guestValue}>
                              {booking.pets}
                            </span>
                            <CounterTipButton
                              type="button"
                              onClick={() =>
                                handleCounterChange(booking.unitId, "pets")
                              }
                              disabledReason={petPlusBlockedReason(
                                booking,
                                totalsAcrossCabins,
                                guestCounterReasonCtx
                              )}
                              className={styles.counterButton}
                            >
                              <Plus
                                className="h-6 w-6"
                                strokeWidth={2}
                                aria-hidden
                              />
                            </CounterTipButton>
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
