"use client";
import React from "react";
// Assuming you will create/use CSS classes similar to the original file
import styles from "../../styles/scss/Checkout.module.scss";
import { cn } from "@/lib/utils";
import showToast from "@/lib/toast";

// --- Sub-Component for a Single Option ---
interface ToggleOptionProps {
  heading: string;
  description: string;
  disabled?: boolean;
  isActive: boolean;
  onClick: () => void;
}

const ToggleOption: React.FC<ToggleOptionProps> = ({
  heading,
  description,
  isActive,
  disabled,
  onClick,
}) => (
  // Use a div or label for the click target to contain all elements
  <div
    className={cn(
      styles.optionContainer,
      isActive && styles.optionContainerActive,
      disabled && "opacity-50 hover:opacity-50"
    )}
    onClick={
      !disabled
        ? onClick
        : () =>
            showToast.warning(
              "Unvailable",
              "This option is not available at this time."
            )
    }
    role="radio" // Use role="radio" for accessibility on a toggle choice
    aria-checked={isActive}
    tabIndex={0}
  >
    <div className={styles.radioVisual}>
      {/* This element will be styled to look like the circle/dot in the image */}
      {isActive && <div className={styles.dot}></div>}
    </div>
    <div className={`${styles.textGroup} `}>
      <p className={styles.btnheading}>{heading}</p>
      <p className={styles.description}>{description}</p>
    </div>
  </div>
);

export default ToggleOption;
