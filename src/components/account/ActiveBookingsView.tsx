"use client";

import Image from "next/image";
import CalendarSimpleIcon from "../icons/CalendarSimpleIcon";
import CTAButton from "../ui/CTAButton";
import styles from "./styles/ActiveBookingsView.module.scss";

export default function ActiveBookingsView() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <p className={styles["booking-id"]}>Booking ID: #2145638</p>

        {/* Progress Indicator */}
        <div className={styles["progress-indicator"]}>
          <span className={styles["progress-text"]}>Booking Confirmed</span>
          <div className={styles["progress-divider"]}></div>
          <span className={styles["progress-text-secondary"]}>
            Balance Payment Completed
          </span>
        </div>
      </div>

      {/* Main Booking Card and Payment Section */}
      <div className={styles["booking-row"]}>
        {/* Main Booking Card */}
        <div className={styles["booking-card"]}>
          <div className={styles["card-content"]}>
            {/* Image Collage */}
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
              <div className={styles["all-inclusive-badge"]}>ALL INCLUSIVE</div>
            </div>

            <div className={styles["content-section"]}>
              <h4 className={styles.title}>
                Trackside Bunk House, Blue Duplex D Cabin - D3, Polaris RZR
                4-Seater
              </h4>
              <p className={styles.subtitle}>
                <CalendarSimpleIcon width={16} height={16} />3 NIGHTS 4 DAYS
              </p>
              <div className={styles["check-in-out"]}>
                <div className={styles["check-in-out-item"]}>
                  <span className={styles["check-in-out-label"]}>CHECK IN</span>
                  <span className={styles["check-in-out-value"]}>
                    Fri, Nov 7, 2025 | 4:00 PM
                  </span>
                </div>
                <div className={styles["check-in-out-item"]}>
                  <span className={styles["check-in-out-label"]}>
                    CHECK OUT
                  </span>
                  <span className={styles["check-in-out-value"]}>
                    Tue, Nov 10, 2025 | 11:00 AM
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
                  <p className={styles["payment-label"]}>Deposit Amount</p>
                  <p className={styles["payment-amount"]}>$5,000.00</p>
                </div>
              </div>

              <div
                className={`${styles["payment-section"]} ${styles["payment-divider"]}`}
              >
                <h4 className={styles["payment-title"]}>Balance to be paid</h4>
                <div className={styles["payment-details-with-margin"]}>
                  <p className={styles["payment-label"]}>Balance Amount</p>
                  <p className={styles["payment-amount"]}>$10,232.00</p>
                </div>
                <button className={styles["pay-button"]}>
                  Pay Balance Due
                  <svg
                    className={styles["pay-button-icon"]}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className={styles.footer}>
        <button className={styles["view-button"]}>
          View Booking Details
          <svg
            className={styles["view-button-icon"]}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
