"use client";

import React from "react";
import Logo from "@/components/ui/Logo";
import styles from "./LoadingSpinner.module.scss";

type LoadingSpinnerProps = {
  message?: string;
  className?: string;
};

export default function LoadingSpinner({
  message = "Loading...",
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div className={`flex items-center justify-center py-12 ${className}`}>
      <div className={styles.loader}>
        <div className={styles.orbitSystem}>
          <div className={`${styles.ring} ${styles.ring1}`} />
          <div className={`${styles.ring} ${styles.ring2}`} />

          <div className={styles.logoCenter}>
            <Logo variant="black" width={60} height={60} wrapInLink={false} />
          </div>
        </div>

        <div className={styles.textLoading}>{message}</div>
      </div>
    </div>
  );
}
