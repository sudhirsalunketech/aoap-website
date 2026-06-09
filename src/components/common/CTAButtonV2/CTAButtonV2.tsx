"use client";

import { useSmokeAnimation } from "@/hooks/useSmokeAnimation";
import Lottie from "lottie-react";
import Image from "next/image";
import React, { useState } from "react";
import styles from "./CTAButtonV2.module.scss";

type CTAButtonV2Props = {
  text: string;
  variant?: "orange" | "white" | "dark";
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  iconSrc?: string;
  iconWrapperClassName?: string;
  iconClassName?: string;
  textClassName?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  showAnimation?: boolean;
  "aria-busy"?: boolean;
};

export default function CTAButtonV2({
  text,
  variant = "orange",
  onClick,
  className = "",
  style,
  iconSrc = "/images/svg/buggy.svg",
  iconWrapperClassName = "",
  iconClassName = "",
  textClassName = "",
  disabled = false,
  type = "button",
  showAnimation = false,
  "aria-busy": ariaBusy,
}: CTAButtonV2Props) {
  const [isHovered, setIsHovered] = useState(false);
  const { animationData, preload } = useSmokeAnimation();

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (showAnimation) preload();
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-busy={ariaBusy}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        ${styles.ctaButton} 
        ${styles[variant]} 
        ${isHovered ? styles.hovered : ""} 
        ${disabled ? styles.disabled : ""} 
        ${className}
      `}
    >
      {/* Hover overlay - slides in from left */}
      <span className={styles.hoverOverlay} />

      {/* Hover animation overlay */}
      {showAnimation && isHovered && animationData && (
        <span className={styles.animationOverlay}>
          <Lottie
            animationData={animationData}
            loop={true}
            className="w-full h-full"
            style={{ mixBlendMode: "multiply" }}
          />
        </span>
      )}

      {/* Content */}
      <span className={styles.content}>
        <span className={`${styles.text} ${textClassName}`}>{text}</span>
        <span className={`${styles.iconWrapper} ${iconWrapperClassName}`}>
          <Image
            src={iconSrc}
            alt=""
            width={24}
            height={24}
            className={`${styles.icon} ${iconClassName}`.trim()}
            unoptimized
          />
        </span>
      </span>
    </button>
  );
}
