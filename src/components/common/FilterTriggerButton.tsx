"use client";

import { forwardRef } from "react";
import { Settings2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { getAppliedFilterCount } from "@/lib/filters";
import { cn } from "@/lib/utils";

type FilterTriggerButtonProps = {
  variant?: "pill" | "circle";
  className?: string;
  iconSize?: number;
  icon?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">;

function FilterCountBadge({ count }: { count: number }) {
  return (
    <span className="filter-count-badge" aria-hidden>
      {count > 9 ? "9+" : count}
    </span>
  );
}

const FilterTriggerButton = forwardRef<
  HTMLButtonElement,
  FilterTriggerButtonProps
>(function FilterTriggerButton(
  {
    variant = "pill",
    className,
    iconSize = 16,
    icon,
    type = "button",
    ...buttonProps
  },
  ref
) {
  const searchParams = useSearchParams();
  const count = getAppliedFilterCount(searchParams);
  const ariaLabel =
    buttonProps["aria-label"] ??
    (count > 0 ? `Filters, ${count} applied` : "Filters");

  const iconNode = icon ?? (
    <Settings2
      aria-hidden
      className="shrink-0 text-brand-black"
      size={iconSize}
      strokeWidth={1.5}
    />
  );

  if (variant === "circle") {
    return (
      <button
        ref={ref}
        type={type}
        {...buttonProps}
        aria-label={ariaLabel}
        className={cn("relative", className)}
      >
        {iconNode}
        {count > 0 && (
          <span className="absolute -top-2 -right-1 pointer-events-none">
            <FilterCountBadge count={count} />
          </span>
        )}
      </button>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      {...buttonProps}
      aria-label={ariaLabel}
      className={cn("filter-button w-fit shrink-0", className)}
    >
      {iconNode}
      <span className="filter-text">Filters</span>
      {count > 0 && (
        <span className="pointer-events-none">
          <FilterCountBadge count={count} />
        </span>
      )}
    </button>
  );
});

FilterTriggerButton.displayName = "FilterTriggerButton";

export default FilterTriggerButton;
