"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

export type CounterTipButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "disabled"
> & {
  /** When set, the control is non-interactive; native `title` explains why on hover. */
  disabledReason?: string | null;
};

/**
 * Like a disabled button, but the browser can still show `title`: native `disabled` blocks that.
 * Uses `aria-disabled` and skips clicks when blocked.
 */
export function CounterTipButton({
  disabledReason,
  className,
  onClick,
  children,
  type = "button",
  tabIndex,
  ...rest
}: CounterTipButtonProps) {
  const blocked = Boolean(disabledReason?.trim());

  return (
    <button
      type={type}
      {...rest}
      aria-disabled={blocked}
      tabIndex={blocked ? -1 : tabIndex}
      title={blocked ? (disabledReason ?? undefined) : undefined}
      className={cn(className, blocked && "cursor-not-allowed opacity-50")}
      onClick={(e) => {
        if (blocked) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
