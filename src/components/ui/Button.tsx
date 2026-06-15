"use client";

import { cn } from "@/lib/utils";
import { ButtonProps, ButtonVariant } from "@/types/common";

function getVariantClassName(variant: ButtonVariant) {
  switch (variant) {
    case ButtonVariant.ICON:
      return "bg-transparent hover:bg-gray-100 p-1.5";
    case ButtonVariant.OUTLINE:
      return "rounded-3xl px-4 py-2 text-sm border border-(--brand-black) bg-white hover:bg-gray-100";
    default:
      return "bg-(--brand-orange) text-white hover:bg-(--brand-orange-200)";
  }
}

export function Button({
  className,
  children,
  startIcon,
  variant = ButtonVariant.PRIMARY,
  ...props
}: ButtonProps) {
  const Icon = startIcon;
  return (
    <button
      className={cn(
        "disabled:cursor-not-allowed !text-(--brand-black) rounded-lg",
        getVariantClassName(variant),
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-start gap-2">
        {Icon && <Icon className="size-4" />}
        {children}
      </div>
    </button>
  );
}
