"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";
import { WHATS_INCLUDED_ITEMS } from "@/constants/booking";
import { useActiveBookings } from "@/hooks/useActiveBookings";
import Image from "next/image";
import styles from "./styles/ActiveBookingsView.module.scss";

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

  // Empty state when there are no bookings returned from the API
  if (bookings.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles["booking-id"]}>
            No {type === "active" ? "Active" : "Past"} Bookings
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {bookings.map((booking) => {
        return (
          <div key={booking.id} className={styles.bookingWrapper}>
            {/* Header */}
            <div className={styles.header}>
              <p className={styles["booking-id"]}>
                Booking ID:{" "}
                <span className={styles["booking-id-number"]}>
                  #{booking.id}
                </span>
              </p>

              {/* Progress Indicator */}
              <div className={styles["progress-indicator"]}>
                <span className={styles["progress-text"]}>
                  Booking {booking.status}
                </span>
                <div className={styles["progress-divider"]}></div>
                <span className={styles["progress-text-secondary"]}>
                  {booking.paymentStatus}
                </span>
              </div>
            </div>

            {/* Main Booking Card and Payment Section */}
            <div className={styles["booking-row"]}>
              {/* Main Booking Card */}
              <div className={styles["booking-card"]}>
                <div className={styles["card-content"]}>
                  {/* Image Collage - reused from OverviewView */}
                  <div className={styles["image-collage"]}>
                    <div className={styles["image-grid"]}>
                      <div
                        className={`${styles["image-item"]} ${styles["image-item-full"]}`}
                      >
                        <Image
                          src="/images/0fe6784c31d28f5ebba85eb2d946e84d4f7ca4ac.jpg"
                          alt="Cabins"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className={styles["image-item"]}>
                        <Image
                          src="/images/32a9744bc25206764bc6430f01c74ea6a28c34ca.jpg"
                          alt="Blue Cabin"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className={styles["image-item"]}>
                        <Image
                          src="/images/2-seater-vehicle.png"
                          alt="Polaris RZR"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className={styles["all-inclusive-badge"]}>
                      ALL
                      <br />
                      INCLUSIVE
                    </div>
                  </div>

                  <div className={styles["content-section"]}>
                    <h4 className={styles.title}>{booking.title}</h4>
                    <p className={styles.subtitle}>
                      <CalendarDaysIcon width={16} height={16} />
                      {booking.nights} NIGHTS {booking.nights + 1} DAYS
                    </p>
                    <div className={styles["check-in-out"]}>
                      <div className={styles["check-in-out-item"]}>
                        <span className={styles["check-in-out-label"]}>
                          CHECK IN
                        </span>
                        <span className={styles["check-in-out-value"]}>
                          {booking.checkIn}
                        </span>
                      </div>
                      <div className={styles["check-in-out-item"]}>
                        <span className={styles["check-in-out-label"]}>
                          CHECK OUT
                        </span>
                        <span className={styles["check-in-out-value"]}>
                          {booking.checkOut}
                        </span>
                      </div>
                    </div>

                    {/* What's Included */}
                    <div className={styles["included-section"]}>
                      <p className={styles["included-title"]}>
                        What&apos;s included?
                      </p>
                      <div className={styles["included-tags"]}>
                        {WHATS_INCLUDED_ITEMS.map((item, index) => (
                          <span key={index} className={styles["included-tag"]}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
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
                      <h4 className={styles["payment-title"]}>You have paid</h4>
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
                      <div className="w-full flex justify-center">
                        <CTAButtonV2
                          text="Pay Balance Due"
                          variant="orange"
                          iconSrc="/images/svg/arrow-forward-white.svg"
                          className={`${styles["pay-button"]} ${styles["pay-cta-small"]} mt-2 w-fit!`}
                          iconWrapperClassName={`${styles["pay-icon-wrapper"]} ${styles["pay-cta-icon-small"]}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Divider above bottom CTA */}
            <div className="w-full border-t border-pale-gray my-8" />
            <div className="w-full flex justify-center">
              <CTAButtonV2
                onClick={() => onViewBookingDetails?.(String(booking.id))}
                text="View Booking Details"
                variant="white"
                iconSrc="/images/svg/book-your-section-image/arrow_forward.svg"
                className={`${styles["pay-button"]} ${styles["pay-cta-small"]} w-fit`}
                textClassName={styles["pay-button-text-orange"]}
                iconWrapperClassName={`${styles["pay-bottom-icon-wrapper"]} ${styles["pay-cta-icon-small"]}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
