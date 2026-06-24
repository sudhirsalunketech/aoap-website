import { LucideIcon } from "lucide-react";
import { ComponentProps } from "react";
import { DateRange } from "react-day-picker";

export type Response<T = undefined> = {
  data?: T;
  message?: string;
  success: boolean;
};

export interface ButtonProps extends ComponentProps<"button"> {
  startIcon?: LucideIcon;
  variant?: ButtonVariant;
  endIcon?: LucideIcon;
}

export type RequiredDateRange = Required<DateRange>;

export enum ButtonVariant {
  PRIMARY = "primary",
  OUTLINE = "outline",
  ICON = "icon",
  NONE = "none",
}

export interface IconProps extends Omit<
  ComponentProps<"svg">,
  "width" | "height"
> {
  size?: number;
}

export enum DisclaimerVariant {
  WARNING,
  DANGER,
}
