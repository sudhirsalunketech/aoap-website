"use client";

import Amenities from "@/components/checkout/Amenities";
import Policies from "@/components/checkout/checkout-components/Policies";
import Terms from "@/components/checkout/checkout-components/Terms";
import ThingsToKnow from "@/components/checkout/checkout-components/ThingsToKnow";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { BOOKING_DATE_ONLY_FNS } from "@/constants/bookingDateContent";
import { useRouter } from "@/i18n/navigation";
import { SEND_UPDATE_REQUEST_PREFILL_KEY } from "@/lib/constants";
import { showToast } from "@/lib/toast";
import { pluralize } from "@/lib/utils";
import { bookingService, FormattedBooking } from "@/services/bookingService";
import { format } from "date-fns";
import Image from "next/image";
import { ReactNode, useCallback, useEffect, useState } from "react";
import GuestDetailsModal from "./GuestDetailsModal";
import PostBookingSummary from "./PostBookingSummary";
import styles from "./styles/BookingDetailsView.module.scss";

interface BookingDetailsViewProps {
  onBack: () => void;
  bookingIdentifier?: string;
  type?: "active" | "past";
  thingsToKnowContent?: ReactNode;
}

export default function BookingDetailsView({
  onBack,
  bookingIdentifier,
  type = "active",
  thingsToKnowContent,
}: BookingDetailsViewProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"stay" | "things">("stay");
  const [isGuestModalOpen, setIsGuestModalOpen] = useState(false);
  const [selectedBookingItem, setSelectedBookingItem] = useState<number | null>(
    null
  );
  const [bookings, setBookings] = useState<FormattedBooking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      if (bookingIdentifier) {
        const booking =
          await bookingService.getFormattedBookingByIdentifier(
            bookingIdentifier
          );
        setBookings([booking]);
      } else {
        const formattedBookings =
          await bookingService.getFormattedBookings(type);
        setBookings(formattedBookings);
      }
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [bookingIdentifier, type]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  if (loading) {
    return (
      <LoadingSpinner
        message={`Loading ${type === "active" ? "active" : "past"} bookings...`}
      />
    );
  }

  const bookingItems = bookings; // Directly use formatted items
  const primaryBooking = bookingItems[0];

  const formatBookingInfoDate = (dateValue?: string) => {
    if (!dateValue) return "-";
    const datePart = dateValue.split("|")[0]?.trim() || dateValue;
    const parsedDate = new Date(datePart);

    if (!Number.isNaN(parsedDate.getTime())) {
      return parsedDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    }

    return datePart;
  };

  const bookingInfoCheckIn = formatBookingInfoDate(primaryBooking?.checkIn);
  const bookingInfoCheckOut = formatBookingInfoDate(primaryBooking?.checkOut);
  const bookingInfoNights = primaryBooking?.nights ?? 0;
  const bookingInfoGuestCount = primaryBooking?.totalGuests ?? 0;
  const bookingFinancials = primaryBooking?.financials;
  const bookingSubtotal = bookingFinancials?.subtotal ?? 0;
  const bookingTaxAmount = bookingFinancials?.taxAmount ?? 0;
  const bookingServiceFee = bookingFinancials?.serviceFee ?? 0;
  const bookingDiscountAmount = bookingFinancials?.discountAmount ?? 0;
  const bookingTotal = bookingFinancials?.totalAmount ?? 0;
  const formatAmount = (amount: number) => `$${amount.toFixed(2)}`;
  const isPastBooking = (() => {
    if (type === "past") return true;
    if (!primaryBooking?.checkOut) return false;

    const checkOutDate = new Date(primaryBooking.checkOut);
    if (Number.isNaN(checkOutDate.getTime())) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    checkOutDate.setHours(0, 0, 0, 0);
    return checkOutDate < today;
  })();

  const handleSendUpdateRequest = () => {
    if (isPastBooking || !primaryBooking) return;

    const bookingCode =
      primaryBooking.bookingCode?.trim() || String(primaryBooking.id);
    try {
      window.sessionStorage.setItem(
        SEND_UPDATE_REQUEST_PREFILL_KEY,
        JSON.stringify({
          openRequestModal: true,
          bookingCode,
        })
      );
    } catch {
      // Continue navigation even if storage fails.
    }

    router.push("/account/send-update-request");
  };

  const guestModalBookingImageUrl = (() => {
    if (!selectedBookingItem) return undefined;
    const sel = bookingItems.find((item) => item.id === selectedBookingItem);
    const img = sel?.image?.trim();
    if (!img || img === "/images/default-booking.webp") return undefined;
    return img;
  })();

  if (!primaryBooking) {
    return (
      <div className={`${styles.container} text-sm md:text-base`}>
        <div className={styles.header}>
          <button
            onClick={onBack}
            className={`${styles["back-button"]} text-xs md:text-sm`}
          >
            Back
          </button>
        </div>
        <div className={`${styles["white-section"]} p-6`}>
          No booking details found for this identifier.
        </div>
      </div>
    );
  }

  // ... rest of the component largely remains the same, but using the dynamic bookingItems
  // Note: The structure below assumes bookingItems is now populated from API

  return (
    <div className={`${styles.container} text-sm md:text-base`}>
      {/* Header - Outside main content */}
      <div
        className={`${styles.header} flex items-center justify-between gap-2`}
      >
        {/* Using the first booking's ID for display, or generic */}
        <p
          className={`${styles["booking-id"]} text-base md:text-lg font-semibold`}
        >
          Booking ID: #{primaryBooking.bookingCode}
        </p>
        <button
          onClick={onBack}
          className={`${styles["back-button"]} text-xs md:text-sm`}
        >
          <svg
            className={styles["back-button-icon"]}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </button>
      </div>

      {/* Main Layout */}
      <div className={`${styles["main-layout"]} flex flex-col gap-6`}>
        <div
          className={`${styles["white-section"]} w-full rounded-2xl border border-gray-200 bg-white p-4 md:p-6`}
        >
          <div className={`${styles.grid} grid gap-6 lg:grid-cols-[1.7fr,1fr]`}>
            {/* Left Column - Booking Status & Info */}
            <div
              className={`${styles["left-column"]} flex flex-col gap-4 md:gap-6`}
            >
              {/* Booking Status */}
              <div className={`${styles["section-block"]} flex flex-col gap-2`}>
                <h3
                  className={`${styles["card-title"]} text-base font-semibold`}
                >
                  Booking Status
                </h3>
                <div className={styles["status-container"]}>
                  <div className={styles["status-item"]}>
                    <div className={styles["status-left"]}>
                      <div
                        className={`${styles["status-icon"]} ${styles["status-icon-confirmed"]}`}
                      >
                        <svg
                          className={styles["status-icon-svg"]}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <div className={styles["status-text-container"]}>
                        <span
                          className={`${styles["status-text"]} text-base md:text-xs font-semibold`}
                        >
                          Booking Confirmed
                        </span>
                      </div>
                    </div>
                    <div className={styles["status-right"]}>
                      <p
                        className={`${styles["status-date"]} text-sm md:text-xs`}
                      >
                        {format(
                          new Date(primaryBooking.createdAt!),
                          BOOKING_DATE_ONLY_FNS
                        )}
                      </p>
                    </div>
                  </div>
                  {/* <div className={styles["status-item"]}>
                    <div className={styles["status-left"]}>
                      <div
                        className={`${styles["status-icon"]} ${styles["status-icon-pending"]}`}
                      >
                        <svg
                          className={styles["status-icon-svg"]}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span
                        className={`${styles["status-label"]} text-base md:text-xs`}
                      >
                        Balance Due Paid
                      </span>
                    </div>
                    <div className={styles["status-right"]}>
                      <p
                        className={`${styles["status-date"]} text-sm md:text-xs`}
                      >
                        To be updated
                      </p>
                    </div>
                  </div> */}
                </div>
              </div>

              {/* Booking Info */}
              <div className={`${styles["section-block"]} flex flex-col gap-2`}>
                <h3
                  className={`${styles["card-title"]} text-2xl  md:text-base font-semibold`}
                >
                  Booking Info
                </h3>
                <div
                  className={`${styles["info-container"]} flex flex-col gap-2`}
                >
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <p
                      className={`${styles["info-text"]} py-2 px-2 flex items-center justify-between gap-3 text-lg md:text-sm font-medium w-full`}
                    >
                      <span className="truncate">
                        {bookingInfoCheckIn} - {bookingInfoCheckOut}
                      </span>
                      <span className="whitespace-nowrap">
                        {pluralize({
                          length: bookingInfoNights,
                          singular: "Night",
                          plural: "Nights",
                          showCount: true,
                        })}
                      </span>
                    </p>
                    <div className="border-t border-gray-200 py-2 px-2">
                      <p
                        className={`${styles["info-text-guests"]} text-base md:text-sm font-medium`}
                      >
                        For{" "}
                        {pluralize({
                          length: bookingInfoGuestCount,
                          singular: "Guest",
                          plural: "Guests",
                          showCount: true,
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Summary */}
            <div
              className={`${styles["right-column"]} mt-2 md:mt-0 flex flex-col gap-4`}
            >
              {/* Booking Summary */}
              <div className={`${styles["section-block"]} flex flex-col gap-2`}>
                <h3
                  className={`${styles["card-title"]} text-2xl md:text-base font-semibold`}
                >
                  Booking Summary
                </h3>
                <div
                  className={`${styles["summary-container"]} flex flex-col gap-2`}
                >
                  {/* Reward Points */}
                  {/* <div
                    className={`${styles["reward-points"]} text-base md:text-xs`}
                  >
                    <span>
                      You have earned{" "}
                      <span className={styles["reward-icon"]}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className={styles["reward-icon-svg"]}
                        >
                          <path d="M5 16.5 4 7l4.5 3 3.5-5 3.5 5L20 7l-1 9.5H5z" />
                          <path d="M5 18h14v2H5z" />
                        </svg>
                      </span>
                      <span className={styles["reward-text"]}>
                        {" "}
                        1536.4 Reward points
                      </span>{" "}
                      on this booking.
                    </span>
                  </div> */}

                  {/* Financial Breakdown */}
                  <div
                    className={`${styles["financial-breakdown"]} flex flex-col gap-4 md:gap-3 mt-3`}
                  >
                    <div
                      className={`${styles["financial-row"]} text-base md:text-xs`}
                    >
                      <span>Subtotal</span>
                      <span>{formatAmount(bookingSubtotal)}</span>
                    </div>
                    <div
                      className={`${styles["financial-row"]} text-base md:text-xs`}
                    >
                      <span>Tax</span>
                      <span>{formatAmount(bookingTaxAmount)}</span>
                    </div>
                    <div
                      className={`${styles["financial-row"]} text-base md:text-xs`}
                    >
                      <span>Service Fee</span>
                      <span>{formatAmount(bookingServiceFee)}</span>
                    </div>
                    {bookingDiscountAmount > 0 && (
                      <div
                        className={`${styles["financial-row"]} ${styles["financial-row-negative"]} text-base md:text-xs`}
                      >
                        <span>Discount</span>
                        <span>-{formatAmount(bookingDiscountAmount)}</span>
                      </div>
                    )}
                    {/* <div
                      className={`${styles["financial-row"]} ${styles["financial-row-negative"]} text-base md:text-xs`}
                    >
                      <span>Loyalty Points</span>
                      <span>-$32.00</span>
                    </div>
                    <div
                      className={`${styles["financial-row"]} ${styles["financial-row-negative"]} text-base md:text-xs`}
                    >
                      <span className={styles["promo-row"]}>
                        <svg
                          className={styles["promo-icon"]}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                          />
                        </svg>
                        Promo Code Discount
                      </span>
                      <span>-$100.00</span>
                    </div> */}
                    <div
                      className={`${styles["financial-total"]} text-base md:text-sm`}
                    >
                      <span>Total Amount</span>
                      <span>{formatAmount(bookingTotal)}</span>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div
                    className={`${styles["payment-details"]} flex flex-col gap-3`}
                  >
                    {/* <div className={styles["payment-section"]}>
                      <p
                        className={`${styles["payment-label"]} text-sm md:text-xs`}
                      >
                        You have paid
                      </p>
                      <div
                        className={`${styles["payment-section-inner"]} mt-1`}
                      >
                        <p
                          className={`${styles["payment-sub-label"]} text-base md:text-sm`}
                        >
                          Deposit Amount
                        </p>
                        <p
                          className={`${styles["payment-amount"]} text-sm md:text-base`}
                        >
                          $5,000.00
                        </p>
                      </div>
                    </div> */}
                    {/* <div
                      className={`${styles["payment-section"]} ${styles["payment-divider"]}`}
                    >
                      <p
                        className={`${styles["payment-label"]} text-sm md:text-xs`}
                      >
                        Remaining Balance
                      </p>
                      <div
                        className={`${styles["payment-section-inner-with-margin"]} mt-1`}
                      >
                        <p
                          className={`${styles["payment-sub-label"]} text-base md:text-sm`}
                        >
                          Balance Due
                        </p>
                        <p
                          className={`${styles["payment-amount"]} text-sm md:text-base`}
                        >
                          $10,232.00
                        </p>
                      </div>
                      <CTAButtonV2
                        text="Pay Balance Due"
                        variant="orange"
                        iconSrc="/images/svg/arrow-forward.svg"
                        className={`${styles["pay-button"]} ${styles["pay-cta-small"]} mt-2`}
                        textClassName="text-center"
                      />
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs - Full Width */}
        <div className={styles["tabs-container"]}>
          <div className={`${styles["tabs-header"]} text-sm md:text-base`}>
            <button
              onClick={() => setActiveTab("stay")}
              className={`${styles["tab-button"]} ${
                activeTab === "stay" ? styles["tab-button-active"] : ""
              } px-6 md:px-6 py-2 rounded-full text-sm`}
            >
              Stay Summary
            </button>
            <button
              onClick={() => setActiveTab("things")}
              className={`${styles["tab-button"]} ${
                activeTab === "things" ? styles["tab-button-active"] : ""
              } px-6 md:px-6 py-2  rounded-full text-sm`}
            >
              Things to Know
            </button>
          </div>

          {/* Tab content */}
          {activeTab === "stay" && (
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] w-full mt-6 gap-4">
              {bookingItems[0] && (
                <div className="relative h-40 w-full max-w-md overflow-hidden rounded-xl shadow-sm">
                  <Image
                    src={bookingItems[0].image}
                    alt={bookingItems[0].title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute text-center bottom-0 left-0 bg-brand-orange text-white px-2 py-1 rounded-tr-xl">
                    All <br /> Inclusive
                  </span>
                </div>
              )}
              <div className="w-full">
                <div>
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-bold">
                      {bookingItems[0]?.title ?? "Booking"}
                    </h4>
                    <span
                      className={`text-base font-bold underline ${styles["stay-summary-booked-text"]}`}
                    >
                      {bookingItems[0]?.price}
                    </span>
                  </div>

                  <div className="mt-2">
                    <div className="flex items-center gap-3">
                      <Image
                        src="/icons/groups.svg"
                        alt="Booked for guests"
                        className="w-6 h-6"
                        width={16}
                        height={16}
                      />
                      <p
                        className={`text-xs font-medium ${styles["stay-summary-booked-text"]}`}
                      >
                        Booked for {bookingItems[0]?.totalGuests ?? 0} Guests
                      </p>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <Image
                        src="/icons/calendar-month.svg"
                        alt="Booked for guests"
                        className="w-4 h-4"
                        width={16}
                        height={16}
                      />
                      <p
                        className={`text-xs ${styles["stay-summary-booked-text"]}`}
                      >
                        {bookingItems[0]?.nights ?? 0} Nights{" "}
                        {bookingItems[0]?.days ??
                          (bookingItems[0]?.nights ?? 0) + 1}{" "}
                        Days
                      </p>
                    </div>
                  </div>
                </div>

                {/* Horizontal divider line after summary section */}
                <div className="w-full border-t border-gray-200 my-5" />

                <div>
                  {bookingItems[0] && (
                    <div
                      className={`${styles["booking-details-row"]} items-start md:justify-between flex flex-col gap-2 md:flex-row text-base md:text-xs`}
                    >
                      <div
                        className={`${styles["booking-details-list"]} flex flex-col gap-1.5`}
                      >
                        <p className={styles["booking-detail-label"]}>
                          <span
                            className={`${styles["booking-detail-key"]} inline-block w-28 md:w-32 mr-3`}
                          >
                            CHECK IN
                          </span>
                          <span
                            className={
                              styles["booking-detail-value"] +
                              " text-sm md:text-xs"
                            }
                          >
                            {bookingItems[0].checkIn}
                          </span>
                        </p>
                        <p className={styles["booking-detail-label"]}>
                          <span
                            className={`${styles["booking-detail-key"]} inline-block w-28 md:w-32 mr-3`}
                          >
                            CHECK OUT
                          </span>
                          <span
                            className={
                              styles["booking-detail-value"] +
                              " text-sm md:text-xs"
                            }
                          >
                            {bookingItems[0].checkOut}
                          </span>
                        </p>
                        <p className={styles["booking-detail-label"]}>
                          <span
                            className={`${styles["booking-detail-key"]} inline-block w-28 md:w-32 mr-3`}
                          >
                            GUESTS
                          </span>
                          <span
                            className={
                              styles["booking-detail-value"] +
                              " text-sm md:text-xs"
                            }
                          >
                            {bookingItems[0].adults} {""}
                            {pluralize({
                              length: bookingItems[0].adults ?? 0,
                              singular: "Adult",
                              plural: "Adults",
                              showCount: false,
                            })}{" "}
                            | {bookingItems[0].children} {""}
                            {pluralize({
                              length: bookingItems[0].children ?? 0,
                              singular: "Child",
                              plural: "children",
                              showCount: false,
                            })}
                          </span>
                        </p>
                      </div>

                      <div className={styles["booking-details-actions"]}>
                        <button
                          className={
                            styles["add-guest-button"] +
                            " text-base md:text-xs px-3 py-2"
                          }
                          onClick={() => {
                            setSelectedBookingItem(bookingItems[0].id);
                            setIsGuestModalOpen(true);
                          }}
                        >
                          Add Guest Details
                          <span className={styles["add-guest-plus-wrapper"]}>
                            <svg
                              className={styles["add-guest-plus-icon"]}
                              width="10"
                              height="10"
                              viewBox="0 0 14 14"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="currentColor"
                            >
                              <path d="M6 8H0V6H6V0H8V6H14V8H8V14H6V8Z" />
                            </svg>
                          </span>
                        </button>
                        <p className="text-base md:text-xs">
                          {bookingItems[0].guestsAdded}/
                          {bookingItems[0].totalGuests} {""}
                          <span>
                            {pluralize({
                              length: bookingItems[0].guestsAdded ?? 0,
                              singular: "Guest's detail added",
                              plural: "Guest's details added",
                              showCount: false,
                            })}
                          </span>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "things" && (
            <div className={styles["things-tab-content"]}>
              {thingsToKnowContent ?? (
                <>
                  <ThingsToKnow />
                  <Amenities />
                  <Policies />
                  <Terms />
                  <PostBookingSummary
                    onSendUpdateRequest={handleSendUpdateRequest}
                    onBlockedSendUpdateRequest={() =>
                      showToast.error(
                        "Update request not allowed",
                        "Update request is only available for active & upcoming bookings."
                      )
                    }
                    isSendUpdateRequestDisabled={isPastBooking}
                    blockedReasonTitle="Update request not allowed for past bookings."
                  />
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Guest Details Modal */}
      {isGuestModalOpen && selectedBookingItem && (
        <GuestDetailsModal
          isOpen={isGuestModalOpen}
          onClose={() => setIsGuestModalOpen(false)}
          bookingTitle={
            bookingItems.find((item) => item.id === selectedBookingItem)
              ?.title || ""
          }
          guestsCount={
            bookingItems.find((item) => item.id === selectedBookingItem)
              ?.guests || 0
          }
          bookingImageUrl={guestModalBookingImageUrl}
          bookingCode={
            bookingItems.find((item) => item.id === selectedBookingItem)
              ?.bookingCode
          }
          bookingId={
            bookingItems.find((item) => item.id === selectedBookingItem)?.id
          }
          onGuestsSaved={fetchBookings}
        />
      )}
    </div>
  );
}
