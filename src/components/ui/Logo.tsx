import React from "react";
import styles from "./styles/Logo.module.scss";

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

  const widthValue = typeof width === "number" ? `${width}px` : width;
  const heightValue = typeof height === "number" ? `${height}px` : height;

  const dynamicStyle: React.CSSProperties = {
    "--logo-width": widthValue,
    "--logo-height": heightValue,
    ...style,
  } as React.CSSProperties & {
    "--logo-width"?: string;
    "--logo-height"?: string;
  };

  return (
    <img
      src={getLogoSrc()}
      alt="AOAP Logo"
      className={`${styles.logo} ${className}`}
      style={dynamicStyle}
      loading={priority ? "eager" : "lazy"}
    />
  );
}

