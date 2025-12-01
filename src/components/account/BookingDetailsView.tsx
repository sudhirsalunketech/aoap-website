"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./styles/BookingDetailsView.module.scss";

interface BookingDetailsViewProps {
  onBack: () => void;
}

export default function BookingDetailsView({
  onBack,
}: BookingDetailsViewProps) {
  const [activeTab, setActiveTab] = useState<"stay" | "things">("stay");

  const bookingItems = [
    {
      id: 1,
      title: "Trackside Bunk House",
      image: "/images/0fe6784c31d28f5ebba85eb2d946e84d4f7ca4ac.jpg",
      guests: 12,
      nights: 3,
      days: 4,
      checkIn: "Fri, Nov 7, 2025 | 4:00 PM",
      checkOut: "Tue, Nov 10, 2025 | 11:00 AM",
      adults: 12,
      children: 0,
      price: "$6,669.00",
      guestsAdded: 0,
      totalGuests: 12,
    },
    {
      id: 2,
      title: "Trackside Bunk House",
      image: "/images/32a9744bc25206764bc6430f01c74ea6a28c34ca.jpg",
      guests: 12,
      nights: 3,
      days: 4,
      checkIn: "Fri, Nov 7, 2025 | 4:00 PM",
      checkOut: "Tue, Nov 10, 2025 | 11:00 AM",
      adults: 12,
      children: 0,
      price: "$6,669.00",
      guestsAdded: 0,
      totalGuests: 12,
    },
    {
      id: 3,
      title: "Polaris RZR 4-Seater",
      image: "/images/2-seater-vehicle.png",
      quantity: 4,
      nights: 3,
      days: 4,
      price: null,
    },
  ];

  return (
    <div className={styles.container}>
      {/* Header - Outside main content */}
      <div className={styles.header}>
        <p className={styles.bookingId}>Booking ID: #2145638</p>
        <button onClick={onBack} className={styles.backButton}>
          <svg
            className={styles.backButtonIcon}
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
      <div className={styles.mainLayout}>
        <div className={styles.grid}>
          {/* Left Column - Booking Status & Info */}
          <div className={styles.leftColumn}>
            {/* Booking Status */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Booking Status</h3>
              <div className={styles.statusContainer}>
                <div className={styles.statusItem}>
                  <div className={styles.statusLeft}>
                    <div
                      className={`${styles.statusIcon} ${styles.statusIconConfirmed}`}
                    >
                      <svg
                        className={styles.statusIconSvg}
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
                    <div className={styles.statusTextContainer}>
                      <span className={styles.statusText}>
                        Booking Confirmed
                      </span>
                    </div>
                  </div>
                  <div className={styles.statusRight}>
                    <p className={styles.statusDate}>Tuesday, Oct, 10 2025</p>
                    <p className={styles.statusNote}>To be updated</p>
                  </div>
                </div>
                <div className={styles.statusItem}>
                  <div
                    className={`${styles.statusIcon} ${styles.statusIconPending}`}
                  >
                    <div className={styles.statusIconInner}></div>
                  </div>
                  <span className={styles.statusLabel}>Balance Due Paid</span>
                </div>
              </div>
            </div>

            {/* Booking Info */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Booking Info</h3>
              <div className={styles.infoContainer}>
                <div className={styles.infoField}>
                  <p className={styles.infoText}>Fri, Nov 7 - Tue, Nov 10</p>
                  <p className={styles.infoSubtext}>3 Nights</p>
                </div>
                <div className={styles.infoField}>
                  <p className={styles.infoText}>For 16 Guests</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Summary */}
          <div className={styles.rightColumn}>
            {/* Booking Summary */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Booking Summary</h3>
              <div className={styles.summaryContainer}>
                {/* Reward Points */}
                <div className={styles.rewardPoints}>
                  <svg
                    className={styles.rewardIcon}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span>
                    You have earned{" "}
                    <span className={styles.rewardText}>
                      1536.4 Reward points
                    </span>{" "}
                    on this booking.
                  </span>
                </div>

                {/* Financial Breakdown */}
                <div className={styles.financialBreakdown}>
                  <div className={styles.financialRow}>
                    <span>Subtotal</span>
                    <span>$15,364.00</span>
                  </div>
                  <div
                    className={`${styles.financialRow} ${styles.financialRowNegative}`}
                  >
                    <span>Loyalty Points</span>
                    <span>-$32.00</span>
                  </div>
                  <div
                    className={`${styles.financialRow} ${styles.financialRowNegative}`}
                  >
                    <span>Promo Code Discount</span>
                    <span>-$100.00</span>
                  </div>
                  <div className={styles.financialTotal}>
                    <span>Total Amount</span>
                    <span>$15,232.00</span>
                  </div>
                </div>

                {/* Payment Details */}
                <div className={styles.paymentDetails}>
                  <div className={styles.paymentSection}>
                    <p className={styles.paymentLabel}>You have paid</p>
                    <div className={styles.paymentSectionInner}>
                      <p className={styles.paymentSubLabel}>Deposit Amount</p>
                      <p className={styles.paymentAmount}>$5,000.00</p>
                    </div>
                  </div>
                  <div
                    className={`${styles.paymentSection} ${styles.paymentDivider}`}
                  >
                    <p className={styles.paymentLabel}>Remaining Balance</p>
                    <div className={styles.paymentSectionInnerWithMargin}>
                      <p className={styles.paymentSubLabel}>Balance Due</p>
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

        {/* Tabs - Full Width */}
        <div className={styles.tabsContainer}>
          <div className={styles.tabsHeader}>
            <button
              onClick={() => setActiveTab("stay")}
              className={`${styles.tabButton} ${activeTab === "stay" ? styles.tabButtonActive : ""}`}
            >
              Stay Summary
            </button>
            <button
              onClick={() => setActiveTab("things")}
              className={`${styles.tabButton} ${activeTab === "things" ? styles.tabButtonActive : ""}`}
            >
              Things to Know
            </button>
          </div>

          {/* Tab Content */}
          <div className={styles.tabContent}>
            {activeTab === "stay" && (
              <div className={styles.tabContentList}>
                {bookingItems.map((item) => (
                  <div key={item.id} className={styles.bookingItem}>
                    {/* Left: Image */}
                    <div className={styles.bookingImageContainer}>
                      <div className={styles.bookingImage}>
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                        <div className={styles.allInclusiveBadge}>
                          ALL INCLUSIVE
                        </div>
                      </div>
                    </div>

                    {/* Middle: Details */}
                    <div className={styles.bookingDetails}>
                      <h4 className={styles.bookingTitle}>{item.title}</h4>
                      {item.guests ? (
                        <>
                          <div className={styles.bookingInfo}>
                            <svg
                              className={styles.bookingInfoIcon}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                              />
                            </svg>
                            <span>Booked for {item.guests} Guests</span>
                          </div>
                          <div className={styles.bookingInfo}>
                            <svg
                              className={styles.bookingInfoIcon}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <span>
                              {item.nights} NIGHTS {item.days} DAYS
                            </span>
                          </div>
                          <div className={styles.bookingDetailsList}>
                            <p className={styles.bookingDetailLabel}>
                              CHECK IN:{" "}
                              <span className={styles.bookingDetailValue}>
                                {item.checkIn}
                              </span>
                            </p>
                            <p className={styles.bookingDetailLabel}>
                              CHECK OUT:{" "}
                              <span className={styles.bookingDetailValue}>
                                {item.checkOut}
                              </span>
                            </p>
                            <p className={styles.bookingDetailLabel}>
                              GUESTS:{" "}
                              <span className={styles.bookingDetailValue}>
                                {item.adults} Adult(s) | {item.children} Child
                              </span>
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className={styles.bookingQuantity}>
                            <span className={styles.quantityText}>
                              QTY: {item.quantity}
                            </span>
                          </div>
                          <div className={styles.bookingInfo}>
                            <svg
                              className={styles.bookingInfoIcon}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <span>
                              {item.nights} NIGHTS {item.days} DAYS
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Right: Price & Action */}
                    {item.price && (
                      <div className={styles.bookingPrice}>
                        <div>
                          <p className={styles.priceText}>{item.price}</p>
                        </div>
                        <div className={styles.priceActions}>
                          <button className={styles.addGuestButton}>
                            <svg
                              className={styles.addGuestIcon}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                              />
                            </svg>
                            Add Guest Details
                          </button>
                          <p className={styles.guestsAdded}>
                            {item.guestsAdded}/{item.totalGuests} Guests Added
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "things" && (
              <div className={styles.emptyTabContent}>
                <p className={styles.emptyTabText}>
                  Things to Know content will be displayed here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
