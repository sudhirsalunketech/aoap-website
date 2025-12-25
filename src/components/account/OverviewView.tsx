"use client";

import Image from "next/image";
import CalendarDaysIcon from "../icons/CalendarDaysIcon";
import ClockIcon from "../icons/ClockIcon";
import WhatsAppIcon from "../icons/WhatsAppIcon";
import CTAButton from "../ui/CTAButton";
import styles from "./styles/OverviewView.module.scss";

interface OverviewViewProps {
  onViewBookingDetails?: () => void;
}

export default function OverviewView({
  onViewBookingDetails,
}: OverviewViewProps) {
  return (
    <div className={styles.container}>
      {/* Greeting Section */}
      <div className={styles.greetingSection}>
        <h2 className={styles.greetingTitle}>👋 Hello, Adrian</h2>
        <p className={styles.greetingSubtitle}>
          Your next adventure begins soon. Let&apos;s get everything ready!
        </p>
      </div>

      {/* Your Next Adventure Card */}
      <div className={styles.adventureCard}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Your Next Adventure</h3>
          <span className={styles.badge}>
            <ClockIcon width={16} height={16} />
            10 Days To Go
          </span>
        </div>

        <div className={styles.cardContent}>
          {/* Image Collage */}
          <div className={styles.imageCollage}>
            <div className={styles.imageGrid}>
              <div className={`${styles.imageItem} ${styles.imageItemFull}`}>
                <Image
                  src="/images/0fe6784c31d28f5ebba85eb2d946e84d4f7ca4ac.jpg"
                  alt="Cabins"
                  fill
                  className="object-cover"
                />
              </div>
              <div className={styles.imageItem}>
                <Image
                  src="/images/32a9744bc25206764bc6430f01c74ea6a28c34ca.jpg"
                  alt="Blue Cabin"
                  fill
                  className="object-cover"
                />
              </div>
              <div className={styles.imageItem}>
                <Image
                  src="/images/2-seater-vehicle.png"
                  alt="Polaris RZR"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className={styles.allInclusiveBadge}>ALL INCLUSIVE</div>
          </div>

          <div className={styles.contentSection}>
            <h4 className={styles.title}>
              Trackside Bunk House, Blue Duplex D Cabin - D3, Polaris RZR
              4-Seater
            </h4>
            <p className={styles.subtitle}>
              <CalendarDaysIcon width={9} height={9} />3 NIGHTS 4 DAYS
            </p>
            <div className={styles.checkInOut}>
              <div className={styles.checkInOutItem}>
                <span className={styles.checkInOutLabel}>CHECK IN</span>
                <span className={styles.checkInOutValue}>
                  Fri, Nov 7, 2025 | 4:00 PM
                </span>
              </div>
              <div className={styles.checkInOutItem}>
                <span className={styles.checkInOutLabel}>CHECK OUT</span>
                <span className={styles.checkInOutValue}>
                  Tue, Nov 10, 2025 | 11:00 AM
                </span>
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

            <CTAButton
              text="View Booking Details"
              bgColor="white"
              textColor="var(--brand-orange)"
              isMobile={false}
              onClick={() => {
                if (onViewBookingDetails) {
                  onViewBookingDetails();
                }
              }}
              icon={
                <Image
                  src="/images/svg/book-your-section-image/arrow_forward.svg"
                  alt="Arrow forward"
                  width={50}
                  height={12}
                  className="w-3 h-3 booking-arrow-animation"
                />
              }
              iconBackgroundColor="transparent"
              iconWrapperClassName={`${styles.bookingIconWrapper} booking-icon-wrapper transition-all duration-300 w-6 h-6`}
              className={`my-2 ${styles.ctaButtonViewBooking}`}
            />
          </div>
        </div>
      </div>

      {/* Your Pending Items Card */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarCard}>
          <h3 className={styles.sidebarTitle}>Your Pending Items</h3>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <span className={styles.listNumber}>1.</span>
              <span className={styles.listText}>Make Final Payment</span>
              <svg
                className={styles.listArrow}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </li>
            <li className={styles.listItem}>
              <span className={styles.listNumber}>2.</span>
              <span className={styles.listText}>Download and Sign Waiver</span>
              <svg
                className={styles.listArrow}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </li>
          </ul>
          <CTAButton
            text="Pay Balance"
            textColor="white"
            isMobile={false}
            icon={
              <Image
                src="/images/svg/book-your-section-image/arrow_forward.svg"
                alt="Arrow forward"
                width={40}
                height={12}
                className="w-3 h-3 booking-arrow-animation"
              />
            }
            iconBackgroundColor="transparent"
            iconWrapperClassName={`border border-white/40 booking-icon-wrapper transition-all duration-300 w-6 h-6`}
            className={`my-2 ${styles.ctaButtonDesktop}`}
          />
        </div>

        {/* Your Next Steps Card */}
        <div className={styles.sidebarCard}>
          <h3 className={styles.sidebarTitle}>Your Next Steps</h3>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <span className={styles.listNumber}>1.</span>
              <span className={styles.listText}>Update Guest Info</span>
              <svg
                className={styles.listArrow}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </li>
            <li className={styles.listItem}>
              <span className={styles.listNumber}>2.</span>
              <span className={styles.listText}>Download Booking Receipt</span>
              <svg
                className={styles.listArrow}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </li>
          </ul>
        </div>
      </div>

      {/* Help Center */}
      <div className={styles.helpCenter}>
        <h3 className={styles.helpCenterTitle}>Help Center</h3>
        <div className={styles.helpCenterGrid}>
          <a href="tel:+18886604620" className={styles.helpLink}>
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className={styles.helpLinkText}>
              Call us @+1 (888) 660-4620
            </span>
          </a>
          <a href="#" className={styles.helpLink}>
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className={styles.helpLinkText}>Write to us</span>
          </a>
          <a href="#" className={styles.helpLink}>
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span className={styles.helpLinkText}>Send an Update Request</span>
          </a>
          <a href="#" className={styles.helpLink}>
            <WhatsAppIcon
              className={`${styles.helpLinkIcon} ${styles.iconGreen}`}
            />
            <span className={styles.helpLinkText}>
              Chat with us on WhatsApp
            </span>
          </a>
          <a href="#" className={styles.helpLink}>
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className={styles.helpLinkText}>? FAQs</span>
          </a>
        </div>
      </div>
    </div>
  );
}
