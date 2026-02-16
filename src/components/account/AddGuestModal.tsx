"use client";

import { useState, FormEvent, useEffect } from "react";
import CTAButton from "../common/CTAButton";
import styles from "./styles/AddGuestModal.module.scss";

interface AddGuestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: {
    firstName: string;
    lastName: string;
    phoneCode: string;
    phoneNumber: string;
    dateOfBirth: string;
    emailAddress: string;
  }) => void;
  initialData?: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    dateOfBirth: string;
    emailAddress: string;
  } | null;
}

export default function AddGuestModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: AddGuestModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneCode: "+1",
    phoneNumber: "",
    dateOfBirth: "",
    emailAddress: "",
  });

  // Auto-populate form when editing
  useEffect(() => {
    if (initialData) {
      // Parse phone number to extract code and number
      const phoneMatch = initialData.phoneNumber.match(/^(\+\d+)\s*(.+)$/);
      const phoneCode = phoneMatch ? phoneMatch[1] : "+1";
      const phoneNumber = phoneMatch ? phoneMatch[2] : initialData.phoneNumber;

      setFormData({
        firstName: initialData.firstName,
        lastName: initialData.lastName,
        phoneCode,
        phoneNumber,
        dateOfBirth: initialData.dateOfBirth,
        emailAddress: initialData.emailAddress,
      });
    } else {
      // Reset form when adding new guest
      setFormData({
        firstName: "",
        lastName: "",
        phoneCode: "+1",
        phoneNumber: "",
        dateOfBirth: "",
        emailAddress: "",
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Reset form after submission
    setFormData({
      firstName: "",
      lastName: "",
      phoneCode: "+1",
      phoneNumber: "",
      dateOfBirth: "",
      emailAddress: "",
    });
  };

  if (!isOpen) return null;

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Overlay */}
      <div className={styles.overlay} onClick={onClose}>
        {/* Modal Content */}
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div className={styles.header}>
            <h2 className={styles.title}>
              {initialData ? "Edit" : "Add"} Guest&apos;s Details
            </h2>
            <button onClick={onClose} className={styles.closeButton}>
              <svg
                className={styles.closeIcon}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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

          {/* Form */}
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Two Column Layout */}
            <div className={styles.grid}>
              {/* Left Column */}
              <div className={styles.column}>
                {/* First Name */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    First Name <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        firstName: e.target.value,
                      })
                    }
                    required
                    className={styles.input}
                  />
                </div>

                {/* Phone No. */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Phone No. <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.phoneGroup}>
                    <div className={styles.phoneSelectWrapper}>
                      <select
                        value={formData.phoneCode}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phoneCode: e.target.value,
                          })
                        }
                        className={styles.select}
                      >
                        <option value="+1">+1</option>
                        {/* <option value="+44">+44</option>
                        <option value="+91">+91</option> */}
                      </select>
                      <div className={styles.selectIconWrapper}>
                        <svg
                          className={styles.selectIcon}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phoneNumber: e.target.value,
                        })
                      }
                      required
                      placeholder="512-670-3352"
                      className={styles.input}
                    />
                  </div>
                </div>

                {/* Date of Birth */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Date of Birth <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.dateInputWrapper}>
                    <input
                      type="text"
                      value={formData.dateOfBirth}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          dateOfBirth: e.target.value,
                        })
                      }
                      required
                      placeholder="10/24/1967"
                      className={`${styles.input} pr-10`}
                    />
                    <div className={styles.dateIconWrapper}>
                      <svg
                        className={styles.dateIcon}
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
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className={styles.column}>
                {/* Last Name */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Last Name <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    required
                    className={styles.input}
                  />
                </div>

                {/* Email Address */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Email Address <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.emailAddress}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emailAddress: e.target.value,
                      })
                    }
                    required
                    className={styles.input}
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className={styles.footer}>
              <CTAButton
                text="Save Guest Details"
                bgColor={styles.brandOrange}
                textColor={styles.white}
                iconBackgroundColor={styles.white}
                isMobile={false}
                icon={
                  <svg
                    className={styles.brandOrangeStroke}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                }
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
