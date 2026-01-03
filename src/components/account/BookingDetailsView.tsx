"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import GuestDetailsModal from "./GuestDetailsModal";
import styles from "./styles/BookingDetailsView.module.scss";
import { bookingService, FormattedBooking } from "@/services/bookingService";
import CTAButton from "@/components/ui/CTAButton";
import { useMobile } from "@/hooks/useMobile";
import LoadingSpinner from "@/components/common/LoadingSpinner";

interface BookingDetailsViewProps {
  onBack: () => void;
}

export default function BookingDetailsView({
  onBack,
}: BookingDetailsViewProps) {
  const [activeTab, setActiveTab] = useState<"stay" | "things">("stay");
  const [isGuestModalOpen, setIsGuestModalOpen] = useState(false);
  const [selectedBookingItem, setSelectedBookingItem] = useState<number | null>(
    null
  );
  const [bookings, setBookings] = useState<FormattedBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const isMobile = useMobile();

  const fetchBookings = async () => {
    setLoading(true);
    try {
      // Assuming we show the first active booking details.
      // In the future, this might need an ID pass or similar.
      const formattedBookings =
        await bookingService.getFormattedBookings("active");
      setBookings(formattedBookings);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading booking details..." />;
  }

  const bookingItems = bookings; // Directly use formatted items

  // ... rest of the component largely remains the same, but using the dynamic bookingItems
  // Note: The structure below assumes bookingItems is now populated from API

  return (
    <div className={styles.container}>
      {/* Header - Outside main content */}
      <div className={styles.header}>
        {/* Using the first booking's ID for display, or generic */}
        <p className={styles["booking-id"]}>Booking ID: #{bookings[0]?.id}</p>
        <button onClick={onBack} className={styles["back-button"]}>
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
      <div className={styles["main-layout"]}>
        <div className={styles["white-section"]}>
          <div className={styles.grid}>
            {/* Left Column - Booking Status & Info */}
            <div className={styles["left-column"]}>
              {/* Booking Status */}
              <div className={styles["section-block"]}>
                <h3 className={styles["card-title"]}>Booking Status</h3>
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
                        <span className={styles["status-text"]}>
                          Booking Confirmed
                        </span>
                      </div>
                    </div>
                    <div className={styles["status-right"]}>
                      <p className={styles["status-date"]}>
                        {/* Use dynamic date if available, or current date */}
                        Tuesday, Oct, 10 2025
                      </p>
                    </div>
                  </div>
                  <div className={styles["status-item"]}>
                    <div
                      className={`${styles["status-icon"]} ${styles["status-icon-pending"]}`}
                    >
                      <div className={styles["status-icon-inner"]}></div>
                    </div>
                    <span className={styles["status-label"]}>
                      To be updated
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking Info */}
              <div className={styles["section-block"]}>
                <h3 className={styles["card-title"]}>Booking Info</h3>
                <div className={styles["info-container"]}>
                  <div className={styles["info-field"]}>
                    <p className={styles["info-text"]}>
                      {/* Dynamic dates would go here */}
                      Fri, Nov 7 - Tue, Nov 10
                    </p>
                    <p className={styles["info-subtext"]}>3 Nights</p>
                  </div>
                  <div className={styles["info-field"]}>
                    <p className={styles["info-text-guests"]}>
                      For {bookings[0]?.totalGuests || 0} Guests
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Summary */}
            <div className={styles["right-column"]}>
              {/* Booking Summary */}
              <div className={styles["section-block"]}>
                <h3 className={styles["card-title"]}>Booking Summary</h3>
                <div className={styles["summary-container"]}>
                  {/* Reward Points */}
                  <div className={styles["reward-points"]}>
                    <span>
                      You have earned{" "}
                      <span className={styles["reward-text"]}>
                        1536.4 Reward points
                      </span>{" "}
                      on this booking.
                    </span>
                  </div>

                  {/* Financial Breakdown */}
                  <div className={styles["financial-breakdown"]}>
                    <div className={styles["financial-row"]}>
                      <span>Subtotal</span>
                      <span>$15,364.00</span>
                    </div>
                    <div
                      className={`${styles["financial-row"]} ${styles["financial-row-negative"]}`}
                    >
                      <span>Loyalty Points</span>
                      <span>-$32.00</span>
                    </div>
                    <div
                      className={`${styles["financial-row"]} ${styles["financial-row-negative"]}`}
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
                    </div>
                    <div className={styles["financial-total"]}>
                      <span>Total Amount</span>
                      <span>$15,232.00</span>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className={styles["payment-details"]}>
                    <div className={styles["payment-section"]}>
                      <p className={styles["payment-label"]}>You have paid</p>
                      <div className={styles["payment-section-inner"]}>
                        <p className={styles["payment-sub-label"]}>
                          Deposit Amount
                        </p>
                        <p className={styles["payment-amount"]}>$5,000.00</p>
                      </div>
                    </div>
                    <div
                      className={`${styles["payment-section"]} ${styles["payment-divider"]}`}
                    >
                      <p className={styles["payment-label"]}>
                        Remaining Balance
                      </p>
                      <div
                        className={styles["payment-section-inner-with-margin"]}
                      >
                        <p className={styles["payment-sub-label"]}>
                          Balance Due
                        </p>
                        <p className={styles["payment-amount"]}>$10,232.00</p>
                      </div>
                      <CTAButton
                        text="Pay Balance Due"
                        bgColor="#F5A039"
                        textColor="#FFFFFF"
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
          </div>
        </div>

        {/* Tabs - Full Width */}
        <div className={styles["tabs-container"]}>
          <div className={styles["tabs-header"]}>
            <button
              onClick={() => setActiveTab("stay")}
              className={`${styles["tab-button"]} ${activeTab === "stay" ? styles["tab-button-active"] : ""}`}
            >
              Stay Summary
            </button>
            <button
              onClick={() => setActiveTab("things")}
              className={`${styles["tab-button"]} ${activeTab === "things" ? styles["tab-button-active"] : ""}`}
            >
              Things to Know
            </button>
          </div>

          {/* Tab Content */}
          <div className={styles["tab-content"]}>
            {activeTab === "stay" && (
              <div className={styles["tab-content-list"]}>
                {bookingItems.length > 0 ? (
                  bookingItems.map((item, index) => (
                    <div key={item.id} className={styles["booking-item"]}>
                      {/* Left: Image */}
                      <div className={styles["booking-image-container"]}>
                        <div className={styles["booking-image"]}>
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                          <div className={styles["all-inclusive-badge"]}>
                            ALL INCLUSIVE
                          </div>
                        </div>
                      </div>

                      {/* Middle: Details */}
                      <div className={styles["booking-details"]}>
                        <div className={styles["booking-title-row"]}>
                          <h4 className={styles["booking-title"]}>
                            {item.title}
                          </h4>
                          {item.price && (
                            <p className={styles["price-text"]}>{item.price}</p>
                          )}
                        </div>
                        {item.guests ? (
                          <>
                            <div className={styles["booking-info"]}>
                              <svg
                                className={styles["booking-info-icon"]}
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
                            <div className={styles["booking-info"]}>
                              <svg
                                className={styles["booking-info-icon"]}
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
                            <div className={styles["booking-details-list"]}>
                              <p className={styles["booking-detail-label"]}>
                                CHECK IN:{" "}
                                <span
                                  className={styles["booking-detail-value"]}
                                >
                                  {item.checkIn}
                                </span>
                              </p>
                              <p className={styles["booking-detail-label"]}>
                                CHECK OUT:{" "}
                                <span
                                  className={styles["booking-detail-value"]}
                                >
                                  {item.checkOut}
                                </span>
                              </p>
                              <p className={styles["booking-detail-label"]}>
                                GUESTS:{" "}
                                <span
                                  className={styles["booking-detail-value"]}
                                >
                                  {item.adults} Adult(s) | {item.children} Child
                                </span>
                              </p>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className={styles["booking-quantity"]}>
                              <span className={styles["quantity-text"]}>
                                QTY: {item.quantity}
                              </span>
                            </div>
                            <div className={styles["booking-info"]}>
                              <svg
                                className={styles["booking-info-icon"]}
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

                      {/* Right: Action */}
                      {item.price && (
                        <div className={styles["booking-price"]}>
                          <div className={styles["price-actions"]}>
                            <button
                              className={styles["add-guest-button"]}
                              onClick={() => {
                                setSelectedBookingItem(index);
                                setIsGuestModalOpen(true);
                              }}
                            >
                              <svg
                                className={styles["add-guest-icon"]}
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
                            <p className={styles["guests-added"]}>
                              {item.guestsAdded}/{item.totalGuests} Guests Added
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className={styles["empty-tab-content"]}>
                    <p className={styles["empty-tab-text"]}>
                      No bookings found.
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "things" && (
              <div className={styles["empty-tab-content"]}>
                <p className={styles["empty-tab-text"]}>
                  Things to Know content will be displayed here
                </p>
              </div>
            )}
          </div>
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
        />
      )}
    </div>
  );
}
