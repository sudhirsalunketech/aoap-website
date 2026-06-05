import type { CSSProperties } from "react";

export type WavingHandIconProps = {
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: CSSProperties;
  fill?: string;
  fillLight?: string;
  fillMid?: string;
  fillDark?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeLinecap?: "round" | "butt" | "square";
  strokeMiterlimit?: number;
};
