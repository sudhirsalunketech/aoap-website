"use client";

import Image from "next/image";
import CalendarSimpleIcon from "../icons/CalendarSimpleIcon";
import styles from "./styles/ActiveBookingsView.module.scss";
import CTAButton from "@/components/ui/CTAButton";
import { useMobile } from "@/hooks/useMobile";
import { useActiveBookings } from "@/hooks/useActiveBookings";
import CalendarDaysIcon from "../icons/CalendarDaysIcon";

interface ActiveBookingsViewProps {
  type?: "active" | "past";
}

export default function ActiveBookingsView({
  type = "active",
}: ActiveBookingsViewProps) {
  const { bookings, loading } = useActiveBookings(type);
  const isMobile = useMobile();

  if (loading) {
    return <div>Loading...</div>;
  }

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
                  Payment Status: {booking.paymentStatus}
                </span>
              </div>
            </div>

            {/* Main Booking Card and Payment Section */}
            <div className={styles["booking-row"]}>
              {/* Main Booking Card */}
              <div className={styles["booking-card"]}>
                <div className={styles["card-content"]}>
                  {/* Image Collage - simplified for now */}
                  <div className={styles["image-collage"]}>
                    <div className={styles["image-grid"]}>
                      <div
                        className={`${styles["image-item"]} ${styles["image-item-full"]}`}
                      >
                        {booking.image ? (
                          <Image
                            src={booking.image}
                            alt={booking.title || "Booking Image"}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200" />
                        )}
                      </div>
                      {/* Add more images if available */}
                    </div>
                    <div className={styles["all-inclusive-badge"]}>
                      ALL INCLUSIVE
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
                        {[
                          "Food & Beverage",
                          "Accomodation",
                          "All Activities",
                          "Transportation",
                          "Adventure Planner",
                          "24 hours Support",
                        ].map((item, index) => (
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
              <div className={styles["payment-column"]}>
                <div className={styles["payment-card"]}>
                  <div className={styles["payment-content"]}>
                    <div className={styles["payment-section"]}>
                      <h4 className={styles["payment-title"]}>You have paid</h4>
                      <div className={styles["payment-details"]}>
                        <p className={styles["payment-label"]}>
                          Deposit Amount
                        </p>
                        <p className={styles["payment-amount-deposit"]}>
                          ${booking.depositPaid}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`${styles["payment-section"]} ${styles["payment-divider"]}`}
                    >
                      <h4 className={styles["payment-title"]}>
                        Balance to be paid
                      </h4>
                      <div className={styles["payment-details-with-margin"]}>
                        <p className={styles["payment-label-deposit"]}>
                          Balance Amount
                        </p>
                        <p className={styles["payment-amount"]}>
                          ${booking.balanceDue}
                        </p>
                      </div>
                      <CTAButton
                        text="Pay Balance Due"
                        bgColor="var(--brand-orange)"
                        textColor="white"
                        isMobile={isMobile}
                        icon={
                          <svg
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            className={`w-3.5 h-3.5 ${styles["pay-arrow-animation"]} transition-colors duration-300`}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 12h14M12 5l7 7-7 7"
                            />
                          </svg>
                        }
                        iconBackgroundColor="transparent"
                        iconWrapperClassName={`border ${
                          styles["pay-icon-wrapper"]
                        } rounded-full transition-all duration-300 ${
                          isMobile ? "w-4 h-4" : "w-6 h-6"
                        } flex items-center justify-center`}
                        className={styles["pay-button"]}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Button - Per booking */}
            <div className={styles.footer}>
              <CTAButton
                text="View Booking Details"
                bgColor="white"
                textColor="var(--brand-orange)"
                isMobile={isMobile}
                icon={
                  <svg
                    width="11"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`w-3.5 h-3.5 ${styles["arrow-animation"]} transition-colors duration-300`}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                }
                iconBackgroundColor="transparent"
                iconWrapperClassName={`border ${
                  styles["icon-wrapper"]
                } rounded-full transition-all duration-300 ${
                  isMobile ? "w-4 h-4" : "w-6 h-6"
                } flex items-center justify-center`}
                className={styles["view-button"]}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
