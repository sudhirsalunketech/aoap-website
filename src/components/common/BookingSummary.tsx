"use client";

import { Link, useRouter } from "@/i18n/navigation";
import { Unit } from "@/lib/api/catalogs";
import {
  deleteCartItemThunk,
  selectCartCheckIn,
  selectCartCheckOut,
  selectCartId,
  selectCartItems,
  selectCartLoading,
  selectCartNights,
  selectCartSummarySubTotalAmount,
  selectCartSummaryTotalAmount,
  selectCartTotalCapacity,
  updateCartItemThunk,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { format, parseISO } from "date-fns";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import BookNowPopup from "./BookNowPopup";
import PriceBreakdownPopover from "./PriceBreakdownPopover";
import Checkbox from "./form-fields/Checkbox";
import styles from "./styles/BookingSummary.module.scss";

/** US grouping only; do not pad or round API amounts. */
function formatUsdFromApi(value: number): string {
  return value.toLocaleString("en-US", {
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits: 20,
  });
}

type BookingSummaryProps = {
  checkIn?: string | null;
  checkOut?: string | null;
  nights?: number; // Optional - will be calculated from cart if not provided
  guestCount?: number; // Optional - will be calculated from cart if not provided
  onProceedToPayment?: () => void;
  listings?: Array<{
    id: number;
    title: string;
    capacity: number;
    units?: Unit[];
  }>;
  showActions?: boolean;
  isMobile?: boolean;
};

export default function BookingSummary({
  checkIn: checkInProp,
  checkOut: checkOutProp,
  nights: nightsProp,
  guestCount: guestCountProp,
  onProceedToPayment,
  listings = [],
  showActions = true,
  isMobile = false,
}: BookingSummaryProps) {
  const t = useTranslations("Listings");
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const cartItems = useAppSelector(selectCartItems);
  const summarySubTotal = useAppSelector(selectCartSummarySubTotalAmount);
  const summaryTotal = useAppSelector(selectCartSummaryTotalAmount);
  const loading = useAppSelector(selectCartLoading);
  const cartId = useAppSelector(selectCartId);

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

  const [skipRemainingGuests, setSkipRemainingGuests] = useState(false);
  const prevRemainingGuestsRef = useRef(0);
  const currentQueryString = searchParams.toString();
  const checkoutHref = currentQueryString
    ? `/checkout-page?${currentQueryString}`
    : "/checkout-page";
  const listingsHref = currentQueryString
    ? `/listings?${currentQueryString}`
    : "/listings";

  // Mobile expanded state
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const handleRemoveFromCart = (cartItemId: string) => {
    dispatch(deleteCartItemThunk(cartItemId));
  };

  const handleUpdateBook = (
    cartItemId: string,
    productId: string,
    bookingData: {
      adults: number;
      children: number;
      pets: number;
      unitId: string | null;
    }
  ) => {
    if (!cartId || !checkIn || !checkOut || !bookingData.unitId) {
      return;
    }

    const guestsCount =
      bookingData.adults + bookingData.children + bookingData.pets;

    dispatch(
      updateCartItemThunk({
        cartItemId,
        cartId,
        productId,
        unitId: bookingData.unitId,
        quantity: 1,
        durationUnit: "day",
        startDate: checkIn,
        endDate: checkOut,
        guestsCount,
        attribute: {
          adult: bookingData.adults,
          child: bookingData.children,
          pet: bookingData.pets,
        },
      })
    );
  };

  const handleProceedToPayment = () => {
    if (onProceedToPayment) {
      onProceedToPayment();
      return;
    }
    router.push(checkoutHref);
  };

  // Format dates for display
  const formattedCheckIn = checkIn
    ? format(parseISO(checkIn), "EEE, MMM d")
    : "Fri, Nov 7";
  const formattedCheckOut = checkOut
    ? format(parseISO(checkOut), "EEE, MMM d")
    : "Tue, Nov 10";

  // Calculate remaining guests
  const totalCapacity = cartItems.reduce((sum, item) => {
    const capacity = (item.guestsCount as number) || 0;
    return sum + capacity;
  }, 0);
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

  // Shared content renderer for both mobile expanded and desktop views
  const renderBookingSummaryContent = (isMobileView = false) => (
    <>
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <p>Loading...</p>
        </div>
      ) : cartItems.length === 0 ? (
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
            className={`${styles.bookingSummaryGuestsSection} flex justify-between items-center mb-4`}
          >
            <div className="flex flex-col flex-1">
              <p
                className={`${styles.bookingSummaryGuestsSectionItem} py-1 px-3 flex items-center justify-between`}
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
                className={`${styles.bookingSummaryGuestsSectionGuestCount} text-center py-1 px-2`}
              >
                <p>
                  {guestCount === 1
                    ? t("forGuest", { count: guestCount })
                    : t("forGuests", { count: guestCount })}
                </p>
              </div>
            </div>
          </div>

          {/* Cart Items */}
          <div className="space-y-4 mb-4">
            {cartItems.map((item) => {
              const cartItemId = item.cartItemId as string;
              const productName = item.productName as string;
              const productImage = item.productImage as string;
              const snap = item.rateSnapshot as
                | Record<string, unknown>
                | undefined;
              const lineTotalWithTaxRaw =
                snap?.totalWithTax ?? item.totalMinPrice;
              const lineTotalWithTaxParsed =
                typeof lineTotalWithTaxRaw === "string"
                  ? parseFloat(lineTotalWithTaxRaw)
                  : Number(lineTotalWithTaxRaw);
              const lineTotalWithTaxNum = Number.isFinite(
                lineTotalWithTaxParsed
              )
                ? lineTotalWithTaxParsed
                : 0;
              const guestsCount = (item.guestsCount as number) || 0;
              const attribute =
                (item.attribute as {
                  adult?: number;
                  child?: number;
                  pet?: number;
                }) || {};

              return (
                <React.Fragment key={cartItemId}>
                  <div className={styles.cartItem}>
                    <div className={styles.cartItemImage}>
                      <Image
                        src={productImage}
                        alt={productName}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className={styles.cartItemContent}>
                      <div className={styles.cartItemHeader}>
                        <h4 className={styles.cartItemTitle}>{productName}</h4>
                        <PriceBreakdownPopover
                          productName={productName}
                          item={item}
                          nights={nights}
                        >
                          <span className={styles.cartItemPrice}>
                            ${formatUsdFromApi(lineTotalWithTaxNum)}
                          </span>
                        </PriceBreakdownPopover>
                      </div>
                      <div className={styles.cartItemCapacity}>
                        <Image
                          src="/icons/groups-cart.svg"
                          alt={t("capacity")}
                          width={20}
                          height={20}
                          className={styles.cartItemCapacityIcon}
                          unoptimized
                        />
                        <span className={styles.cartItemCapacityText}>
                          {guestsCount}
                          {item.unitName
                            ? `, ${item.unitName as string}`
                            : null}
                        </span>
                      </div>
                    </div>
                  </div>
                  {showActions && (
                    <div
                      className={`${styles.cartItemActions} ${isMobileView ? styles.cartItemActionsMobile : ""}`}
                    >
                      <BookNowPopup
                        title={productName}
                        maxGuests={guestsCount}
                        units={(() => {
                          const productId = parseInt(
                            (item.productId as string) ||
                              (item.productId as number)?.toString() ||
                              "0",
                            10
                          );
                          const listing = listings.find(
                            (l) => l.id === productId
                          );
                          return listing?.units || [];
                        })()}
                        locationName={productName}
                        initialUnitId={(item.unitId as string) || null}
                        isEditMode={true}
                        initialAdults={attribute.adult ?? 0}
                        initialChildren={attribute.child ?? 0}
                        initialPets={attribute.pet ?? 0}
                        cartItemId={cartItemId}
                        cartId={cartId || undefined}
                        productId={
                          ((item.productId as string) ||
                            (item.productId as number)?.toString() ||
                            "") as string
                        }
                        checkIn={checkIn || undefined}
                        checkOut={checkOut || undefined}
                        onUpdate={(bookingData) =>
                          handleUpdateBook(
                            cartItemId,
                            ((item.productId as string) ||
                              (item.productId as number)?.toString() ||
                              "") as string,
                            bookingData
                          )
                        }
                      >
                        <button
                          className={styles.cartItemActionButton}
                          aria-label={t("edit")}
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <Image
                            src="/icons/edit-cart.svg"
                            alt={t("edit")}
                            width={16}
                            height={16}
                            className={styles.cartItemEditIcon}
                            unoptimized
                          />
                        </button>
                      </BookNowPopup>
                      <div className={styles.cartItemDivider}></div>
                      <button
                        className={styles.cartItemActionButton}
                        onClick={() => handleRemoveFromCart(cartItemId)}
                        aria-label={t("delete")}
                      >
                        <Image
                          src="/icons/delete-cart.svg"
                          alt={t("delete")}
                          width={16}
                          height={16}
                          className={styles.cartItemDeleteIcon}
                          unoptimized
                        />
                      </button>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Warning Message */}
          {remainingGuests > 0 && !skipRemainingGuests && (
            <div className="mb-4 p-3 additional-accommodation-required-container flex items-start gap-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-shrink-0 mt-0.5"
              >
                <path
                  d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 6.66667V10M10 13.3333H10.0083"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-sm text-gray-800 additional-accommodation-required-text">
                Additional Accommodation required for&nbsp;
                <span>{remainingGuests} Remaining guests.</span>
              </p>
            </div>
          )}

          {/* Checkbox for remaining guests */}
          {remainingGuests > 0 && (
            <div className="mb-4 flex items-start gap-2">
              <Checkbox
                checked={skipRemainingGuests}
                onChange={setSkipRemainingGuests}
                label={t("skipRemainingGuests", { count: remainingGuests })}
                className="mb-4 flex items-start gap-2"
                labelClassName="text-sm text-gray-700 cursor-pointer"
                id="skip-remaining"
              />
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
            className={`${!showActions ? "border-t border-gray-200" : "border-t border-gray-200"} pt-4 mb-4 ${isMobileView ? "space-y-3" : "space-y-2"}`}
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
              className={`flex justify-between items-center ${!showActions ? "border-t border-gray-200 pt-3 mt-3" : ""}`}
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

          {/* Proceed to Payment Button */}
          {showActions && (
            <div className="flex justify-center mb-5">
              {isMobileView ? (
                <button
                  type="button"
                  onClick={handleProceedToPayment}
                  className={styles.mobileDrawerPayButton}
                >
                  <span>Proceed to Payment</span>
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.mobileDrawerPayButtonArrow}
                  >
                    <circle
                      cx="14"
                      cy="14"
                      r="13.5"
                      stroke="#FFFFFF"
                      strokeWidth="1"
                    />
                    <g transform="translate(8.5, 9)">
                      <path
                        d="M9.04128 5.28H0V4.32H9.04128L5.39568 0.6744L6.08 0L10.88 4.8L6.08 9.6L5.39568 8.9256L9.04128 5.28Z"
                        fill="#FFFFFF"
                      />
                    </g>
                  </svg>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleProceedToPayment}
                  className="filter-apply-button w-full"
                  style={{ justifyContent: "center", position: "relative" }}
                >
                  <span style={{ position: "relative", zIndex: 1 }}>
                    Proceed to Payment
                  </span>
                  <div
                    className="filter-apply-button-icon"
                    style={{ position: "absolute", right: "0.75rem" }}
                  >
                    <Image
                      src="/icons/orange-circle-arrow.svg"
                      alt="Arrow in circle"
                      width={28}
                      height={28}
                      className="w-7 h-7 ctIcon"
                      unoptimized
                    />
                  </div>
                </button>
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
    </>
  );

  // Mobile view: sticky bottom bar with expandable drawer
  if (isMobile) {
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
                className={`booking-summary-card__title ${styles.mobileDrawerTitle}`}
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
                      className={`material-symbols-outlined ${styles.mobileDrawerEditLinkIcon}`}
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
              <button
                type="button"
                onClick={handleProceedToPayment}
                className={styles.mobileBottomBarButton}
              >
                <span>Proceed to Payment</span>
                {/* White circle arrow – visible on orange background */}
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.mobileBottomBarButtonArrow}
                >
                  <circle
                    cx="14"
                    cy="14"
                    r="13.5"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                  />
                  <g transform="translate(8.5, 9)">
                    <path
                      d="M9.04128 5.28H0V4.32H9.04128L5.39568 0.6744L6.08 0L10.88 4.8L6.08 9.6L5.39568 8.9256L9.04128 5.28Z"
                      fill="#FFFFFF"
                    />
                  </g>
                </svg>
              </button>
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
            className={`booking-summary-card__title flex items-center gap-1 ${styles.editLink}`}
          >
            <span
              className={`material-symbols-outlined ${styles.editLinkIcon}`}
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
