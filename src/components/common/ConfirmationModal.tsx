"use client";

import { useEffect, useState } from "react";
import CTAButton from "./CTAButton";
import styles from "./styles/ConfirmationModal.module.scss";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  icon?: React.ReactNode;
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  icon,
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.message}>{message}</p>

        <div className={styles.actions}>
          <button onClick={onClose} className={styles.cancelButton}>
            {cancelLabel}
          </button>
          <CTAButton
            text={confirmLabel}
            bgColor={styles.errorRed}
            textColor={styles.white}
            isMobile={false}
            onClick={onConfirm}
            className={styles.ctaButtonOverride}
            icon={icon}
            iconBackgroundColor="white"
          />
        </div>
      </div>
    </div>
  );
}
