"use client";

import { isAxiosError } from "axios";
import { useMobile } from "@/hooks/useMobile";
import { Link, useRouter } from "@/i18n/navigation";
import { fetchActivitiesAddonsList } from "@/lib/api/activitiesAddons";
import { Policy, ProductPricing, Unit } from "@/lib/api/catalogs";
import showToast from "@/lib/toast";
import { cn } from "@/lib/utils";
import AddonAddToCartPopup from "@/components/addons/AddonAddToCartPopup";
import {
  addToCartThunk,
  deleteAddonFromCartThunk,
  deleteCartItemThunk,
  updateAddonInCartThunk,
  selectCartCheckIn,
  selectCartCheckOut,
  selectCartId,
  selectCartItems,
  selectCartLoading,
  selectCartNights,
  selectCartSummarySubTotalAmount,
  selectCartSummaryTotalAmount,
  selectCartTotalCapacity,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { BookingData } from "@/types/bookNowPopup";
import type { CartItem } from "@/types/cart";
import { format, parseISO } from "date-fns";
import { AlertCircle, DollarSign, Pencil, Trash2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import BookNowPopup from "./BookNowPopup";
import CTAButtonV2 from "./CTAButtonV2";
import ConfirmationModal from "./ConfirmationModal";
import PriceBreakdownPopover from "./PriceBreakdownPopover";
import Checkbox from "./form-fields/Checkbox";
import styles from "./styles/BookingSummary.module.scss";

/** US grouping only; do not pad or round API amounts. */
function formatUsdFromApi(value: number): string {
  return value.toLocaleString("en-US", {
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  });
}

function resolveCartProductId(item: CartItem): string {
  const direct = item.productId;
  if (direct != null && String(direct).trim() !== "") {
    return String(direct).trim();
  }
  return "";
}

function parseCartLineTotal(cartItem: CartItem): number | null {
  const snap = cartItem.rateSnapshot;
  const raw = snap?.totalWithTax;
  if (raw == null) return null;
  const parsed = typeof raw === "string" ? parseFloat(raw) : Number(raw);
  return parsed;
}

function groupCartItemsByProduct(
  cartItems: CartItem[]
): Record<string, CartItem[]> {
  return cartItems.reduce<Record<string, CartItem[]>>((acc, cartItem) => {
    const productKey = resolveCartProductId(cartItem);
    if (!productKey) return acc;
    if (!acc[productKey]) acc[productKey] = [];
    acc[productKey].push(cartItem);
    return acc;
  }, {});
}

function displayUnitCodeFromCartItem(unitItem: CartItem): string {
  const unitId = String(unitItem.unitId ?? "").trim();
  const rawUnitCode = unitItem.unitCode || unitItem.unit?.unitCode || unitId;
  const normalized = rawUnitCode.toString().trim().toUpperCase();
  const compact = normalized.replace(/^DSTAY_CABINS_/i, "");
  return compact.split("_").pop()?.trim() || compact || unitId;
}

function productPricingForCartFromSummary(
  listing:
    | {
        id: number;
        title: string;
        capacity: number;
        units?: Unit[];
      }
    | undefined,
  firstItem: CartItem
): ProductPricing | null {
  if (!listing) return null;
  if (!Number.isFinite(listing.id)) return null;
  const title = listing.title?.trim();
  if (!title) return null;
  if (!Number.isFinite(listing.capacity) || listing.capacity <= 0) return null;
  const capacity = listing.capacity;
  const images: string[] = [];
  const img = firstItem.productImage;
  if (typeof img === "string" && img.trim() !== "") {
    images.push(img);
  }
  const units = listing.units ?? [];
  const lineTotal = parseCartLineTotal(firstItem);
  if (lineTotal == null) return null;
  return {
    id: listing.id,
    title,
    images,
    rating: 0,
    reviews: 0,
    capacity,
    description: "",
    features: "",
    price: lineTotal,
    originalPrice: lineTotal,
    discount: 0,
    availability: units.length || 1,
    tags: [],
    allInclusive: false,
    units,
  };
}

function guestDisplayParts(adults: number, children: number, pets: number) {
  const humanParts = [`${adults}A`, ...(children > 0 ? [`${children}C`] : [])];
  /** Adults + children in parens; pets after · (guest count API excludes pets). */
  const inlineBreakdown = `${humanParts.join(", ")}${pets > 0 ? ` · ${pets}P` : ""}`;
  const tooltipGuestParts = [
    `${adults} Adult${adults === 1 ? "" : "s"}`,
    ...(children > 0
      ? [`${children} Child${children === 1 ? "" : "ren"}`]
      : []),
    ...(pets > 0 ? [`${pets} Pet${pets === 1 ? "" : "s"}`] : []),
  ];
  return { inlineBreakdown, tooltipGuestParts };
}

type BookingSummaryProps = {
  checkIn?: string | null;
  checkOut?: string | null;
  nights?: number; // Optional - will be calculated from cart if not provided
  guestCount?: number; // Optional - will be calculated from cart if not provided
  /** Custom proceed handler. Use with `proceedOnSamePage` when not navigating away. */
  onProceedToPayment?: () => void | Promise<void>;
  /** When true, clears "Processing..." after `onProceedToPayment` (e.g. checkout tab switch). */
  proceedOnSamePage?: boolean;
  listings?: Array<{
    id: number;
    title: string;
    capacity: number;
    units?: Unit[];
    policy?: Policy;
  }>;
  showActions?: boolean;
  isMobile?: boolean;
  /** Renders sticky mobile bar only on mobile when the cart has items; otherwise returns null. */
  mobileSticky?: boolean;
  /** Mobile sticky bar: show Proceed to Payment / Pay Now CTA. */
  showMobileProceedButton?: boolean;
  /** Label for the mobile sticky CTA (defaults to "Proceed to Payment"). */
  mobileProceedButtonLabel?: string;
  /** Overrides default "Proceed to Payment" when `showActions` is true. */
  proceedButtonLabel?: string;
  /** Navigation target for proceed CTA (defaults to addons with current query). */
  proceedHref?: string;
  /** When true, proceed without requiring the remaining-guests checkbox (e.g. addons → checkout). */
  bypassRemainingGuestsCheck?: boolean;
  /** Disables proceed CTAs (e.g. checkout guest info still in edit mode). */
  proceedDisabled?: boolean;
};

export default function BookingSummary({
  checkIn: checkInProp,
  checkOut: checkOutProp,
  nights: nightsProp,
  guestCount: guestCountProp,
  onProceedToPayment,
  proceedOnSamePage = false,
  listings = [],
  showActions = true,
  isMobile = false,
  mobileSticky = false,
  showMobileProceedButton = true,
  mobileProceedButtonLabel = "Proceed to Payment",
  proceedButtonLabel,
  proceedHref: proceedHrefProp,
  bypassRemainingGuestsCheck = false,
  proceedDisabled = false,
}: BookingSummaryProps) {
  const t = useTranslations("Listings");
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isMobileDevice = useMobile();
  const cartItems = useAppSelector(selectCartItems);
  const cartId = useAppSelector(selectCartId);
  const summarySubTotal = useAppSelector(selectCartSummarySubTotalAmount);
  const summaryTotal = useAppSelector(selectCartSummaryTotalAmount);
  const loading = useAppSelector(selectCartLoading);

  // Get dates and counts from Redux if not provided as props
  const cartCheckIn = useAppSelector(selectCartCheckIn);
  const cartCheckOut = useAppSelector(selectCartCheckOut);
  const cartNights = useAppSelector(selectCartNights);
  const cartGuestCount = useAppSelector(selectCartTotalCapacity);

  // Use props if provided, otherwise fall back to Redux values
  const checkIn = checkInProp ?? cartCheckIn;
  const checkOut = checkOutProp ?? cartCheckOut;
  const nights = nightsProp ?? cartNights;
  const guestCount = guestCountProp ?? cartGuestCount;

  const [skipRemainingGuests, setSkipRemainingGuests] =
    useState<boolean>(false);
  const [skipRemainingGuestsError, setSkipRemainingGuestsError] =
    useState<boolean>(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    id: string;
    label: string;
    isAddon?: boolean;
  } | null>(null);
  const [editingAddonItem, setEditingAddonItem] = useState<CartItem | null>(
    null
  );
  const [isAddonEditSubmitting, setIsAddonEditSubmitting] =
    useState<boolean>(false);
  const prevRemainingGuestsRef = useRef(0);
  const currentQueryString = searchParams.toString();
  const proceedHref =
    proceedHrefProp ??
    (currentQueryString ? `/addons?${currentQueryString}` : "/addons");
  const resolvedProceedButtonLabel = proceedButtonLabel ?? "Proceed to Payment";
  const listingsHref = currentQueryString
    ? `/listings?${currentQueryString}`
    : "/listings";

  // Mobile expanded state
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const [isProceeding, setIsProceeding] = useState<boolean>(false);

  const normalizedCartItems = cartItems as CartItem[];
  const useMobileLayout = mobileSticky ? isMobileDevice : isMobile;

  const editingAddonPopupAddon = useMemo(
    () =>
      editingAddonItem
        ? {
            addonId: String(editingAddonItem.productId ?? ""),
            productId: String(editingAddonItem.productId ?? ""),
            name: editingAddonItem.productName || "",
            image: editingAddonItem.productImage || null,
          }
        : null,
    [editingAddonItem]
  );

  const handleRemoveFromCart = (cartItemId: string) => {
    dispatch(deleteCartItemThunk(cartItemId));
  };
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.isAddon && cartId) {
      dispatch(
        deleteAddonFromCartThunk({
          cartItemId: deleteTarget.id,
          cartId,
        })
      );
    } else {
      dispatch(deleteCartItemThunk(deleteTarget.id));
    }

    setDeleteTarget(null);
  };
  const handleConfirmEditAddon = async (payload: {
    productId: string;
    quantity: number;
    date: string;
  }) => {
    if (!cartId || !editingAddonItem) {
      showToast.error("Error", "Unable to update addon.");
      return;
    }

    setIsAddonEditSubmitting(true);

    try {
      const cartItemId = String(editingAddonItem.cartItemId ?? "").trim();
      const result = await dispatch(
        updateAddonInCartThunk({
          cartItemId,
          cartId,
          payload: {
            quantity: payload.quantity,
            date: payload.date,
          },
        })
      );

      if (updateAddonInCartThunk.fulfilled.match(result)) {
        showToast.success("Success", "Addon updated.");
        setEditingAddonItem(null);
      } else {
        showToast.error(
          "Error",
          (result.payload as string) || "Failed to update addon."
        );
      }
    } catch (error) {
      showToast.error(
        "Error",
        isAxiosError(error)
          ? error.response?.data?.message || "Failed to update addon."
          : "Failed to update addon."
      );
    } finally {
      setIsAddonEditSubmitting(false);
    }
  };
  /** Same cart path as listings: replace this product's lines, then add with `cabinBookings`. */
  const rebookProductFromSummary = async (
    listingMeta:
      | {
          id: number;
          title: string;
          capacity: number;
          units?: Unit[];
        }
      | undefined,
    firstItem: CartItem,
    productLines: CartItem[],
    bookingData: BookingData
  ) => {
    if (!checkIn || !checkOut) return;
    const listingPricing = productPricingForCartFromSummary(
      listingMeta,
      firstItem
    );
    if (!listingPricing) {
      showToast.error(
        "Unable to update booking",
        "Live listing data is unavailable for this cart item."
      );
      return;
    }
    for (const line of productLines) {
      const cid = String(line.cartItemId ?? "").trim();
      if (!cid) continue;
      try {
        await dispatch(deleteCartItemThunk(cid)).unwrap();
      } catch {
        /* best-effort: continue replacing remaining lines */
      }
    }
    await dispatch(
      addToCartThunk({
        listing: listingPricing,
        bookingData,
        checkIn,
        checkOut,
      })
    ).unwrap();
  };

  const handleProceedToPayment = async () => {
    if (isProceeding) return;

    const totalForRemain = normalizedCartItems.reduce(
      (sum, item) => sum + ((item.guestsCount as number) || 0),
      0
    );
    const remain = Math.max(0, guestCount - totalForRemain);
    if (!bypassRemainingGuestsCheck && remain > 0 && !skipRemainingGuests) {
      setSkipRemainingGuestsError(true);
      return;
    }
    setSkipRemainingGuestsError(false);

    setIsProceeding(true);

    try {
      if (onProceedToPayment) {
        await Promise.resolve(onProceedToPayment());
        if (proceedOnSamePage) {
          setIsProceeding(false);
        }
        return;
      }
      if (!proceedHrefProp) {
        const response = await fetchActivitiesAddonsList({
          activityDate: checkIn || undefined,
          subCategoryCodes: ["ADD_ON"],
        });
        const checkoutHref = currentQueryString
          ? `/checkout-page?${currentQueryString}`
          : "/checkout-page";
        router.push(
          Array.isArray(response.data) && response.data.length > 0
            ? proceedHref
            : checkoutHref
        );
        return;
      }
      router.push(proceedHref);
      // Keep "Processing..." until checkout-page mounts and this unmounts
    } catch {
      setIsProceeding(false);
    }
  };

  // Format dates for display
  const formattedCheckIn = checkIn
    ? format(parseISO(checkIn), "EEE, MMM d")
    : "";
  const formattedCheckOut = checkOut
    ? format(parseISO(checkOut), "EEE, MMM d")
    : "";
  // Calculate totals from cart items
  const totalCapacity = normalizedCartItems.reduce((sum, item) => {
    const capacity = (item.guestsCount as number) || 0;
    return sum + capacity;
  }, 0);
  // Guests shown in summary should reflect current cart occupancy.
  const displayGuestCount = totalCapacity;
  const remainingGuests = Math.max(0, guestCount - totalCapacity);

  // Reset skipRemainingGuests when remainingGuests increases (guestCount increased beyond totalCapacity)
  useEffect(() => {
    const prevRemainingGuests = prevRemainingGuestsRef.current;
    // If remainingGuests increased (meaning guestCount increased beyond totalCapacity), reset the checkbox
    if (remainingGuests > prevRemainingGuests && skipRemainingGuests) {
      setSkipRemainingGuests(false);
    }
    prevRemainingGuestsRef.current = remainingGuests;
  }, [remainingGuests, skipRemainingGuests]);

  const renderGroupedCartItems = () => {
    const groupedEntries = Object.entries(
      groupCartItemsByProduct(normalizedCartItems)
    ) as Array<[string, CartItem[]]>;

    return groupedEntries.map(([productKey, productItems]) => {
      const firstItem = productItems[0];

      if (!firstItem.unitId) {
        return (
          <div key={productKey} className={styles.addonCartCard}>
            <div className={styles.addonCartItem}>
              <div className={styles.cartItemImage}>
                {firstItem.productImage ? (
                  <Image
                    src={firstItem.productImage}
                    alt={(firstItem.productName as string) || ""}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : null}
              </div>
              <div className={styles.addonCartItemDetails}>
                <div className={styles.addonCartItemTitleRow}>
                  <h4 className={styles.addonCartItemTitle}>
                    {firstItem.productName}
                  </h4>
                  <span className={styles.addonCartItemQty}>
                    QTY: {Number(firstItem.quantity)}
                  </span>
                </div>
                <span className={styles.addonCartItemPrice}>
                  <DollarSign size={14} strokeWidth={2} aria-hidden />
                  {formatUsdFromApi(Number(firstItem.rateSnapshot?.totalPrice))}
                </span>
              </div>
            </div>
            {showActions ? (
              <div className={styles.addonCartItemActionsRow}>
                <button
                  type="button"
                  className={styles.addonCartItemActionBtn}
                  aria-label={t("edit")}
                  onClick={() => setEditingAddonItem(firstItem)}
                >
                  <Pencil size={16} strokeWidth={2} aria-hidden />
                </button>
                <button
                  type="button"
                  className={styles.addonCartItemActionBtn}
                  aria-label={t("delete")}
                  onClick={() =>
                    setDeleteTarget({
                      id: String(firstItem.cartItemId ?? ""),
                      label: firstItem.productName || "",
                      isAddon: true,
                    })
                  }
                >
                  <Trash2 size={16} strokeWidth={2} aria-hidden />
                </button>
              </div>
            ) : null}
          </div>
        );
      }

      const productName = (firstItem.productName as string) || "";
      const productImage = (firstItem.productImage as string) || "";
      const productTotal = productItems.reduce(
        (sum: number, cartItem: CartItem) =>
          sum + (parseCartLineTotal(cartItem) ?? 0),
        0
      );
      const productIdStr = resolveCartProductId(firstItem);
      const listingForProduct = listings.find(
        (l) => String(l.id) === productIdStr
      );
      const popupUnits = listingForProduct?.units ?? [];
      const editMaxGuests = listingForProduct?.capacity;
      const canEditProduct =
        showActions &&
        Boolean(productIdStr) &&
        Boolean(listingForProduct) &&
        Boolean(editMaxGuests && editMaxGuests > 0) &&
        popupUnits.length > 0;

      return (
        <React.Fragment key={productKey}>
          <div className="border border-gray-200 rounded-lg px-3 py-4">
            <div className={styles.cartItem}>
              <div className={styles.cartItemImage}>
                {productImage ? (
                  <Image
                    src={productImage}
                    alt={productName}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : null}
              </div>
              <div className={styles.cartItemContent}>
                <div
                  className={cn(
                    styles.cartItemHeader,
                    "flex w-full flex-col items-start gap-1"
                  )}
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <h4 className={styles.cartItemTitle}>{productName}</h4>
                    {canEditProduct && (
                      <BookNowPopup
                        title={productName}
                        maxGuests={editMaxGuests as number}
                        units={popupUnits}
                        locationName={productName}
                        productId={productIdStr}
                        petsAllowed={
                          listingForProduct?.policy?.petsAllowed ?? true
                        }
                        onBook={(bookingData) =>
                          rebookProductFromSummary(
                            listingForProduct,
                            firstItem,
                            productItems,
                            bookingData
                          )
                        }
                      >
                        <button
                          className={styles.cartItemActionButton}
                          aria-label={t("edit")}
                          type="button"
                        >
                          <Pencil size={14} strokeWidth={2} aria-hidden />
                        </button>
                      </BookNowPopup>
                    )}
                  </div>
                  <PriceBreakdownPopover
                    productName={productName}
                    item={firstItem}
                    nights={nights}
                  >
                    <span className={styles.cartItemPrice}>
                      ${formatUsdFromApi(productTotal)}
                    </span>
                  </PriceBreakdownPopover>
                </div>
              </div>
            </div>
            <div className="mt-3 space-y-3">
              {productItems.map((unitItem: CartItem) => {
                const cartItemId = String(unitItem.cartItemId ?? "");
                const unitCode = displayUnitCodeFromCartItem(unitItem);
                const attribute = unitItem.attribute;
                const adults = attribute?.adult ?? attribute?.adults ?? 0;
                const children = attribute?.child ?? attribute?.children ?? 0;
                const pets = attribute?.pet ?? attribute?.pets ?? 0;
                const guestsCount = Number(unitItem.guestsCount ?? 0);
                const { inlineBreakdown, tooltipGuestParts } =
                  guestDisplayParts(adults, children, pets);
                return (
                  <div
                    key={cartItemId || `${productKey}-${unitCode}`}
                    className="flex w-full min-w-0 items-center gap-2"
                  >
                    <div className="min-w-0 shrink overflow-hidden pr-1">
                      <span className="text-base font-medium text-brand-black truncate block">
                        Cabin {unitCode}
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                      <div className="relative group flex min-w-0 items-center justify-end gap-2">
                        <Image
                          src="/icons/groups-cart.svg"
                          alt={t("capacity")}
                          width={20}
                          height={20}
                          className={cn(
                            styles.cartItemCapacityIcon,
                            "shrink-0"
                          )}
                          unoptimized
                        />
                        <span className="text-sm text-brand-black cursor-default truncate text-right">
                          {guestsCount} ({inlineBreakdown})
                        </span>
                        <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 hidden w-max min-w-55 max-w-full px-8 -translate-x-1/2 rounded-2xl border border-[#E2E2E2] bg-white px-4 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.12)] group-hover:block">
                          <p className="text-sm font-medium text-[#1f1f1f]">
                            {tooltipGuestParts.join(", ")}
                          </p>
                        </div>
                      </div>
                      <div className={cn(styles.cartItemActions, "shrink-0")}>
                        <button
                          className={styles.cartItemActionButton}
                          aria-label={t("delete")}
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              id: cartItemId,
                              label: `${productName} (Cabin ${unitCode})`,
                            })
                          }
                        >
                          <Trash2 size={14} strokeWidth={2} aria-hidden />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </React.Fragment>
      );
    });
  };

  // Shared content renderer for both mobile expanded and desktop views
  const renderBookingSummaryContent = (isMobileView = false) => (
    <>
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <p>Loading...</p>
        </div>
      ) : normalizedCartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center">
          <Image
            src="/images/svg/empty-cart.svg"
            alt="No Content"
            width={55}
            height={49}
            style={{ width: "70px", height: "70px" }}
          />
          <p className="booking-summary-card__no-content-text">
            {t("noAccommodationsAdded")}
          </p>
        </div>
      ) : (
        <div className="sm:px-4 pb-4 px-10">
          {/* Dates and Guests */}
          <div
            className={cn(
              styles.bookingSummaryGuestsSection,
              "mb-4 flex items-center justify-between"
            )}
          >
            <div className="flex flex-col flex-1">
              <p
                className={cn(
                  styles.bookingSummaryGuestsSectionItem,
                  "flex items-center justify-between px-3 py-1"
                )}
              >
                <span>
                  <span>{formattedCheckIn}</span>
                  {" - "}
                  <span>{formattedCheckOut}</span>
                </span>
                <span>
                  {nights} {nights === 1 ? "Night" : "Nights"}
                </span>
              </p>
              <div
                className={cn(
                  styles.bookingSummaryGuestsSectionGuestCount,
                  "px-2 py-1 text-center"
                )}
              >
                <p>
                  {displayGuestCount === 1
                    ? t("forGuest", { count: displayGuestCount })
                    : t("forGuests", { count: displayGuestCount })}
                </p>
              </div>
            </div>
          </div>

          {/* Cart Items */}
          <div className="space-y-4 mb-4">{renderGroupedCartItems()}</div>

          {/* Warning Message */}
          {remainingGuests > 0 && !skipRemainingGuests && (
            <div className="mb-4 p-3 additional-accommodation-required-container flex items-start gap-2">
              <AlertCircle
                className="flex-shrink-0 mt-0.5 text-red-500"
                size={20}
                strokeWidth={1.5}
                aria-hidden
              />
              <p className="text-sm text-gray-800 additional-accommodation-required-text">
                Additional Accommodation required for&nbsp;
                <span>{remainingGuests} Remaining guests.</span>
              </p>
            </div>
          )}

          {/* Checkbox for remaining guests */}
          {remainingGuests > 0 && (
            <div className="mb-4 flex flex-col gap-1">
              <Checkbox
                checked={skipRemainingGuests}
                onChange={(checked) => {
                  setSkipRemainingGuests(checked);
                  if (checked) setSkipRemainingGuestsError(false);
                }}
                label={t("skipRemainingGuests", { count: remainingGuests })}
                className="flex items-start gap-2"
                labelClassName="text-sm text-gray-700 cursor-pointer"
                id="skip-remaining"
              />
              {skipRemainingGuestsError ? (
                <p className="text-sm text-red-600" role="alert">
                  {t("remainingGuestsCheckboxError", {
                    count: remainingGuests,
                  })}
                </p>
              ) : null}
            </div>
          )}

          {/* Reward Points - only on checkout (showActions=false) */}
          {/* {!showActions && summaryTotal > 0 && (
            <div className={styles.rewardPointsSection}>
              <p className={styles.rewardPointsText}>
                You will earn{" "}
                <span className={styles.rewardPointsCrown}>👑</span>{" "}
                <span className={styles.rewardPointsValue}>
                  {(summaryTotal * 0.1).toLocaleString("en-US", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}{" "}
                  Reward points
                </span>{" "}
                on this booking.
              </p>
            </div>
          )} */}

          {/* Financial Summary */}
          <div
            className={cn(
              "mb-4 border-t border-gray-200 pt-4",
              isMobileView ? "space-y-3" : "space-y-2"
            )}
          >
            <div className="flex justify-between items-center">
              <span
                className={
                  isMobileView
                    ? styles.drawerSubtotalLabel
                    : "text-sm text-gray-600"
                }
              >
                {t("subtotal")}
              </span>
              <span
                className={
                  isMobileView
                    ? styles.drawerSubtotalValue
                    : "text-sm font-semibold text-gray-900"
                }
              >
                ${formatUsdFromApi(summarySubTotal)}
              </span>
            </div>
            <div
              className={cn(
                "border-t border-gray-200",
                isMobileView ? "my-3" : "my-2"
              )}
            />
            <div
              className={cn(
                "flex items-center justify-between",
                !showActions && "mt-3 border-t border-gray-200 pt-3"
              )}
            >
              <span
                className={
                  isMobileView
                    ? styles.drawerTotalLabel
                    : "text-base font-semibold text-gray-900"
                }
              >
                {t("totalAmount")}
              </span>
              <span
                className={
                  isMobileView
                    ? styles.drawerTotalValue
                    : "text-base font-semibold text-gray-900"
                }
              >
                ${formatUsdFromApi(summaryTotal)}
              </span>
            </div>
          </div>

          {/* Proceed to Payment / Pay Now — listings drawer + checkout mobile drawer */}
          {(showActions || (isMobileView && showMobileProceedButton)) && (
            <div className="flex justify-center mb-5">
              {isMobileView ? (
                <CTAButtonV2
                  text={
                    isProceeding
                      ? "Processing..."
                      : showActions
                        ? resolvedProceedButtonLabel
                        : mobileProceedButtonLabel
                  }
                  className={cn(
                    "w-full",
                    isProceeding
                      ? "opacity-70 cursor-not-allowed"
                      : "opacity-100 cursor-pointer"
                  )}
                  textClassName="text-center text-sm"
                  iconSrc="/icons/arrow_forward.svg"
                  iconClassName="!size-4"
                  disabled={isProceeding || proceedDisabled}
                  showAnimation={true}
                  onClick={() => void handleProceedToPayment()}
                />
              ) : (
                <CTAButtonV2
                  text={
                    isProceeding
                      ? "Processing..."
                      : showActions
                        ? resolvedProceedButtonLabel
                        : mobileProceedButtonLabel
                  }
                  className={cn(
                    "w-full",
                    styles.desktopProceedButton,
                    isProceeding
                      ? "opacity-70 cursor-not-allowed"
                      : "opacity-100 cursor-pointer"
                  )}
                  textClassName="text-center text-sm"
                  iconSrc="/icons/arrow_forward.svg"
                  iconWrapperClassName={styles.desktopProceedIconWrapper}
                  iconClassName="!size-3.5"
                  showAnimation={true}
                  disabled={isProceeding || proceedDisabled}
                  onClick={() => void handleProceedToPayment()}
                />
              )}
            </div>
          )}

          {/* Share Cart */}
          {showActions && (
            <div className={styles.shareCartAction}>
              <span className={styles.shareCartText}>{t("shareCart")}</span>
              <div className={styles.shareIconContainer}>
                <Image
                  src="/images/svg/share.svg"
                  alt="Share Cart"
                  width={18}
                  height={18}
                  className={styles.shareCartIcon}
                />
              </div>
            </div>
          )}
        </div>
      )}
      <ConfirmationModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Remove Accommodation"
        message={`Are you sure you want to remove ${deleteTarget?.label || ""} from your booking? This action cannot be undone.`}
        confirmLabel="Remove"
        cancelLabel="Cancel"
        icon={<Trash2 size={16} className="text-red-600" />}
      />
      <AddonAddToCartPopup
        open={editingAddonItem != null}
        onOpenChange={(open) => {
          if (!open) setEditingAddonItem(null);
        }}
        addon={editingAddonPopupAddon}
        defaultDate={editingAddonItem?.rateSnapshot?.selectedDate}
        initialQuantity={Number(editingAddonItem?.quantity)}
        isSubmitting={isAddonEditSubmitting}
        onAddToCart={handleConfirmEditAddon}
      />
    </>
  );

  if (mobileSticky && (!isMobileDevice || normalizedCartItems.length === 0)) {
    return null;
  }

  // Mobile view: sticky bottom bar with expandable drawer
  if (useMobileLayout) {
    return (
      <div className={styles.mobileWrapper}>
        {/* Backdrop overlay when expanded */}
        {isMobileExpanded && (
          <div
            className={styles.mobileBackdrop}
            onClick={() => setIsMobileExpanded(false)}
          />
        )}

        {isMobileExpanded ? (
          /* ── Expanded: full booking-summary-card styled drawer ── */
          <div className={styles.mobileDrawer}>
            <div className={styles.mobileDrawerHeader}>
              <div className={styles.mobileDrawerHeaderSpacer} aria-hidden />
              <p
                className={cn(
                  "booking-summary-card__title",
                  styles.mobileDrawerTitle
                )}
              >
                {t("bookingSummary")}
              </p>
              <div className={styles.mobileDrawerHeaderRight}>
                {!showActions && (
                  <Link
                    href={listingsHref}
                    className={styles.mobileDrawerEditLink}
                  >
                    <span
                      className={cn(
                        "material-symbols-outlined",
                        styles.mobileDrawerEditLinkIcon
                      )}
                    >
                      edit
                    </span>
                    Edit
                  </Link>
                )}
                <button
                  type="button"
                  className={styles.mobileDrawerClose}
                  onClick={() => setIsMobileExpanded(false)}
                  aria-label="Close"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1F1F1]">
                    <X
                      className="h-4 w-4 text-[#494745]"
                      strokeWidth={1.2}
                      aria-hidden
                    />
                  </span>
                </button>
              </div>
            </div>

            <div className={styles.mobileDrawerContent}>
              {renderBookingSummaryContent(true)}
            </div>
          </div>
        ) : (
          /* ── Collapsed: two-part sticky bottom bar ── */
          <>
            {/* Part 1: "Booking Summary" header with up arrow */}
            <div
              className={styles.mobileBottomBarHeader}
              onClick={() => setIsMobileExpanded(true)}
            >
              <span className={styles.mobileBottomBarTitle}>
                {t("bookingSummary")}
              </span>
              {/* Circled up-arrow icon */}
              <svg
                width="19"
                height="19"
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={styles.mobileBottomBarArrow}
              >
                <circle
                  cx="9.5"
                  cy="9.5"
                  r="8.75"
                  stroke="#494745"
                  strokeWidth="1.5"
                />
                <path
                  d="M9.5 6.3558L5.3557 10.5L6.425 11.5443L9.5 8.4692L12.575 11.5443L13.6443 10.5L9.5 6.3558Z"
                  fill="#494745"
                />
              </svg>
            </div>

            {/* Part 2: Total Amount + Proceed to Payment */}
            <div className={styles.mobileBottomBarActions}>
              <div className={styles.mobileBottomBarTotal}>
                <span className={styles.mobileBottomBarTotalLabel}>
                  {t("totalAmount")}
                </span>
                <span className={styles.mobileBottomBarTotalPrice}>
                  ${formatUsdFromApi(summaryTotal)}
                </span>
              </div>
              {showMobileProceedButton && (
                <CTAButtonV2
                  text={
                    isProceeding
                      ? "Processing..."
                      : showActions
                        ? resolvedProceedButtonLabel
                        : mobileProceedButtonLabel
                  }
                  className={cn(
                    "w-full",
                    isProceeding
                      ? "opacity-70 cursor-not-allowed"
                      : "opacity-100 cursor-pointer"
                  )}
                  textClassName="text-center text-sm"
                  iconSrc="/icons/arrow_forward.svg"
                  iconClassName="!size-4"
                  disabled={isProceeding || proceedDisabled}
                  showAnimation={true}
                  onClick={() => void handleProceedToPayment()}
                />
              )}
            </div>
          </>
        )}
      </div>
    );
  }

  // Desktop view: standard card
  return (
    <div className="booking-summary-card py-3">
      <div className={!showActions ? "flex items-center justify-around" : ""}>
        <p className="booking-summary-card__title">{t("bookingSummary")}</p>
        {!showActions && (
          <Link
            href={listingsHref}
            className={cn(
              "booking-summary-card__title flex items-center gap-1",
              styles.editLink
            )}
          >
            <span
              className={cn("material-symbols-outlined", styles.editLinkIcon)}
            >
              edit
            </span>
            Edit
          </Link>
        )}
      </div>
      {renderBookingSummaryContent()}
    </div>
  );
}
