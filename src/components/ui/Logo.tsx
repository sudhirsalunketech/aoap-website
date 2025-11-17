import React from "react";

type LogoVariant = "light" | "dark" | "black";

type LogoProps = {
  variant?: LogoVariant;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
};

export default function Logo({
  variant = "light",
  width = 120,
  height = 32,
  className = "",
  style,
  priority = false,
}: LogoProps) {
  const getLogoSrc = () => {
    switch (variant) {
      case "black":
        return "/images/AOA-icon-blk-text-transparent.png";
      case "dark":
        return "/images/AOA-icon-black-text-transparent.png";
      case "light":
      default:
        return "/images/AOA-icon-white-text-transparent.png";
    }
  };

  const defaultStyle: React.CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
    objectFit: "contain",
    display: "block",
    ...style,
  };

  return (
    <img
      src={getLogoSrc()}
      alt="AOAP Logo"
      className={className}
      style={defaultStyle}
      loading={priority ? "eager" : "lazy"}
    />
  );
}

