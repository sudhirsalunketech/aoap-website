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
}: CTAButtonProps) {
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
      className={`inline-flex items-center gap-2 rounded-full ${isMobile ? "px-2.5 py-1" : "px-2.5 py-1"} ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        fontFamily: "Poppins",
        fontSize: isMobile ? "9px" : "11px",
        fontWeight: 600,
        ...style,
      }}
    >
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
      <span className="text-left flex-1">{text}</span>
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
    </button>
  );
}
