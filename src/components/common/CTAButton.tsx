import styles from "@/styles/scss/CTAButton.module.scss";
import { useSmokeAnimation } from "@/hooks/useSmokeAnimation";
import Lottie from "lottie-react";
import Image from "next/image";
import React, { useState } from "react";

type CTAButtonProps = {
  text: string;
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
  type?: "button" | "submit" | "reset";
  form?: string;
  disabled?: boolean;
  showAnimation?: boolean;
};

export default function CTAButton({
  text,
  bgColor = "#F5A039",
  textColor = "#FFFFFF",
  isMobile,
  iconSrc = "/images/svg/buggy.svg",
  iconAlt = "CTA icon",
  icon,
  iconBackgroundColor = "#FFFFFF",
  leftIconSrc,
  leftIcon,
  leftIconBackgroundColor = "#FFFFFF",
  className = "",
  style,
  iconWrapperClassName = "",
  onClick,
  type = "button",
  form,
  disabled = false,
  showAnimation = false,
}: CTAButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { animationData, preload } = useSmokeAnimation();

  const normalize = (color?: string) => (color || "").trim().toLowerCase();

  const resolveHoverColor = (baseColor?: string) => {
    const c = normalize(baseColor);
    // Treat variations of the key colors
    const isGray =
      c === "#494745" || c === "494745" || c === "#2d2c2a" || c === "2d2c2a";
    const isOrange = c === "#f5a039" || c === "f5a039";
    const isWhite = c === "#ffffff" || c === "#fff" || c === "white";
    if (isGray) return "#F5A039"; // gray -> orange on hover
    if (isWhite) return "#F5A039"; // white -> orange on hover
    // For orange or anything else, go to gray on hover
    return "#494745";
  };

  const hoverOverlayColor = resolveHoverColor(bgColor);

  const iconContent =
    icon ??
    (iconSrc ? (
      <Image
        src={iconSrc}
        alt={iconAlt}
        width={isMobile ? 24 : 16}
        height={isMobile ? 24 : 16}
        className={`${isMobile ? "w-6 h-6" : "w-4 h-4"}`}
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
        className={`${isMobile ? "w-[14px] h-[14px]" : "w-4 h-4"}`}
        unoptimized
      />
    ) : null);

  return (
    <button
      type={type}
      form={form}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => {
        setIsHovered(true);
        if (showAnimation) preload();
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`group ${styles.button} ${isMobile ? styles.mobile : ""} ${className}`}
      style={
        {
          "--cta-bg-color": bgColor,
          "--cta-text-color": textColor,
          "--cta-hover-color": hoverOverlayColor,
          "--cta-left-icon-bg": leftIconBackgroundColor,
          "--cta-icon-bg": iconBackgroundColor,
          ...style,
        } as React.CSSProperties & {
          "--cta-bg-color"?: string;
          "--cta-text-color"?: string;
          "--cta-hover-color"?: string;
          "--cta-left-icon-bg"?: string;
          "--cta-icon-bg"?: string;
        }
      }
    >
      <span aria-hidden="true" className={styles.hoverOverlay} />
      {showAnimation && isHovered && animationData && (
        <span className={styles.animationOverlay}>
          <Lottie
            animationData={animationData}
            loop={true}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              mixBlendMode: "multiply",
            }}
          />
        </span>
      )}

      <span className={styles.contentWrapper}>
        {leftIconContent && (
          <span
            className={`${styles.leftIconWrapper} ${isMobile ? styles.mobile : ""}`}
          >
            {leftIconContent}
          </span>
        )}
        <span className={styles.textSpan}>{text}</span>
        {iconContent && (
          <span
            className={`${styles.iconWrapper} ${isMobile ? styles.mobile : ""} ${iconWrapperClassName}`}
          >
            {iconContent}
          </span>
        )}
      </span>
    </button>
  );
}
