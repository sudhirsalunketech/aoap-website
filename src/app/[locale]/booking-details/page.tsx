"use client";

export const dynamic = "force-dynamic";

import checkmarkAnimation from "@/assets/lottie/90904-check.json";
import starfallAnimation from "@/assets/lottie/Starfall_Yellow.json";
import Checkbox from "@/components/common/form-fields/Checkbox";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import NoRecordsFound from "@/components/common/NoRecordsFound";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import {
  getBookingPublicDetailsById,
  unwrapBookingConfirmationPayload,
} from "@/lib/api/bookings";
import type { BookingConfirmationDetails } from "@/types/booking-details";
import { WAIVER_URL } from "@/lib/constants/common";
import mainNavStyles from "@/components/common/MainNavbarV2/MainNavbarV2.module.scss";
import Logo from "@/components/ui/Logo";
import { format, parseISO } from "date-fns";
import Lottie from "lottie-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import styles from "./page.module.scss";

const resolveDateValue = (value: unknown): string => {
  if (typeof value === "string") {
    return value;
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const nestedStart = record.start;
    const nestedEnd = record.end;

    if (typeof nestedStart === "string") return nestedStart;
    if (typeof nestedEnd === "string") return nestedEnd;
  }

  return "";
};

// Helper function to format date for display (e.g., "Sat, Jan 4")
const formatShortDate = (dateValue?: unknown): string => {
  const dateString = resolveDateValue(dateValue);
  if (!dateString) return "";
  try {
    return format(parseISO(dateString), "EEE, MMM d");
  } catch {
    return dateString;
  }
};

// Helper function to format full date (e.g., "Sat, Jan 4, 2026")
const formatFullDate = (dateValue?: unknown): string => {
  const dateString = resolveDateValue(dateValue);
  if (!dateString) return "";
  try {
    return format(parseISO(dateString), "EEE, MMM d, yyyy");
  } catch {
    return dateString;
  }
};

