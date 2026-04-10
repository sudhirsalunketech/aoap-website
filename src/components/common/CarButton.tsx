"use client";

import Image from "next/image";
import { useMemo } from "react";

type SmartCTAButtonProps = {
  text: string;
  iconSrc?: string;
  bgColor?: string;
  textColor?: string;
  onClick?: () => void;
  href?: string; // ✅ REQUIRED
};

export default function SmartCTAButton({
  text,
  iconSrc = "/images/svg/buggy.svg",
  bgColor = "#F5A039",
  textColor = "#FFFFFF",
  onClick,
}: SmartCTAButtonProps) {
  const normalize = (c: string) => c.trim().toLowerCase();

  const hoverColor = useMemo(() => {
    const c = normalize(bgColor);
    const isGray = c === "#494745" || c === "#2d2c2a";
    const isWhite = c === "#ffffff" || c === "#fff" || c === "white";
    return isGray || isWhite ? "#F5A039" : "#494745";
  }, [bgColor]);

  return (
    <a
      href="https://www.campspot.com/book/americas-outdoor-adventure-park"
      target="_blank"
      rel="noopener noreferrer"
    >
      <button
        onClick={onClick}
        style={
          {
            "--bg": bgColor,
            "--hover": hoverColor,
            "--text": textColor,
          } as React.CSSProperties
        }
        className="group relative flex h-[44px] items-center overflow-hidden rounded-full pl-[22px] pr-[6px] font-semibold"
      >
        {/* Base */}
        <span className="absolute inset-0 bg-[var(--bg)]" />

        {/* Hover swipe */}
        <span className="absolute inset-0 origin-left scale-x-0 bg-[var(--hover)] transition-transform duration-300 ease-out group-hover:scale-x-100" />

        {/* Content */}
        <span className="relative z-10 flex items-center gap-3 text-[var(--text)]">
          {/* Text */}
          <span className="whitespace-nowrap text-[14px] tracking-wide">
            {text}
          </span>

          {/* Icon on right */}
          {iconSrc && (
            <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white">
              <Image src={iconSrc} alt="" width={18} height={18} unoptimized />
            </span>
          )}
        </span>
      </button>
    </a>
  );
}
