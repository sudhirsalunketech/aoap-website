"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import Image from "next/image";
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
          <div className="absolute top-4 right-4 hover-text-white hover:bg-[var(--brand-orange)] p-1 rounded-full group">
            <X
              size="18"
              className="group-hover:!text-white"
              aria-label="Close"
              onClick={() => onOpenChange(false)}
            />
          </div>

          {/* Lottie Animation - Checkmark with Starfall */}
          <div className="flex justify-center items-center">
            <Image
              src="/images/account-created.gif"
              alt="account created gif"
              width={100}
              height={100}
              className="!h-30 !w-56"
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
