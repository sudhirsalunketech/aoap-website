"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import styles from "./MobileBookingPopup.module.scss";

export type MobileBookingPopupProps = {
  isOpen: boolean;
  isNavigating: boolean;
  onClose: () => void;
  children: React.ReactNode;
  onCheckAvailability: () => void;
  isCheckAvailabilityDisabled?: boolean;
};

export default function MobileBookingPopup({
  isOpen,
  onClose,
  children,
  isNavigating = false,
  onCheckAvailability,
  isCheckAvailabilityDisabled = false,
}: MobileBookingPopupProps) {
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Close on overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };
  const router = useRouter();

  if (!isMounted || !isOpen) return null;

  return createPortal(
    <>
      <div
        className={styles.overlay}
        onClick={handleOverlayClick}
        aria-hidden="true"
      />
      <div
        className={styles.popup}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-booking-title"
      >
        {/* Sticky header: logo center, close right */}
        <header className={styles.header}>
          <Image
            src="/images/AOA-icon-blk-text-transparent.webp"
            alt="America's Outdoor Adventure Park"
            width={220}
            height={44}
            className={styles.logo}
            id="mobile-booking-title"
            onTouchEnd={() => {
              router.push("/");
            }}
          />
          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Close booking"
          >
            <Image
              src="/icons/modal-close.svg"
              alt=""
              width={28}
              height={28}
              className={styles.closeIcon}
              unoptimized
            />
          </button>
        </header>

        {/* Scrollable middle content (calendar + guests will go here) */}
        <div className={styles.scrollContent}>{children}</div>

        {/* Sticky footer: Check Availability (reuse CTAButtonV2) */}
        <footer className={styles.footer}>
          <div className={styles.ctaWrapper}>
            <CTAButtonV2
              text={isNavigating ? "Checking...." : "Check Availability"}
              variant="dark"
              disabled={isCheckAvailabilityDisabled}
              iconSrc="/images/svg/arrow-forward-white.svg"
              onClick={onCheckAvailability}
              className={cn(styles.ctaButton, "!w-56")}
            />
          </div>
        </footer>
      </div>
    </>,
    document.body
  );
}
