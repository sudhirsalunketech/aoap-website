import { Link } from "@/i18n/navigation";
import Image from "next/image";
import React from "react";
import styles from "./styles/Logo.module.scss";

type LogoVariant = "light" | "dark" | "black" | "black-without-text";

type LogoProps = {
  variant?: LogoVariant;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  wrapInLink?: boolean;
};

export default function Logo({
  variant = "light",
  width = 240,
  height = 64,
  className = "",
  style,
  priority = false,
  wrapInLink = true,
}: LogoProps) {
  const getLogoSrc = () => {
    switch (variant) {
      case "black":
        return "/images/aoap-blacktext-icon.webp";
      case "dark":
        return "/images/aoap-blacktext-icon.webp";
      case "light":
      default:
        return "/images/aoap-orangewhite-icon.webp";
      case "black-without-text":
        return "/images/aoap-logo-black-without-text.webp";
    }
  };

  const widthValue = typeof width === "number" ? width : parseInt(width) || 240;
  const heightValue =
    typeof height === "number" ? height : parseInt(height) || 64;

  const widthValueStr = typeof width === "number" ? `${width}px` : width;
  const heightValueStr = typeof height === "number" ? `${height}px` : height;

  const dynamicStyle: React.CSSProperties = {
    "--logo-width": widthValueStr,
    "--logo-height": heightValueStr,
    ...style,
  } as React.CSSProperties & {
    "--logo-width"?: string;
    "--logo-height"?: string;
  };

  const imageElement = (
    <Image
      src={getLogoSrc()}
      alt="AOAP Logo"
      width={widthValue}
      height={heightValue}
      className={styles.logo}
      style={dynamicStyle}
      priority={priority}
    />
  );

  if (wrapInLink) {
    return (
      <Link href="/" className={className}>
        {imageElement}
      </Link>
    );
  }

  return <div className={className}>{imageElement}</div>;
}
