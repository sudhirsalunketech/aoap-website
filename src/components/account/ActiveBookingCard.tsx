"use client";

import Image from "next/image";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";

import { WHATS_INCLUDED_ITEMS } from "@/constants/booking";
import {
  cn,
  formatPaymentStatusLabel,
  getBookingStatusBadgeVariant,
  getBookingStatusHeading,
  getCurrencyFormat,
  getPaymentStatusBadgeVariant,
} from "@/lib/utils";

import type { FormattedBooking } from "@/services/bookingService";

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

type ActiveBookingCardProps = {
  booking: FormattedBooking;
  onViewBookingDetails?: (bookingIdentifier: string) => void;
};

export default function ActiveBookingCard({
  booking,
  onViewBookingDetails,
}: ActiveBookingCardProps) {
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

  const hasBalancePayment = !booking.isBalancePaid;
  const bookingStatusVariant = getBookingStatusBadgeVariant(booking.status);
  const paymentStatusLabel = formatPaymentStatusLabel({
    isBalancePaid: booking.isBalancePaid,
    balanceDue: booking.balanceDue,
  });
  const paymentStatusVariant = getPaymentStatusBadgeVariant({
    isBalancePaid: booking.isBalancePaid,
    balanceDue: booking.balanceDue,
  });

  return (
    <div className={styles.bookingWrapper}>
      <div className={styles.header}>
        <p className={styles["booking-id"]}>
          Booking ID:{" "}
          <span className={styles["booking-id-number"]}>
            #{booking.bookingCode}
          </span>
        </p>

        <div className={styles["progress-indicator"]}>
          <span
            className={cn(
              styles["progress-text"],
              styles[`statusBadge_${bookingStatusVariant}`]
            )}
          >
            {getBookingStatusHeading(booking.status)}
          </span>
          <div className={styles["progress-divider"]}></div>
          <span
            className={cn(
              styles.paymentStatusBadge,
              styles[`paymentStatusBadge_${paymentStatusVariant}`]
            )}
          >
            {paymentStatusLabel}
          </span>
        </div>
      </div>

      <div
        className={cn(
          styles["booking-row"],
          !hasBalancePayment && styles["booking-row-no-payment"]
        )}
      >
        <div className={styles["booking-card"]}>
          <div
            className={cn(
              overviewStyles.adventureCard,
              overviewStyles.adventureCardFull
            )}
          >
            <div className={overviewStyles.cardContent}>
              <div className={overviewStyles.imageCollage}>
                <div className={overviewStyles.imageGrid}>
                  {shouldUseThreeImageLayout ? (
                    <>
                      <div
                        className={cn(
                          overviewStyles.imageItem,
                          overviewStyles.imageItemFull
                        )}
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
                      className={cn(
                        overviewStyles.imageItem,
                        overviewStyles.imageItemSolo
                      )}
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
                  <div className="text-white font-semibold bg-brand-orange rounded-tr-2xl px-1 py-3 text-xs">
                    <p className="m-0 leading-none text-center">ALL</p>
                    <p className="m-0 leading-none text-center">INCLUSIVE</p>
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

                <div className={overviewStyles.includedSection}>
                  <p className={overviewStyles.includedTitle}>
                    What&apos;s included?
                  </p>
                  <div className={overviewStyles.includedTags}>
                    {WHATS_INCLUDED_ITEMS.map((item, index) => (
                      <span key={index} className={overviewStyles.includedTag}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {hasBalancePayment && (
          <div
            className={cn(styles["payment-column"], "flex w-full lg:w-auto")}
          >
            <div className={cn(styles["payment-card"], "w-full flex flex-col")}>
              <div
                className={cn(styles["payment-content"], "flex flex-col gap-4")}
              >
                <div className={cn(styles["payment-section"], "flex flex-col")}>
                  <h4 className={styles["payment-title"]}>You have paid</h4>
                  <div
                    className={cn(
                      styles["payment-details"],
                      "flex items-center justify-between gap-2 flex-wrap"
                    )}
                  >
                    <p className={styles["payment-label"]}>Deposit Amount</p>
                    <p className={styles["payment-amount-deposit"]}>
                      {getCurrencyFormat(booking.depositPaid)}
                    </p>
                  </div>
                </div>

                <div className={styles["payment-divider"]} />

                <div className={cn(styles["payment-section"], "flex flex-col")}>
                  <h4 className={styles["payment-title"]}>
                    Balance to be paid
                  </h4>
                  <div
                    className={cn(
                      styles["payment-details-with-margin"],
                      "flex items-center justify-between gap-2 flex-wrap"
                    )}
                  >
                    <p className={styles["payment-label-deposit"]}>
                      Balance Amount
                    </p>
                    <p className={styles["payment-amount"]}>
                      {getCurrencyFormat(booking.balanceDue)}
                    </p>
                  </div>
                  {booking.paymentUrl && (
                    <CTAButtonV2
                      text="Pay Balance Due"
                      variant="orange"
                      iconSrc="/images/svg/arrow-forward-white.svg"
                      className={styles["pay-balance-cta"]}
                      iconWrapperClassName={styles["pay-icon-wrapper"]}
                      onClick={() => {
                        window.location.href = booking.paymentUrl!;
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.bookingFooter}>
        <CTAButtonV2
          onClick={() =>
            onViewBookingDetails?.(
              booking.bookingCode?.trim() || String(booking.id)
            )
          }
          text="View Booking Details"
          variant="white"
          iconSrc="/images/svg/arrow-forward-white.svg"
          className={overviewStyles.viewBookingBtn}
          iconWrapperClassName={overviewStyles.viewBookingIconWrapper}
        />
      </div>
    </div>
  );
}
