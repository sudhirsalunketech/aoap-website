import { cn } from "@/lib/utils";

interface InfoTooltipProps {
  children: React.ReactNode;
  label: string;
}

/**
 * Desktop: primary input supports hover → `group-hover` (mouse).
 * Touch / no-hover devices → `group-focus` (tap focuses the button; tap away blurs).
 * There is no `:touch` in CSS; `hover: none` is the standard coarse-pointer signal.
 */
export function InfoTooltip({ children, label }: InfoTooltipProps) {
  return (
    <button
      type="button"
      className={cn(
        "group relative flex cursor-pointer items-center border-0 bg-transparent p-0 text-inherit",
        "touch-manipulation"
      )}
      aria-label={label}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center transition-colors",
          "[@media(hover:hover)]:group-hover:[&_svg]:!text-[var(--brand-orange-200)]",
          "[@media(hover:none)]:group-focus:[&_svg]:!text-[var(--brand-orange-200)]"
        )}
      >
        {children}
      </span>

      <div
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 z-50 mb-2  -translate-x-1/2 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-left text-2xs text-white opacity-0 transition-opacity",
          "[@media(hover:hover)]:group-hover:z-1000 [@media(hover:hover)]:group-hover:opacity-100",
          "[@media(hover:none)]:group-focus:z-1000 [@media(hover:none)]:group-focus:opacity-100"
        )}
        role="tooltip"
      >
        {label}
        <div
          className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-gray-900"
          aria-hidden
        />
      </div>
    </button>
  );
}
