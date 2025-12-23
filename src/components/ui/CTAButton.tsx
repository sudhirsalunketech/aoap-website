import Image from "next/image";
import React from "react";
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
};

export default function CTAButton({
  text,
  bgColor = "#F5A039",
  textColor = "#FFFFFF",
  isMobile,
  iconSrc = "/images/svg/car.svg",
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
  disabled = false,
  type = "button", // ✅ SAFE DEFAULT
}: CTAButtonProps) {
  const normalize = (color?: string) => (color || "").trim().toLowerCase();

  const resolveHoverColor = (baseColor?: string) => {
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
        alt={iconAlt}
        width={isMobile ? 24 : 16}
        height={isMobile ? 24 : 16}
        className={isMobile ? "w-6 h-6" : "w-4 h-4"}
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
