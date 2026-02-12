"use client";

import React, { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "@/i18n/navigation";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  selectCartItems,
  selectCartTotalPrice,
  selectCartLoading,
  selectCartId,
  selectCartCheckIn,
  selectCartCheckOut,
  selectCartNights,
  selectCartTotalCapacity,
  deleteCartItemThunk,
  updateCartItemThunk,
} from "@/store/features/cartSlice";
import { format, parseISO } from "date-fns";
import styles from "./styles/BookingSummary.module.scss";
import PriceBreakdownPopover from "./PriceBreakdownPopover";
import Checkbox from "./form-fields/Checkbox";
import BookNowPopup from "./BookNowPopup";
import { Unit } from "@/lib/api/catalogs";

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
};

export default function BookingSummary({
  checkIn: checkInProp,
  checkOut: checkOutProp,
  nights: nightsProp,
  guestCount: guestCountProp,
  onProceedToPayment,
  listings = [],
  showActions = true,
}: BookingSummaryProps) {
  const t = useTranslations("Listings");
  const dispatch = useAppDispatch();
  const router = useRouter();
  const cartItems = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectCartTotalPrice);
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
    router.push(`/checkout-page`);
    // if (onProceedToPayment) {
    //   onProceedToPayment();
    // } else {

    // }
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

  return (
    <div className="booking-summary-card">
      <p className="booking-summary-card__title">{t("bookingSummary")}</p>
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <p>Loading...</p>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8">
          <Image
            src="/images/svg/empty-cart.svg"
            alt="No Content"
            width={55}
            height={49}
            style={{ width: "3.4375rem", height: "3.0625rem" }}
          />
          <p className="booking-summary-card__no-content-text">
            {t("noAccommodationsAdded")}
          </p>
        </div>
      ) : (
        <div className="px-4 pb-4">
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
              const totalMinPrice = (item.totalMinPrice as number) || 0;
              const guestsCount = (item.guestsCount as number) || 0;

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
                            $
                            {totalMinPrice.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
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
                        </span>
                      </div>
                    </div>
                  </div>
                  {showActions && (
                    <div className={styles.cartItemActions}>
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

          {/* Financial Summary */}
          <div className="border-t border-gray-200 pt-4 mb-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">{t("subtotal")}</span>
              <span className="text-sm font-semibold text-gray-900">
                $
                {totalPrice.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base font-semibold text-gray-900">
                {t("totalAmount")}
              </span>
              <span className="text-base font-semibold text-gray-900">
                $
                {totalPrice.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>

          {/* Proceed to Payment Button */}
          {showActions && (
            <div className="flex justify-center mb-5">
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
            </div>
          )}

          {/* Share Cart */}
          {showActions && (
            <div className="flex items-center justify-center gap-2 text-sm cursor-pointer">
              <span className="share-cart-text">{t("shareCart")}</span>
              <div className="share-icon-container">
                <Image
                  src="/images/svg/share.svg"
                  alt="Share Cart"
                  width={18}
                  height={18}
                  className="w-4 h-4"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
