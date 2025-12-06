import Image from "next/image";
import styles from "./styles/ActiveBookingsView.module.scss";

export default function ActiveBookingsView() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <p className={styles.bookingId}>Booking ID: #2145638</p>

        {/* Progress Indicator */}
        <div className={styles.progressIndicator}>
          <span className={styles.progressText}>Booking Confirmed</span>
          <div className={styles.progressDivider}></div>
          <span className={styles.progressTextSecondary}>
            Balance Payment Completed
          </span>
        </div>
      </div>

      {/* Main Booking Card */}
      <div className={styles.bookingCard}>
        <div className={styles.bookingGrid}>
          {/* Left: Image Collage */}
          <div className={styles.imageColumn}>
            <div className={styles.imageContainer}>
              <div className={styles.imageGrid}>
                {/* Top row - full width */}
                <div className={styles.imageTopRow}>
                  <Image
                    src="/images/0fe6784c31d28f5ebba85eb2d946e84d4f7ca4ac.jpg"
                    alt="Cabins"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Bottom row - two images side by side */}
                <div className={styles.imageBottomRow}>
                  <div className={styles.imageBottomItem}>
                    <Image
                      src="/images/32a9744bc25206764bc6430f01c74ea6a28c34ca.jpg"
                      alt="Blue Cabin"
                      fill
                      className="object-cover"
                    />
                    <div className={styles.allInclusiveBadge}>
                      ALL INCLUSIVE
                    </div>
                  </div>
                  <div className={styles.imageBottomItem}>
                    <Image
                      src="/images/2-seater-vehicle.png"
                      alt="Polaris RZR"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle: Booking Information */}
          <div className={styles.bookingInfoColumn}>
            <div className={styles.bookingInfo}>
              <h4 className={styles.bookingTitle}>
                Trackside Bunk House, Blue Duplex D Cabin - D3, Polaris RZR
                4-Seater
              </h4>
              <p className={styles.bookingDuration}>3 NIGHTS 4 DAYS</p>
              <div className={styles.checkInOut}>
                <div className={styles.checkInOutItem}>
                  <p className={styles.checkInOutLabel}>Check-in</p>
                  <p className={styles.checkInOutValue}>
                    Fri, Nov 7, 2025 | 4:00 PM
                  </p>
                </div>
                <div className={styles.checkInOutItem}>
                  <p className={styles.checkInOutLabel}>Check-out</p>
                  <p className={styles.checkInOutValue}>
                    Tue, Nov 10, 2025 | 11:00 AM
                  </p>
                </div>
              </div>

              {/* What's Included */}
              <div className={styles.includedSection}>
                <p className={styles.includedTitle}>What&apos;s included?</p>
                <div className={styles.includedTags}>
                  {[
                    "Food & Beverage",
                    "Accomodation",
                    "All Activities",
                    "Transportation",
                    "Adventure Planner",
                    "24 hours Support",
                  ].map((item, index) => (
                    <span key={index} className={styles.includedTag}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Payment Summary */}
          <div className={styles.paymentColumn}>
            <div className={styles.paymentCard}>
              <div className={styles.paymentContent}>
                <div className={styles.paymentSection}>
                  <h4 className={styles.paymentTitle}>You have paid</h4>
                  <div className={styles.paymentDetails}>
                    <p className={styles.paymentLabel}>Deposit Amount</p>
                    <p className={styles.paymentAmount}>$5,000.00</p>
                  </div>
                </div>

                <div
                  className={`${styles.paymentSection} ${styles.paymentDivider}`}
                >
                  <h4 className={styles.paymentTitle}>Balance to be paid</h4>
                  <div className={styles.paymentDetailsWithMargin}>
                    <p className={styles.paymentLabel}>Balance Amount</p>
                    <p className={styles.paymentAmount}>$10,232.00</p>
                  </div>
                  <button className={styles.payButton}>
                    Pay Balance Due
                    <svg
                      className={styles.payButtonIcon}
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
      </div>

      {/* Footer Button */}
      <div className={styles.footer}>
        <button className={styles.viewButton}>
          View Booking Details
          <svg
            className={styles.viewButtonIcon}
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
