"use client";

import { cn } from "@/lib/utils";
import { X } from "lucide-react";

import { variantClasses } from "@/constants/closeButton";

import { CloseButtonProps, CloseButtonVariant } from "@/types/closeButton";

export default function CloseButton({
  variant = CloseButtonVariant.Default,
  className,
  iconClassName = "size-5",
  type = "button",
  "aria-label": ariaLabel = "Close",
  ...rest
}: CloseButtonProps) {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={cn(
        "group absolute top-3 right-3 z-10 border-none outline-none cursor-pointer",
        variantClasses[variant],
        className
      )}
      {...rest}
    >
      <X className={iconClassName} />
    </button>
  );
}
