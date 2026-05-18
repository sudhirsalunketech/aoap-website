"use client";

import EmptyState from "@/components/account/EmptyState";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";
import { WHATS_INCLUDED_ITEMS } from "@/constants/booking";
import { useActiveBookings } from "@/hooks/useActiveBookings";
import { cn } from "@/lib/utils";
import Image from "next/image";
import styles from "./styles/ActiveBookingsView.module.scss";
import overviewStyles from "./styles/OverviewView.module.scss";

const FALLBACK_BOOKING_IMAGE = "/images/2-seater-vehicle.png";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getItemImage = (item: unknown): string => {
  if (!isRecord(item)) return "";

  const imageUrl =
    typeof item.imageUrl === "string" ? item.imageUrl.trim() : "";
  if (imageUrl) return imageUrl;

  const imageUrls = item.imageUrls;
  if (Array.isArray(imageUrls)) {
    const firstValidImage = imageUrls.find(
      (img) => typeof img === "string" && img.trim().length > 0
    );
    if (typeof firstValidImage === "string") return firstValidImage.trim();
  }

  return "";
};

const formatDurationText = (nights: number, days?: number) => {
  const safeDays = typeof days === "number" ? days : nights + 1;
  return `${nights} NIGHT${nights > 1 ? "S" : ""} ${safeDays} DAY${
    safeDays > 1 ? "S" : ""
  }`;
};

interface ActiveBookingsViewProps {
  type?: "active" | "past";
  onViewBookingDetails?: (bookingIdentifier: string) => void;
}

