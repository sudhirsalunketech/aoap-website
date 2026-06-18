"use client";

import { cn } from "@/lib/utils";
import { ButtonProps, ButtonVariant } from "@/types/common";

function getVariantClassName(variant: ButtonVariant) {
  switch (variant) {
    case ButtonVariant.ICON:
      return "bg-(--light-orange-100) hover:!text-white hover:bg-(--brand-orange) p-2 !text-(--brand-black)";
    case ButtonVariant.OUTLINE:
      return "rounded-3xl px-4 py-2 text-sm border border-(--brand-black) bg-white hover:bg-gray-100";
    case ButtonVariant.NONE:
      return "";
    default:
      return "bg-(--brand-orange) text-white hover:bg-(--brand-orange-200)";
  }
}

export function Button({
  className,
  children,
  startIcon,
  variant = ButtonVariant.PRIMARY,
  type = "button",
  ...props
}: ButtonProps) {
  const Icon = startIcon;
  return (
    <button
      type={type}
      className={cn(
        "disabled:cursor-not-allowed rounded-md",
        getVariantClassName(variant),
        className
      )}
      {...props}
    >
      <span className="flex items-center justify-start gap-2">
        {Icon && <Icon className="size-4" />}
        {children}
      </span>
    </button>
  );
}
