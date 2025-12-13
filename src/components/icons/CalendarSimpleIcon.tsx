import { cn } from "@/lib/utils";
import React from "react";

type CalendarSimpleIconProps = {
  className?: string;
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
};

export default function CalendarSimpleIcon({
  className = "",
  width = 16,
  height = 16,
  style,
}: CalendarSimpleIconProps) {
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
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  );
}
