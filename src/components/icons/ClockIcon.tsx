import { cn } from "@/lib/utils";
import React from "react";

type ClockIconProps = {
  className?: string;
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
};

export default function ClockIcon({
  className = "",
  width = 16,
  height = 16,
  style,
}: ClockIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
      style={style}
    >
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}
