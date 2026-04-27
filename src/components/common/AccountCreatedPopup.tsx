"use client";

import checkmarkAnimation from "@/assets/lottie/90904-check.json";
import starfallAnimation from "@/assets/lottie/Starfall_Yellow.json";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Lottie from "lottie-react";
import { useState } from "react";
import styles from "./AccountCreatedPopup.module.scss";

type AccountCreatedPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGoToAccount?: () => Promise<void> | void;
};

export default function AccountCreatedPopup({
  open,
  onOpenChange,
  onGoToAccount,
}: AccountCreatedPopupProps) {
  const [isNavigating, setIsNavigating] = useState(false);

  const handleGoToAccount = async () => {
    if (isNavigating) return;
    setIsNavigating(true);
    try {
      if (onGoToAccount) {
        await onGoToAccount();
      } else {
        onOpenChange(false);
      }
    } finally {
      setIsNavigating(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={styles.dialogContent}>
        <DialogTitle className="sr-only">Account Created</DialogTitle>
        <div className={styles.popupContent}>
          <button
            onClick={() => onOpenChange(false)}
            className={styles.closeButton}
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <mask
                id="mask0_account_created"
                style={{ maskType: "alpha" }}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="24"
                height="24"
              >
                <rect width="24" height="24" fill="#D9D9D9" />
              </mask>
              <g mask="url(#mask0_account_created)">
                <path
                  d="M6.39945 18.6536L5.3457 17.5998L10.9457 11.9998L5.3457 6.39984L6.39945 5.34609L11.9995 10.9461L17.5995 5.34609L18.6532 6.39984L13.0532 11.9998L18.6532 17.5998L17.5995 18.6536L11.9995 13.0536L6.39945 18.6536Z"
                  fill="#5D5D5D"
                />
              </g>
            </svg>
          </button>

          {/* Lottie Animation - Checkmark with Starfall */}
          <div className={styles.animationWrapper}>
            <Lottie
              animationData={starfallAnimation}
              loop={true}
              className={styles.starfall}
            />
            <Lottie
              animationData={checkmarkAnimation}
              loop={false}
              className={styles.checkmark}
            />
          </div>

          <h2 className={styles.title}>Account Created Successfully!</h2>

          <p className={styles.description}>
            As a registered AOAP user you&apos;ll be able to save your guest
            information for faster checkout, view and manage your bookings, and
            more!
          </p>

          <div className={styles.buttonWrapper}>
            {/* <CTAButtonV2
              text="Close"
              variant="orange"
              onClick={() => onOpenChange(false)}
              iconSrc="/images/svg/arrow-forward.svg"
            /> */}
            <CTAButtonV2
              text={isNavigating ? "Opening Account..." : "Go to My Account"}
              variant="orange"
              onClick={handleGoToAccount}
              iconSrc="/images/svg/arrow-forward.svg"
              disabled={isNavigating}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
