import { ButtonHTMLAttributes } from "react";

export enum CloseButtonVariant {
  Default = "default",
  Filled = "filled",
}

export type CloseButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: CloseButtonVariant;
  iconClassName?: string;
};
