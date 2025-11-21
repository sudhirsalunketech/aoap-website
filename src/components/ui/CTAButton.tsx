import Image from "next/image";
import React from "react";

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
}: CTAButtonProps) {
  const normalize = (color?: string) => (color || "").trim().toLowerCase();

  const resolveHoverColor = (baseColor?: string) => {
    const c = normalize(baseColor);
    // Treat variations of the key colors
    const isGray = c === "#494745" || c === "494745" || c === "#2d2c2a" || c === "2d2c2a";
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
      onClick={onClick}
      className={`relative overflow-hidden group inline-flex items-center gap-3 rounded-full ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        fontFamily: "Poppins",
        fontSize: isMobile ? "9px" : "11px",
        fontWeight: 600,
        paddingLeft: isMobile ? "5px" : "5px",
        paddingRight: isMobile ? "3px" : "3px",
        paddingTop: isMobile ? "3px" : "3px",
        paddingBottom: isMobile ? "3px" : "3px",
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 z-0 rounded-full transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"
        style={{ backgroundColor: hoverOverlayColor }}
      />
      <span className="relative z-10 inline-flex items-center gap-1 w-full">
        {leftIconContent && (
          <span
            className={`inline-flex items-center justify-center rounded-full ${
              isMobile ? "w-6 h-6" : "w-7 h-7"
            }`}
            style={{ backgroundColor: leftIconBackgroundColor }}
          >
            {leftIconContent}
          </span>
        )}
        <span
          className="text-left flex-1"
          style={{ paddingLeft: "4px", paddingRight: "4px", color: textColor }}
        >
          {text}
        </span>
        {iconContent && (
          <span
            className={`inline-flex items-center justify-center rounded-full ml-auto ${
              isMobile ? "w-10 h-10" : "w-7 h-7"
            } ${iconWrapperClassName}`}
            style={{ backgroundColor: iconBackgroundColor }}
          >
            {iconContent}
          </span>
        )}
      </span>
    </button>
  );
}
