"use client";

import { isAxiosError } from "axios";
import { useMobile } from "@/hooks/useMobile";
import { Link, useRouter } from "@/i18n/navigation";
import { fetchActivitiesAddonsList } from "@/lib/api/activitiesAddons";
import showToast from "@/lib/toast";
import { cn, getCurrencyFormat, pluralize } from "@/lib/utils";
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
  selectCartCount,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { BookingData } from "@/types/bookNowPopup";
import type { CartItem } from "@/types/cart";
import { format, parseISO } from "date-fns";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import CTAButtonV2 from "./CTAButtonV2";
import { BookingSummaryContent } from "./BookingSummaryContent";
import type {
  BookingSummaryDeleteTarget,
  BookingSummaryListing,
  BookingSummaryProps,
} from "./bookingSummary.types";
import {
  formatUsdFromApi,
  productPricingForCartFromSummary,
} from "./bookingSummary.utils";
import styles from "./styles/BookingSummary.module.scss";
import { ShoppingCart } from "../icons/ShoppingCart";

type BookingSummaryContentProps = ComponentProps<typeof BookingSummaryContent>;

type BookingSummaryMobileLayoutProps = {
  contentProps: BookingSummaryContentProps;
  showActions: boolean;
  listingsHref: string;
  summaryTotal: number;
  showMobileProceedButton: boolean;
  isProceeding: boolean;
  proceedDisabled: boolean;
  resolvedProceedButtonLabel: string;
  mobileProceedButtonLabel: string;
  onProceedToPayment: () => void | Promise<void>;
  t: (key: string) => string;
};

function BookingSummaryMobileLayout({
  contentProps,
  showActions,
  listingsHref,
  summaryTotal,
  showMobileProceedButton,
  isProceeding,
  proceedDisabled,
  resolvedProceedButtonLabel,
  mobileProceedButtonLabel,
  onProceedToPayment,
  t,
}: BookingSummaryMobileLayoutProps) {
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const cartCount = useAppSelector((state) => selectCartCount(state));

  return (
    <div className={styles.mobileWrapper}>
      {isMobileExpanded && (
        <div
          className={styles.mobileBackdrop}
          onClick={() => setIsMobileExpanded(false)}
        />
      )}

      {isMobileExpanded ? (
        <div className={`${styles.mobileDrawer} booking-summary-card`}>
          <div className={styles.mobileDrawerHeader}>
            <div className={styles.mobileDrawerHeaderSpacer} aria-hidden />
            <h3 className={cn("booking-summary-card__heading")}>
              My Cart{" "}
              {cartCount &&
                `(${cartCount}) ${pluralize({ length: cartCount, singular: "item", plural: "items" })}`}
            </h3>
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

          <BookingSummaryContent {...contentProps} />
        </div>
      ) : (
        <>
          <div
            className={styles.mobileBottomBarHeader}
            onClick={() => setIsMobileExpanded(true)}
          >
            <span className={styles.mobileBottomBarTitle}>
              {t("bookingSummary")}
            </span>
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

          <div className={styles.mobileBottomBarActions}>
            <div className={styles.mobileBottomBarTotal}>
              <span className={styles.mobileBottomBarTotalLabel}>
                {t("totalAmount")}
              </span>
              <span className={styles.mobileBottomBarTotalPrice}>
                {getCurrencyFormat(summaryTotal)}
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
                onClick={() => void onProceedToPayment()}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}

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

  const cartCheckIn = useAppSelector(selectCartCheckIn);
  const cartCheckOut = useAppSelector(selectCartCheckOut);
  const cartNights = useAppSelector(selectCartNights);
  const cartGuestCount = useAppSelector(selectCartTotalCapacity);

  const checkIn = checkInProp ?? cartCheckIn;
  const checkOut = checkOutProp ?? cartCheckOut;
  const nights = nightsProp ?? cartNights;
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
  const proceedHref =
    proceedHrefProp ??
    (currentQueryString ? `/addons?${currentQueryString}` : "/addons");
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
            name: editingAddonItem.productName || "",
            image: editingAddonItem.productImage || null,
          }
        : null,
    [editingAddonItem]
  );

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
    } catch {
      setIsProceeding(false);
    }
  };

  const formattedCheckIn = checkIn
    ? format(parseISO(checkIn), "EEE, MMM d")
    : "";
  const formattedCheckOut = checkOut
    ? format(parseISO(checkOut), "EEE, MMM d")
    : "";
  const totalCapacity = normalizedCartItems.reduce((sum, item) => {
    const capacity = (item.guestsCount as number) || 0;
    return sum + capacity;
  }, 0);
  const displayGuestCount = totalCapacity;
  const remainingGuests = Math.max(0, guestCount - totalCapacity);

  useEffect(() => {
    const prevRemainingGuests = prevRemainingGuestsRef.current;
    if (remainingGuests > prevRemainingGuests && skipRemainingGuests) {
      setSkipRemainingGuests(false);
    }
    prevRemainingGuestsRef.current = remainingGuests;
  }, [remainingGuests, skipRemainingGuests]);

  const contentProps = {
    loading,
    cartItems: normalizedCartItems,
    formattedCheckIn,
    formattedCheckOut,
    nights,
    displayGuestCount,
    remainingGuests,
    skipRemainingGuests,
    onSkipRemainingGuestsChange: (checked: boolean) => {
      setSkipRemainingGuests(checked);
      if (checked) setSkipRemainingGuestsError(false);
    },
    skipRemainingGuestsError,
    summarySubTotal,
    summaryTotal,
    showActions,
    showMobileProceedButton,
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
    editingAddonItem,
    onEditingAddonOpenChange: (open: boolean) => {
      if (!open) setEditingAddonItem(null);
    },
    editingAddonPopupAddon,
    isAddonEditSubmitting,
    onConfirmEditAddon: handleConfirmEditAddon,
    t,
  };

  if (mobileSticky && (!isMobileDevice || normalizedCartItems.length === 0)) {
    return null;
  }

  if (useMobileLayout) {
    return (
      <BookingSummaryMobileLayout
        contentProps={contentProps}
        showActions={showActions}
        listingsHref={listingsHref}
        summaryTotal={summaryTotal}
        showMobileProceedButton={showMobileProceedButton}
        isProceeding={isProceeding}
        proceedDisabled={proceedDisabled}
        resolvedProceedButtonLabel={resolvedProceedButtonLabel}
        mobileProceedButtonLabel={mobileProceedButtonLabel}
        onProceedToPayment={handleProceedToPayment}
        t={t}
      />
    );
  }

  return (
    <div className="booking-summary-card">
      <div className="flex justify-center gap-4 items-center">
        <div className="p-1.5 bg-(--light-orange-100) rounded-md text-brand-orange">
          <ShoppingCart className="3xl:size-7" />
        </div>

        <h3 className="booking-summary-card__heading">
          My Cart{" "}
          {cartCount &&
            `(${cartCount}) ${pluralize({ length: cartCount, singular: "item", plural: "items" })}`}
        </h3>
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
