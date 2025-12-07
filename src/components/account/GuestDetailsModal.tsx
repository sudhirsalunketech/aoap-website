"use client";

import styles from "./styles/BookingDetailsView.module.scss";

interface GuestDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingTitle: string;
  guestsCount: number;
}

export default function GuestDetailsModal({
  isOpen,
  onClose,
  bookingTitle,
  guestsCount,
}: GuestDetailsModalProps) {
  if (!isOpen) return null;

  return (
    <div className={styles["guest-modal-overlay"]} onClick={onClose}>
      <div
        className={styles["guest-modal"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["guest-modal-header"]}>
          <h2 className={styles["guest-modal-title"]}>
            Add Guest&apos;s Details
          </h2>
          <button className={styles["guest-modal-close"]} onClick={onClose}>
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className={styles["close-icon"]}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className={styles["guest-modal-booking-info"]}>
          <svg
            className={styles["house-icon"]}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <div>
            <p className={styles["guest-modal-booking-title"]}>
              {bookingTitle}
            </p>
            <div className={styles["guest-modal-booking-subtitle"]}>
              <svg
                className={styles["people-icon"]}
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
              <span>Booked for {guestsCount} Guests</span>
            </div>
          </div>
        </div>

        <div className={styles["guest-modal-grid"]}>
          {Array.from({ length: guestsCount }).map((_, index) => {
            const guestNumber = index + 1;
            const isFilled = guestNumber <= 2; // First 2 guests are filled
            return (
              <div key={guestNumber} className={styles["guest-card"]}>
                <h3 className={styles["guest-card-title"]}>
                  Guest {guestNumber}
                </h3>
                <p className={styles["guest-card-field"]}>
                  <strong>Name:</strong>{" "}
                  {isFilled
                    ? guestNumber === 1
                      ? "Adrian Capling"
                      : "Hannah Capling"
                    : ""}
                </p>
                <p className={styles["guest-card-field"]}>
                  <strong>Age:</strong>{" "}
                  {isFilled
                    ? guestNumber === 1
                      ? "34 years"
                      : "28 years"
                    : ""}
                </p>
                <p className={styles["guest-card-field"]}>
                  <strong>Phone:</strong>{" "}
                  {isFilled
                    ? guestNumber === 1
                      ? "+1 512-670-3358"
                      : "+1 512-670-3353"
                    : ""}
                </p>
                <p className={styles["guest-card-field"]}>
                  <strong>Email:</strong>{" "}
                  {isFilled
                    ? guestNumber === 1
                      ? "adriancapling@..."
                      : "hanahcapling@..."
                    : ""}
                </p>
                <button
                  className={
                    isFilled
                      ? styles["edit-details-button"]
                      : styles["add-details-button"]
                  }
                >
                  {isFilled ? "EDIT DETAILS" : "ADD DETAILS"}
                  <svg
                    className={
                      isFilled ? styles["edit-icon"] : styles["add-icon"]
                    }
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {isFilled ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    )}
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        <div className={styles["guest-modal-footer"]}>
          <button className={styles["save-all-button"]}>
            Save all Details
            <svg
              className={styles["save-arrow-icon"]}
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
  );
}