export default function ActiveBookingsView({
  type = "active",
  onViewBookingDetails,
}: ActiveBookingsViewProps) {
  const { bookings, loading } = useActiveBookings(type);

  if (loading) {
    return (
      <LoadingSpinner
        message={`Loading ${type === "active" ? "active" : "past"} bookings...`}
      />
    );
  }

  // ✅ EMPTY STATE FULL SCREEN (NO OTHER UI)
  if (bookings.length === 0) {
    return (
      <EmptyState
        imageSrc="/images/account/Booking.gif"
        title="You haven’t planned your trip yet."
        subtitle="Once you make a booking, it will appear here in your account."
        ctaText="Book Now"
        onClick={() => {
          window.location.href = "/";
        }}
      />
    );
  }

  return (
    <div className={styles.container}>
      {bookings.map((booking) => {
        const apiImages = (booking.items ?? [])
          .map((item) => getItemImage(item))
          .filter((image): image is string => Boolean(image));
        const bookingImages =
          apiImages.length >= 3
            ? apiImages.slice(0, 3)
            : apiImages.length >= 1
              ? [apiImages[0]]
              : [FALLBACK_BOOKING_IMAGE];

        const shouldUseThreeImageLayout = bookingImages.length >= 3;

        const hasBalancePayment =
          booking.balanceDue > 0 &&
          booking.paymentStatus?.toLowerCase() === "balance due";

        return (
          <div key={booking.id} className={styles.bookingWrapper}>
            {/* Header */}
            <div className={styles.header}>
              <p className={styles["booking-id"]}>
                Booking ID:{" "}
                <span className={styles["booking-id-number"]}>
                  #{booking.bookingCode}
                </span>
              </p>

              {/* Progress Indicator */}
              <div className={styles["progress-indicator"]}>
                <span className={styles["progress-text"]}>
                  Booking {booking.status}
                </span>
                <div className={styles["progress-divider"]}></div>
                <span
                  className={cn(
                    styles.paymentStatusBadge,
                    booking.paymentStatus?.toLowerCase() === "paid" &&
                      styles.paymentStatusPaid,
                    booking.paymentStatus?.toLowerCase() === "balance due" &&
                      styles.paymentStatusBalance,
                    !["paid", "balance due"].includes(
                      booking.paymentStatus?.toLowerCase() ?? ""
                    ) && styles.paymentStatusNeutral
                  )}
                >
                  {booking.paymentStatus}
                </span>
              </div>
            </div>

            {/* Main Booking Card and Payment Section */}
            <div
              className={`${styles["booking-row"]} ${
                !hasBalancePayment ? styles["booking-row-no-payment"] : ""
              }`}
            >
              {/* Main Booking Card */}
              <div className={styles["booking-card"]}>
                <div
                  className={`${overviewStyles.adventureCard} ${
                    overviewStyles.adventureCardFull
                  }`}
                >
                  <div className={overviewStyles.cardContent}>
                    {/* Image Collage */}
                    <div className={overviewStyles.imageCollage}>
                      <div className={overviewStyles.imageGrid}>
                        {shouldUseThreeImageLayout ? (
                          <>
                            <div
                              className={`${overviewStyles.imageItem} ${overviewStyles.imageItemFull}`}
                            >
                              <Image
                                src={bookingImages[0]}
                                alt="Cabins"
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className={overviewStyles.imageItem}>
                              <Image
                                src={bookingImages[1]}
                                alt="Blue Cabin"
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className={overviewStyles.imageItem}>
                              <Image
                                src={bookingImages[2]}
                                alt="Polaris RZR"
                                fill
                                className="object-cover"
                              />
                            </div>
                          </>
                        ) : (
                          <div
                            className={`${overviewStyles.imageItem} ${overviewStyles.imageItemSolo}`}
                          >
                            <Image
                              src={bookingImages[0]}
                              alt="Upcoming booking"
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                      </div>
                      <div className="absolute bottom-0 left-0 z-10 hidden md:block">
                        <div className="text-white font-semibold bg-brand-orange rounded-tr-[1.25rem] px-1 py-3 text-xs">
                          <p className="m-0 leading-none text-center">ALL</p>
                          <p className="m-0 leading-none text-center">
                            INCLUSIVE
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className={overviewStyles.contentSection}>
                      <h4 className={overviewStyles.title}>{booking.title}</h4>
                      <p className={overviewStyles.subtitle}>
                        <CalendarDaysIcon width={8} height={8} />
                        {formatDurationText(booking.nights, booking.days)}
                      </p>

                      <div className={overviewStyles.checkInOut}>
                        <div className={overviewStyles.checkInOutItem}>
                          <span className={overviewStyles.checkInOutLabel}>
                            CHECK IN
                          </span>
                          <span className={overviewStyles.checkInOutValue}>
                            {booking.checkIn}
                          </span>
                        </div>
                        <div className={overviewStyles.checkInOutItem}>
                          <span className={overviewStyles.checkInOutLabel}>
                            CHECK OUT
                          </span>
                          <span className={overviewStyles.checkInOutValue}>
                            {booking.checkOut}
                          </span>
                        </div>
                      </div>

                      {/* What's Included */}
                      <div className={overviewStyles.includedSection}>
                        <p className={overviewStyles.includedTitle}>
                          What&apos;s included?
                        </p>
                        <div className={overviewStyles.includedTags}>
                          {WHATS_INCLUDED_ITEMS.map((item, index) => (
                            <span
                              key={index}
                              className={overviewStyles.includedTag}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
              {hasBalancePayment && (
                <div
                  className={`${styles["payment-column"]} flex w-full lg:w-auto`}
                >
                  <div
                    className={`${styles["payment-card"]} w-full flex flex-col`}
                  >
                    <div
                      className={`${styles["payment-content"]} flex flex-col gap-4`}
                    >
                      <div
                        className={`${styles["payment-section"]} flex flex-col`}
                      >
                        <h4 className={styles["payment-title"]}>
                          You have paid
                        </h4>
                        <div
                          className={`${styles["payment-details"]} flex items-center justify-between gap-2 flex-wrap`}
                        >
                          <p className={styles["payment-label"]}>
                            Deposit Amount
                          </p>
                          <p className={styles["payment-amount-deposit"]}>
                            ${booking.depositPaid}
                          </p>
                        </div>
                      </div>

                      {/* Center divider between "You have paid" and "Balance to be paid" */}
                      <div className={styles["payment-divider"]} />

                      <div
                        className={`${styles["payment-section"]} flex flex-col`}
                      >
                        <h4 className={styles["payment-title"]}>
                          Balance to be paid
                        </h4>
                        <div
                          className={`${styles["payment-details-with-margin"]} flex items-center justify-between gap-2 flex-wrap`}
                        >
                          <p className={styles["payment-label-deposit"]}>
                            Balance Amount
                          </p>
                          <p className={styles["payment-amount"]}>
                            ${booking.balanceDue}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="w-full border-t border-pale-gray" />
            <div className="w-full flex justify-center">
              <CTAButtonV2
                onClick={() => onViewBookingDetails?.(String(booking.id))}
                text="View Booking Details"
                variant="white"
                iconSrc="/images/svg/arrow-forward-white.svg"
                className={`${overviewStyles.viewBookingBtn} mt-4`}
                iconWrapperClassName={overviewStyles.viewBookingIconWrapper}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
