"use client";

import { isAxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { ShoppingCart } from "@/components/icons/ShoppingCart";
import { BookingSummaryHeading } from "./booking-summary";
import { BookingSummaryMobileSheet } from "./BookingSummaryMobileSheet";
import { BookingSummaryContent } from "./BookingSummaryContent";

import { useMobile } from "@/hooks/useMobile";
import { Link, useRouter } from "@/i18n/navigation";
import { fetchActivitiesAddonsList } from "@/lib/api/activitiesAddons";
import showToast from "@/lib/toast";
import { cn } from "@/lib/utils";
import {
  addToCartThunk,
  deleteCartItemThunk,
  updateAddonInCartThunk,
  selectCartCheckIn,
  selectCartCheckOut,
  selectCartId,
  selectCartItems,
  selectCartLoading,
  selectCartSummaryTotalAmount,
  selectCartTotalCapacity,
  selectCartCount,
  selectCartSummaryTaxAmount,
  selectCartSummary,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { BookingData } from "@/types/bookNowPopup";
import type { CartItem } from "@/types/cart";
import type {
  BookingSummaryContentProps,
  BookingSummaryDeleteTarget,
  BookingSummaryListing,
  BookingSummaryProps,
} from "@/types/booking-summary";
import { productPricingForCartFromSummary } from "@/lib/utils/booking-summary";
import styles from "./styles/BookingSummary.module.scss";
import { getCartSubTotal } from "@/lib/utils/cart";

export default function BookingSummary({
  checkIn: checkInProp,
  checkOut: checkOutProp,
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
  bypassRemainingGuestsCheck = false,
  proceedDisabled = false,
}: BookingSummaryProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isMobileDevice = useMobile();
  const cartItems = useAppSelector(selectCartItems);
  const cartId = useAppSelector(selectCartId);
  const summary = useAppSelector(selectCartSummary);
  const summarySubTotal = getCartSubTotal(summary);
  const summaryTax = useAppSelector(selectCartSummaryTaxAmount) || 0;
  const summaryTotal = useAppSelector(selectCartSummaryTotalAmount) || 0;
  const loading = useAppSelector(selectCartLoading);

  const cartCheckIn = useAppSelector(selectCartCheckIn);
  const cartCheckOut = useAppSelector(selectCartCheckOut);
  const cartGuestCount = useAppSelector(selectCartTotalCapacity);

  const checkIn = checkInProp ?? cartCheckIn;
  const checkOut = checkOutProp ?? cartCheckOut;
  const guestCount = guestCountProp ?? cartGuestCount;

  const [skipRemainingGuests, setSkipRemainingGuests] =
    useState<boolean>(false);
  const [skipRemainingGuestsError, setSkipRemainingGuestsError] =
    useState<boolean>(false);
  const [deleteTarget, setDeleteTarget] =
    useState<BookingSummaryDeleteTarget | null>(null);
  const [editingAddonItem, setEditingAddonItem] = useState<CartItem | null>(
    null
  );
  const [isAddonEditSubmitting, setIsAddonEditSubmitting] =
    useState<boolean>(false);
  const prevRemainingGuestsRef = useRef(0);
  const currentQueryString = searchParams.toString();
  const addonsHref = currentQueryString
    ? `/addons?${currentQueryString}`
    : "/addons";
  const resolvedProceedButtonLabel = proceedButtonLabel ?? "Proceed to Payment";
  const listingsHref = currentQueryString
    ? `/listings?${currentQueryString}`
    : "/listings";

  const [isProceeding, setIsProceeding] = useState<boolean>(false);

  const normalizedCartItems = cartItems as CartItem[];
  const useMobileLayout = mobileSticky ? isMobileDevice : isMobile;
  const cartCount = useAppSelector((state) => selectCartCount(state));

  const editingAddonPopupAddon = useMemo(
    () =>
      editingAddonItem
        ? {
            addonId: String(editingAddonItem.productId ?? ""),
            productId: String(editingAddonItem.productId ?? ""),
            name: editingAddonItem.name ?? editingAddonItem.productName ?? "",
            image:
              editingAddonItem.image ?? editingAddonItem.productImage ?? null,
          }
        : null,
    [editingAddonItem]
  );

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    dispatch(deleteCartItemThunk(deleteTarget.id));

    setDeleteTarget(null);
  };

  const handleConfirmEditAddon = async (payload: {
    addonId: number;
    quantity: number;
    date: string;
    guestsCount?: number;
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
            cartId,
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

  const rebookProductFromSummary = async (
    listingMeta: BookingSummaryListing | undefined,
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
    );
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
      const response = await fetchActivitiesAddonsList({
        activityDate: checkIn || undefined,
        subCategoryCodes: ["ADD_ON"],
      });
      const checkoutHref = currentQueryString
        ? `/checkout-page?${currentQueryString}`
        : "/checkout-page";

      return router.push(
        Array.isArray(response.data) && response.data.length > 0
          ? addonsHref
          : checkoutHref
      );
    } catch {
      setIsProceeding(false);
    }
  };

  const totalCapacity = normalizedCartItems.reduce((sum, item) => {
    const capacity = (item.guestsCount as number) || 0;
    return sum + capacity;
  }, 0);
  const remainingGuests = Math.max(0, guestCount - totalCapacity);

  useEffect(() => {
    const prevRemainingGuests = prevRemainingGuestsRef.current;
    if (remainingGuests > prevRemainingGuests && skipRemainingGuests) {
      setSkipRemainingGuests(false);
    }
    prevRemainingGuestsRef.current = remainingGuests;
  }, [remainingGuests, skipRemainingGuests]);

  const contentProps: BookingSummaryContentProps = {
    loading,
    cartItems: normalizedCartItems,
    remainingGuests,
    skipRemainingGuests,
    onSkipRemainingGuestsChange: (checked: boolean) => {
      setSkipRemainingGuests(checked);
      if (checked) setSkipRemainingGuestsError(false);
    },
    skipRemainingGuestsError,
    summarySubTotal,
    summaryTax,
    summaryTotal,
    showActions,
    isProceeding,
    proceedDisabled,
    resolvedProceedButtonLabel,
    mobileProceedButtonLabel,
    onProceedToPayment: handleProceedToPayment,
    listings,
    onEditAddon: setEditingAddonItem,
    onDeleteTarget: setDeleteTarget,
    onRebookProduct: rebookProductFromSummary,
    deleteTarget,
    onCloseDeleteModal: () => setDeleteTarget(null),
    onConfirmDelete: handleConfirmDelete,
    checkIn,
    checkOut,
    editingAddonItem,
    onEditingAddonOpenChange: (open: boolean) => {
      if (!open) setEditingAddonItem(null);
    },
    editingAddonPopupAddon,
    isAddonEditSubmitting,
    onConfirmEditAddon: handleConfirmEditAddon,
  };

  if (mobileSticky && (!isMobileDevice || normalizedCartItems.length === 0)) {
    return null;
  }

  if (useMobileLayout) {
    return (
      <BookingSummaryMobileSheet
        showActions={showActions}
        summaryTotal={summaryTotal}
        onProceedToPayment={handleProceedToPayment}
        heading={<BookingSummaryHeading cartCount={cartCount} />}
        showMobileProceedButton={showMobileProceedButton}
        isProceeding={isProceeding}
        proceedDisabled={proceedDisabled}
        mobileProceedButtonLabel={mobileProceedButtonLabel}
      >
        <BookingSummaryContent {...contentProps} />
      </BookingSummaryMobileSheet>
    );
  }

  return (
    <div className="booking-summary-card">
      <div className="flex justify-center gap-4 items-center">
        <div className="p-1.5 bg-(--light-orange-100) rounded-md text-brand-orange">
          <ShoppingCart className="booking-summary-card__heading-icon" />
        </div>

        <BookingSummaryHeading cartCount={cartCount} />
      </div>
      {!showActions && (
        <div
          className={cn(!showActions ? "flex items-center justify-around" : "")}
        >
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
        </div>
      )}

      <BookingSummaryContent {...contentProps} />
    </div>
  );
}
