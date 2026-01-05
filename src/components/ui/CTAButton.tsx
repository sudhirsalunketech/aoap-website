"use client";

import Image from "next/image";
import React, { useState } from "react";
import Lottie from "lottie-react";
import styles from "./styles/CTAButton.module.scss";

type CTAButtonProps = {
  text?: string;
  bgColor?: string;
  textColor?: string;
  isMobile: boolean;
  iconSrc?: string | null;
  iconAlt?: string;
  icon?: React.ReactNode;
  iconBackgroundColor?: string;
  leftIconSrc?: string | null;
  leftIcon?: React.ReactNode;
  leftIconBackgroundColor?: string;
  className?: string;
  style?: React.CSSProperties;
  iconWrapperClassName?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset"; // ✅ MUST EXIST
  smokeAnimation?: Record<string, unknown>; // Lottie JSON data for smoke effect
  showSmokeOnHover?: boolean; // Enable smoke effect on hover
  hoverColor?: string; // Custom hover background color
};

export default function CTAButton({
  text,
  bgColor = "#F5A039",
  textColor = "#FFFFFF",
  isMobile,
  iconSrc = "/images/svg/car.svg",
  iconAlt = "",
  icon,
  iconBackgroundColor = "#FFFFFF",
  leftIconSrc,
  leftIcon,
  leftIconBackgroundColor = "#FFFFFF",
  className = "",
  style,
  iconWrapperClassName = "",
  onClick,
  disabled = false,
  type = "button", // ✅ SAFE DEFAULT
  smokeAnimation,
  showSmokeOnHover = false,
  hoverColor,
}: CTAButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const normalize = (color?: string) => (color || "").trim().toLowerCase();

  const resolveHoverColor = (baseColor?: string) => {
    // Use custom hover color if provided
    if (hoverColor) return hoverColor;

    const c = normalize(baseColor);

    const isGray =
      c === "#494745" || c === "494745" || c === "#2d2c2a" || c === "2d2c2a";

    const isWhite = c === "#ffffff" || c === "#fff" || c === "white";

    if (isGray) return "#F5A039";
    if (isWhite) return "#F5A039";

    return "#494745";
  };

  const hoverOverlayColor = resolveHoverColor(bgColor);

  const iconContent =
    icon ??
    (iconSrc ? (
      <Image
        src={iconSrc}
        alt=""
        aria-hidden="true"
        width={isMobile ? 32 : 24}
        height={isMobile ? 32 : 24}
        className={isMobile ? "w-8 h-8" : "w-6 h-6"}
        unoptimized
      />
    ) : null);

  const leftIconContent =
    leftIcon ??
    (leftIconSrc ? (
      <Image
        src={leftIconSrc}
        alt="Left icon"
        width={isMobile ? 14 : 16}
        height={isMobile ? 14 : 16}
        className={isMobile ? "w-[14px] h-[14px]" : "w-4 h-4"}
        unoptimized
      />
    ) : null);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group ${styles.button} ${isMobile ? styles.mobile : ""} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      type={type}
      style={
        {
          "--cta-bg-color": bgColor,
          "--cta-text-color": textColor,
          "--cta-hover-color": hoverOverlayColor,
          "--cta-left-icon-bg": leftIconBackgroundColor,
          "--cta-icon-bg": iconBackgroundColor,
          ...style,
        } as React.CSSProperties
      }
    >
      <span aria-hidden="true" className={styles.hoverOverlay} />
      {/* Smoke animation - appears on top of orange hover background */}
      {showSmokeOnHover && isHovered && smokeAnimation && (
        <span className={styles.smokeOverlay}>
          <Lottie
            animationData={smokeAnimation}
            loop={true}
            className="w-full h-full"
            style={{ mixBlendMode: "multiply" }}
          />
        </span>
      )}
      <span className={styles.contentWrapper}>
        {leftIconContent && (
          <span
            className={`${styles.leftIconWrapper} ${
              isMobile ? styles.mobile : ""
            }`}
          >
            {leftIconContent}
          </span>
        )}

        <span className={styles.textSpan}>{text}</span>

        {iconContent && (
          <span
            className={`${styles.iconWrapper} ${
              isMobile ? styles.mobile : ""
            } ${iconWrapperClassName}`}
          >
            {iconContent}
          </span>
        )}
      </span>
    </button>
  );
}