const BookingConfirmationContent = () => {
  const [bookingDetails, setBookingDetails] =
    useState<BookingConfirmationDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();

  const bookingCode = (searchParams.get("booking-code") || "")
    .replace(/^#/, "")
    .trim();

  const getBookingDetails = useCallback(async () => {
    if (!bookingCode) {
      setBookingDetails(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const raw = await getBookingPublicDetailsById(bookingCode);
      setBookingDetails(unwrapBookingConfirmationPayload(raw));
    } catch {
      setBookingDetails(null);
    } finally {
      setLoading(false);
    }
  }, [bookingCode]);

  useEffect(() => {
    getBookingDetails();
  }, [getBookingDetails]);

  const guest = bookingDetails?.guest;
  const guestName = guest
    ? `${guest.firstName ?? ""} ${guest.lastName ?? ""}`.trim() || "Guest"
    : "Guest";

  const units = bookingDetails?.units ?? [];
  const firstUnit = units[0];
  const checkInDate = firstUnit?.startDate ?? bookingDetails?.checkInDate;
  const checkOutDate = firstUnit?.endDate ?? bookingDetails?.checkOutDate;
  const stayNights = firstUnit?.rateSnapshot?.stayNight ?? 0;

  const totalGuests =
    bookingDetails?.totalGuests ??
    units.reduce((sum, u) => sum + (u.guestsCount ?? 0), 0);

  const hasBookingData = bookingDetails != null;

  return (
    <div className="min-h-screen bg-white defaultFontWrapper">
      {/* Match MainNavbarV2 sticky header: fixed bar, headerBg, shadow-md, h-20 */}
      <header
        className={`fixed left-0 right-0 top-0 z-[50] ${mainNavStyles.header}`}
      >
        <div
          className={`relative shadow-md text-[var(--dark-ink)] ${mainNavStyles.headerBg}`}
        >
          <div className="mx-auto flex h-20 w-full max-w-full items-center justify-center px-8">
            <Logo
              variant="dark"
              width={115}
              height={60}
              className={`flex shrink-0 items-center gap-9 ${mainNavStyles.logoContainerLight}`}
              priority
            />
            <span className="sr-only">AOAP Home</span>
          </div>
        </div>
      </header>
      <div className="h-20 shrink-0" aria-hidden />
      <div className={styles.pagerWrapper}>
        <div className={styles.bodyContainer}>
          <div className={styles.bookingParentWrapper}>
            {loading ? (
              <div className="flex min-h-[calc(10dvh)] w-full flex-col items-center justify-center">
                <LoadingSpinner
                  message="Loading booking details..."
                  className="w-full !py-0"
                />
              </div>
            ) : !hasBookingData ? (
              <div className="flex min-h-[calc(10dvh)] w-full flex-col items-center justify-center">
                <NoRecordsFound
                  message="No booking details found"
                  className="w-full !py-0"
                />
              </div>
            ) : (
              <>
                <div className={styles.bookingHeaderWrapper}>
                  {/* Lottie Animation - Checkmark with Starfall */}
                  {/* <div className="relative flex items-center justify-center w-[120px] h-[120px] mx-auto mb-4">
                <Lottie
                  animationData={starfallAnimation}
                  loop={true}
                  className="absolute inset-0 w-full h-full"
                />
                <Lottie
                  animationData={checkmarkAnimation}
                  loop={false}
                  className="relative w-[80px] h-[80px]"
                />
              </div> */}
                  <span className={`${styles.headerText} font-bold`}>
                    Booking Details
                  </span>
                  <p className={styles.bookingDescription}>
                    Hello
                    <span className={`${styles.userDetails} font-bold`}>
                      &nbsp;{guestName},
                    </span>{" "}
                    here is a summary of your booking.
                  </p>
                  <div className={styles.bookingId}>
                    <span className={styles.bookingLabel}>Booking code: </span>
                    <span className={`${styles.bookingNo} font-bold`}>
                      {bookingDetails?.bookingCode
                        ? `#${bookingDetails.bookingCode}`
                        : "—"}
                    </span>
                  </div>
                </div>
                <div className={styles.bookingMainContent}>
                  <div className={styles.bookingDetails}>
                    {/* <div className={styles.deafultCard}>
                  <h3 className={styles.cardHeader}>Booking Status</h3>

                  <div className={styles.bookingWrapper}>
                    <div
                      className={`${styles.hrzCheckbox} ${
                        isActive ? styles.active : ""
                      }`}
                    >
                      <span
                        className={`${styles.cbIcon} material-symbols-outlined`}
                      >
                        check_circle
                      </span>
                      <span className={styles.cbLabel}>Booking Confirmed</span>
                    </div>
                    <div className={styles.hrzSeparator}></div>
                    <div className={styles.hrzCheckbox}>
                      <span
                        className={`${styles.cbIcon} material-symbols-outlined`}
                      >
                        radio_button_unchecked
                      </span>
                      <span className={styles.cbLabel}>
                        Balance Payment Completed
                      </span>
                    </div>
                  </div>
                </div> */}

                    {/* Mobile-only: Payment card shown inline */}
                    {/* <div
                  className={`${styles.deafultCard} ${styles.mobileOnlyPayment}`}
                >
                  <div className={styles.paidWrapper}>
                    <h3 className={styles.paidHeader}>You have paid</h3>
                  </div>
                  <div className={styles.amountWraper}>
                    <div className={styles.depositeLabel}>Deposit Amount</div>
                    <div className={styles.depositeLabel}>
                      $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>
                </div> */}

                    <div className={styles.deafultCard}>
                      <h3 className={styles.cardHeader}>Stay Summary</h3>

                      <div className={styles.stayDetailsWrapper}>
                        <div className={styles.stayDatesWrapper}>
                          <div className={styles.stayDetails}>
                            {checkInDate && checkOutDate
                              ? `${formatShortDate(checkInDate)} - ${formatShortDate(checkOutDate)}`
                              : "—"}
                          </div>
                          <div className={styles.stayDetails}>
                            {stayNights} {stayNights === 1 ? "Night" : "Nights"}
                          </div>
                        </div>
                        <div className={styles.guestCounts}>
                          <div className={styles.countText}>
                            For {totalGuests}{" "}
                            {totalGuests === 1 ? "Guest" : "Guests"}
                          </div>
                        </div>
                      </div>

                      {units.map((item, index) => (
                        <div
                          key={
                            item.bookingUnitId ?? item.unitId ?? `unit-${index}`
                          }
                          className={styles.guestAccomadationWrapper}
                        >
                          <div
                            className={styles.accomadationImage}
                            style={{
                              backgroundImage: item.productImages?.[0]?.url
                                ? `url(${item.productImages[0].url})`
                                : undefined,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                            }}
                          >
                            <div className={styles.allInclusive}>
                              <div className={styles.inclusiveTxt}>
                                All <br /> Inclusive
                              </div>
                            </div>
                          </div>
                          <div className={styles.accomadationDetails}>
                            <div className={styles.detailHeader}>
                              {item.product?.name || "Accommodation"}
                            </div>
                            <div className={styles.groupWrapper}>
                              <span
                                className={`${styles.actionBtnIcon} material-symbols-outlined`}
                              >
                                groups_2
                              </span>
                              <span className={styles.guestTxt}>
                                Booked for {item.guestsCount || 0}{" "}
                                {(item.guestsCount || 0) === 1
                                  ? "Guest"
                                  : "Guests"}
                              </span>
                            </div>
                            <div className={styles.durationWrapper}>
                              <span
                                className={`${styles.calendarIcon} material-symbols-outlined`}
                              >
                                calendar_month
                              </span>
                              <span className={styles.durationText}>
                                {item.rateSnapshot?.stayNight ?? 0}{" "}
                                {(item.rateSnapshot?.stayNight ?? 0) === 1
                                  ? "Night"
                                  : "Nights"}{" "}
                                {(item.rateSnapshot?.stayNight ?? 0) + 1} Days
                              </span>
                            </div>

                            <div className={styles.checkInDetailsWrapper}>
                              <div className={styles.checkInDetails}>
                                <span className={styles.checkInLabel}>
                                  Check IN
                                </span>
                                <span className={styles.checkInAppliedText}>
                                  {formatFullDate(item.startDate)} | 4:00 PM
                                </span>
                              </div>
                              <div className={styles.checkInDetails}>
                                <span className={styles.checkInLabel}>
                                  Check out
                                </span>
                                <span className={styles.checkInAppliedText}>
                                  {formatFullDate(item.endDate)} | 11:00 AM
                                </span>
                              </div>
                              <div className={styles.checkInDetails}>
                                <span className={styles.checkInLabel}>
                                  GUESTS
                                </span>
                                <span
                                  className={`${styles.checkInAppliedText} ${styles.greyText} `}
                                >
                                  {item.guestsCount || 0} Adult(s) | 0 Child
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className={styles.deafultCard}>
                      <h3 className={styles.cardHeader}>Take Actions</h3>

                      <div className={styles.actionWrapper}>
                        {/* <div className={styles.actionButton}>
                      <span
                        className={`${styles.actionBtnIcon} material-symbols-outlined`}
                      >
                        upload
                      </span>
                      <span className={styles.actionButtonLabel}>
                        upload documents
                      </span>
                    </div> */}
                        <div
                          className={styles.actionButton}
                          onClick={() =>
                            window.open(
                              WAIVER_URL,
                              "_blank",
                              "noopener,noreferrer"
                            )
                          }
                        >
                          <span
                            className={`${styles.actionBtnIcon} material-symbols-outlined`}
                          >
                            receipt_long
                          </span>
                          <span className={styles.actionButtonLabel}>
                            Sign WAIVER
                          </span>
                        </div>
                        <div className={styles.actionButton}>
                          <span
                            className={`${styles.actionBtnIcon} material-symbols-outlined`}
                          >
                            receipt_long
                          </span>
                          <span className={styles.actionButtonLabel}>
                            print receipt
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.noteWrapper}>
                      <span
                        className={`${styles.noteIcon} material-symbols-outlined`}
                      >
                        lightbulb_2
                      </span>
                      <span className={styles.noteText}>Note</span>
                    </div>
                    <div className={styles.noteDescription}>
                      Lorem ipsum dolor sit amet consectetur. Quis nulla massa
                      enim nibh est magna. Lorem ipsum dolor sit amet
                      consectetur. Quis nulla massa enim nibh est magna.
                    </div>
                  </div>
                </div>
              </>
            )}
            {/* <div className={styles.paymentSideBar}> */}
            {/* <div className={styles.deafultCard}>
                  <div className={styles.paidWrapper}>
                    <h3 className={styles.paidHeader}>You have paid</h3>
                  </div>

                  <div className={styles.amountWraper}>
                    <div className={styles.depositeLabel}>Deposit Amount</div>
                    <div className={styles.depositeLabel}>
                      $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>
                </div> */}
            {/* <div className={styles.deafultCard}>
                  <div className={styles.paidWrapper}>
                    <h3 className={styles.paidHeader}>Balance to be paid</h3>
                  </div>

                  <div className={styles.amountWraper}>
                    <div className={styles.depositeLabel}>Full Amount</div>
                    <div className={styles.depositeLabel}>
                      $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>

                  <div
                    className={`${styles.amountWraper} ${styles.recievedAmountWrapper}`}
                  >
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      - Deposit Amount
                    </div>
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      - $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>

                  <div
                    className={`${styles.amountWraper} ${styles.balanceAmountWrapper}`}
                  >
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      Balance Amount
                    </div>
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      $0.00
                    </div>
                  </div>
                </div>

                <div className={styles.termsWrapper}>
                  <Checkbox
                    checked={allterms}
                    onChange={checkAllTerms}
                    label="I have read and accept the PERSONAL DECLARATION AND AGREEMENT, Cancellation Policy and Terms of Service"
                    labelClassName={styles.allterms}
                  />
                </div>

                <div className={styles.discountTxtWrapper}>
                  <div className={styles.discountTxt}>
                    Pay this amount by Nov 22, 2025 to avail Extra Discount!
                  </div>
                </div>

                <div className={styles.btnWrapper}>
                  <button className="ctaBtn ctaBtnFull">
                    <span className="ctaText">Pay Now</span>
                    <span className="ctaIconWrapper">
                      <span className="material-symbols-outlined ctIcon">
                        arrow_forward
                      </span>
                    </span>
                  </button>
                </div> */}
            {/* </div> */}
          </div>
        </div>
      </div>
      <ScenicFooterBlock />
    </div>
  );
};

export default function BookingConfirmation() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white defaultFontWrapper">
          <div className="flex items-center justify-center h-screen">
            Loading...
          </div>
        </div>
      }
    >
      <BookingConfirmationContent />
    </Suspense>
  );
}
