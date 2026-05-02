"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "@/i18n/navigation";
import { useAppDispatch } from "@/store/hooks";
import { logout as logoutAction } from "@/store/features/authSlice";
import { logoutUser } from "@/lib/api/auth";
import styles from "./styles/LogoutView.module.scss";
import { useEffect } from "react";

type LogoutViewProps = {
  autoOpen?: boolean;
  hideTrigger?: boolean;
  onCloseModal?: () => void;
};

export default function LogoutView({
  autoOpen = false,
  hideTrigger = false,
  onCloseModal,
}: LogoutViewProps) {
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (autoOpen) {
      setShowModal(true);
    }
  }, [autoOpen]);

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (refreshToken) {
        await logoutUser(refreshToken);
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      dispatch(logoutAction());
      setShowModal(false);
      router.push("/");
    }
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    onCloseModal?.();
  };

  return (
    <>
      {!hideTrigger && (
        <div className={styles.container}>
          {/* Question */}
          <p className={styles.question}>Are you sure you want to Logout?</p>

          {/* Trigger Button */}
          <button onClick={handleOpenModal} className={styles["logout-button"]}>
            <span className={styles["logout-text"]}>Logout</span>
            <div className={styles["icon-container"]}>
              <Image
                src="/icons/logout-icon.svg"
                alt="Logout"
                width={24}
                height={24}
                className={styles.icon}
              />
            </div>
          </button>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={handleCloseModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className={styles.closeButton}
              aria-label="Close"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Logout Image */}
            <div className={styles.imageContainer}>
              <Image
                src="/icons/logout-image.svg"
                alt="Logout confirmation"
                width={200}
                height={200}
                className={styles.logoutImage}
              />
            </div>

            {/* Question */}
            <p className={styles.modalQuestion}>
              Are you sure you want to Logout?
            </p>

            {/* Action Buttons */}
            <div className={styles.modalActions}>
              <button
                onClick={handleCloseModal}
                className={styles.cancelButton}
              >
                No, I&apos;m staying
              </button>
              <button onClick={handleLogout} className={styles.confirmButton}>
                <span className={styles["logout-text"]}>Yes, Logout</span>
                <div className={styles["modal-icon-container"]}>
                  <Image
                    src="/icons/logout-icon.svg"
                    alt="Logout"
                    width={20}
                    height={20}
                    className={styles.modalIcon}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
