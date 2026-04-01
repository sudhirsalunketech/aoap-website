"use client";

import styles from "@/styles/scss/Toast.module.scss";
import { useState } from "react";

export type ToastVariant = "success" | "error" | "warning";

interface CustomToastProps {
  title: string;
  message: string;
  variant: ToastVariant;
  onClose: () => void;
  durationMs?: number;
}

/**
 * CloseIcon - Custom close icon matching Figma design
 */
const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
  >
    <path
      d="M0.53125 0.530331L10.5312 10.5303"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M10.5312 0.530331L0.53125 10.5303"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

/**
 * CustomToast - A styled toast notification component
 *
 * @param title - The title text of the toast (e.g., "Success!", "Error!")
 * @param message - The description message
 * @param variant - Toast type: "success" | "error" | "warning"
 * @param onClose - Callback function to dismiss the toast
 */
export const CustomToast = ({
  title,
  message,
  variant,
  onClose,
  durationMs,
}: CustomToastProps) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className={`${styles.toastWrapper} ${styles[variant]}`}>
      <div className={styles.toastBorder} />
      <div className={styles.toastContent}>
        <div className={styles.toastTextContent}>
          <p className={styles.toastTitle}>{title}</p>
          <p className={styles.toastMessage}>{message}</p>
        </div>
        <button
          className={styles.toastCloseButton}
          onClick={() => {
            setIsVisible(false);
            onClose();
          }}
          aria-label="Close toast"
          type="button"
        >
          <CloseIcon />
        </button>
        {durationMs ? (
          <span
            className={styles.toastProgressLine}
            style={{ animationDuration: `${durationMs}ms` }}
            aria-hidden="true"
          />
        ) : null}
      </div>
    </div>
  );
};

export default CustomToast;
