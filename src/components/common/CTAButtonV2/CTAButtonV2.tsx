"use client";

import Image from "next/image";
import React, { useState } from "react";
import Lottie from "lottie-react";
import styles from "./CTAButtonV2.module.scss";

type CTAButtonV2Props = {
  text: string;
  variant?: "orange" | "white" | "dark";
  onClick?: () => void;
  className?: string;
  iconSrc?: string;
  iconWrapperClassName?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  hoverAnimation?: Record<string, unknown>; // Lottie JSON data
  showAnimation?: boolean;
};

export default function CTAButtonV2({
  text,
  variant = "orange",
  onClick,
  className = "",
  iconSrc = "/images/svg/car.svg",
  iconWrapperClassName = "",
  disabled = false,
  type = "button",
  hoverAnimation,
  showAnimation = false,
}: CTAButtonV2Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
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
      {showAnimation && isHovered && hoverAnimation && (
        <span className={styles.animationOverlay}>
          <Lottie
            animationData={hoverAnimation}
            loop={true}
            className="w-full h-full"
            style={{ mixBlendMode: "multiply" }}
          />
        </span>
      )}

      {/* Content */}
      <span className={styles.content}>
        <span className={styles.text}>{text}</span>
        <span className={`${styles.iconWrapper} ${iconWrapperClassName}`}>
          <Image
            src={iconSrc}
            alt=""
            width={24}
            height={24}
            className={styles.icon}
            unoptimized
          />
        </span>
      </span>
    </button>
  );
}
