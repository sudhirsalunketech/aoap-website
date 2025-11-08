import React from "react";
import Image from "next/image";

type CTAButtonProps = {
  text: string;
  bgColor?: string;
  textColor?: string;
  isMobile: boolean;
  iconSrc?: string | null;
  iconAlt?: string;
  icon?: React.ReactNode;
  iconBackgroundColor?: string;
  className?: string;
  style?: React.CSSProperties;
  iconWrapperClassName?: string;
};

export default function CTAButton({
  text,
  bgColor = "#F5A039",
  textColor = "#FFFFFF",
  isMobile,
  iconSrc = "/car.svg",
  iconAlt = "CTA icon",
  icon,
  iconBackgroundColor = "#FFFFFF",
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
        width={isMobile ? 12 : 16}
        height={isMobile ? 12 : 16}
        className={`${isMobile ? "w-3 h-3" : "w-4 h-4"}`}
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
      <span className="text-left">{text}</span>
      {iconContent && (
        <span
          className={`inline-flex items-center justify-center rounded-full ml-auto ${
            isMobile ? "w-5 h-5" : "w-7 h-7"
          } ${iconWrapperClassName}`}
          style={{ backgroundColor: iconBackgroundColor }}
        >
          {iconContent}
        </span>
      )}
    </button>
  );
}
