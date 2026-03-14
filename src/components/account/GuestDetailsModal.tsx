"use client";

import PhoneInput from "@/components/common/form-fields/PhoneInput";
import { ChangeEvent, Fragment, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "../../styles/scss/GuestDetailsModal.module.scss";
interface GuestDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingTitle: string;
  guestsCount: number;
}

interface GuestFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phoneCode: string;
  phone: string;
  email: string;
}

const EMPTY_GUEST_FORM: GuestFormData = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  phoneCode: "+1",
  phone: "",
  email: "",
};

export default function GuestDetailsModal({
  isOpen,
  onClose,
  bookingTitle,
  guestsCount,
}: GuestDetailsModalProps) {
  const [mounted, setMounted] = useState(false);
  const [activeGuestNumber, setActiveGuestNumber] = useState<number | null>(
    null
  );
  const [guestForm, setGuestForm] = useState<GuestFormData>(EMPTY_GUEST_FORM);
  const [cardsPerRow, setCardsPerRow] = useState(1);

  const [guestDetails, setGuestDetails] = useState<(GuestFormData | null)[]>([
    {
      firstName: "Adrian",
      lastName: "Capling",
      dateOfBirth: "1990-01-01",
      phoneCode: "+1",
      phone: "512-670-3358",
      email: "adriancapling@gmail.com",
    },
    {
      firstName: "Hannah",
      lastName: "Capling",
      dateOfBirth: "1996-01-01",
      phoneCode: "+1",
      phone: "512-670-3353",
      email: "hanahcapling@gmail.com",
    },
  ]);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    setGuestDetails((prev) => {
      if (prev.length === guestsCount) return prev;
      if (guestsCount <= prev.length) return prev.slice(0, guestsCount);
      return [
        ...prev,
        ...Array.from({ length: guestsCount - prev.length }, () => null),
      ];
    });
  }, [guestsCount]);

  useEffect(() => {
    if (!mounted || !isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted, isOpen]);

  useEffect(() => {
    if (!mounted || !isOpen) return;

    const gridElement = document.getElementById("guest-modal-grid");
    if (!gridElement) return;

    const updateColumns = () => {
      const templateColumns = window
        .getComputedStyle(gridElement)
        .gridTemplateColumns.split(" ")
        .filter(Boolean);
      setCardsPerRow(Math.max(1, templateColumns.length));
    };

    updateColumns();
    const resizeObserver = new ResizeObserver(updateColumns);
    resizeObserver.observe(gridElement);
    window.addEventListener("resize", updateColumns);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateColumns);
    };
  }, [mounted, isOpen]);

  if (!isOpen || !mounted) return null;

  const handleGuestFieldChange =
    (field: keyof GuestFormData) => (event: ChangeEvent<HTMLInputElement>) => {
      setGuestForm((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const calculateAge = (dateOfBirth: string) => {
    if (!dateOfBirth) return "";
    const dob = new Date(dateOfBirth);
    const now = new Date();
    let age = now.getFullYear() - dob.getFullYear();
    const monthDiff = now.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
      age -= 1;
    }
    return `${age} years`;
  };

  const activeGuestLabel = activeGuestNumber
    ? `Guest ${activeGuestNumber}`
    : "";
  const insertEditorAfterIndex = activeGuestNumber
    ? Math.min(
        guestsCount - 1,
        Math.ceil(activeGuestNumber / cardsPerRow) * cardsPerRow - 1
      )
    : -1;
  const activeColumnIndex = activeGuestNumber
    ? (activeGuestNumber - 1) % cardsPerRow
    : 0;
  const pointerLeftPercent = ((activeColumnIndex + 0.5) / cardsPerRow) * 100;

  const openGuestEditor = (guestNumber: number) => {
    const detail = guestDetails[guestNumber - 1];
    setActiveGuestNumber(guestNumber);
    setGuestForm(detail ?? EMPTY_GUEST_FORM);
  };

  const handleSaveGuest = () => {
    if (!activeGuestNumber) return;

    setGuestDetails((prev) => {
      const updated = [...prev];
      updated[activeGuestNumber - 1] = guestForm;
      return updated;
    });
    setActiveGuestNumber(null);
  };

  const handleClearGuestForm = () => {
    setGuestForm(EMPTY_GUEST_FORM);
  };

  return createPortal(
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

        <div id="guest-modal-grid" className={styles["guest-modal-grid"]}>
          {Array.from({ length: guestsCount }).map((_, index) => {
            const guestNumber = index + 1;
            const detail = guestDetails[index];
            const isFilled = Boolean(detail);
            const fullName = detail
              ? `${detail.firstName} ${detail.lastName}`.trim()
              : "";
            return (
              <Fragment key={guestNumber}>
                <div
                  key={`card-${guestNumber}`}
                  className={`${styles["guest-card"]} ${
                    activeGuestNumber === guestNumber
                      ? styles["guest-card-active"]
                      : ""
                  }`}
                >
                  <h3 className={styles["guest-card-title"]}>
                    Guest {guestNumber}
                  </h3>
                  <p className={styles["guest-card-field"]}>
                    <strong>Name:</strong> {isFilled ? fullName : ""}
                  </p>
                  <p className={styles["guest-card-field"]}>
                    <strong>Age:</strong>{" "}
                    {isFilled ? calculateAge(detail?.dateOfBirth || "") : ""}
                  </p>
                  <p className={styles["guest-card-field"]}>
                    <strong>Phone:</strong>{" "}
                    {isFilled ? `${detail?.phoneCode} ${detail?.phone}` : ""}
                  </p>
                  <p className={styles["guest-card-field"]}>
                    <strong>Email:</strong> {isFilled ? detail?.email : ""}
                  </p>
                  <button
                    type="button"
                    onClick={() => openGuestEditor(guestNumber)}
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

                {activeGuestNumber && index === insertEditorAfterIndex && (
                  <div
                    key={`editor-${guestNumber}`}
                    className={styles["guest-editor-inline"]}
                    style={
                      {
                        "--guest-editor-pointer-left": `${pointerLeftPercent}%`,
                      } as Record<string, string>
                    }
                  >
                    <div className={styles["guest-editor-wrap"]}>
                      <div className={styles["guest-editor-pointer"]} />
                      <div className={styles["guest-editor"]}>
                        <button
                          type="button"
                          onClick={() => setActiveGuestNumber(null)}
                          className={styles["guest-editor-close"]}
                          aria-label="Close guest editor"
                        >
                          <svg
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            className={styles["guest-editor-close-icon"]}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                        <div className={styles["guest-editor-mobile-actions"]}>
                          <button
                            type="button"
                            className={`${styles["guest-editor-mobile-action-button"]} ${styles["guest-editor-mobile-action-button-active"]}`}
                          >
                            Add New Guest
                          </button>
                          <button
                            type="button"
                            className={
                              styles["guest-editor-mobile-action-button"]
                            }
                          >
                            Open Saved Guest List
                          </button>
                        </div>
                        <div className={styles["guest-editor-grid"]}>
                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              First Name <span>*</span>
                            </label>
                            <input
                              value={guestForm.firstName}
                              onChange={handleGuestFieldChange("firstName")}
                              className={styles["guest-editor-input"]}
                              placeholder="Enter First Name"
                            />
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Last Name <span>*</span>
                            </label>
                            <input
                              value={guestForm.lastName}
                              onChange={handleGuestFieldChange("lastName")}
                              className={styles["guest-editor-input"]}
                              placeholder="Enter Last Name"
                            />
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Date of Birth <span>*</span>
                            </label>
                            <input
                              type="date"
                              value={guestForm.dateOfBirth}
                              onChange={handleGuestFieldChange("dateOfBirth")}
                              className={styles["guest-editor-input"]}
                            />
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <PhoneInput
                              label="Phone No."
                              required
                              countryCode={guestForm.phoneCode}
                              onCountryCodeChange={(value) =>
                                setGuestForm((prev) => ({
                                  ...prev,
                                  phoneCode: value,
                                }))
                              }
                              value={guestForm.phone}
                              onChange={handleGuestFieldChange("phone")}
                              placeholder="512-670-3352"
                              formGroupClassName={
                                styles["guest-editor-phone-group"]
                              }
                              labelClassName={styles["guest-editor-label"]}
                              inputWrapperClassName={
                                styles["guest-editor-phone-wrapper"]
                              }
                              countrySelectClassName={
                                styles["guest-editor-phone-select"]
                              }
                              dividerClassName={
                                styles["guest-editor-phone-divider"]
                              }
                              inputClassName={
                                styles["guest-editor-phone-input"]
                              }
                            />
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Email Address <span>*</span>
                            </label>
                            <input
                              value={guestForm.email}
                              onChange={handleGuestFieldChange("email")}
                              className={styles["guest-editor-input"]}
                              placeholder="dcap@gmail.com"
                            />
                          </div>
                        </div>
                        <div className={styles["guest-editor-actions"]}>
                          <button
                            type="button"
                            onClick={handleClearGuestForm}
                            className={styles["guest-editor-clear"]}
                          >
                            Clear all
                          </button>
                          <button
                            type="button"
                            onClick={handleSaveGuest}
                            className={styles["guest-editor-save"]}
                          >
                            Save {activeGuestLabel} Details
                            <span className={styles["guest-editor-save-icon"]}>
                              +
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>

        {!activeGuestNumber && (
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
        )}
      </div>
    </div>,
    document.body
  );
}
