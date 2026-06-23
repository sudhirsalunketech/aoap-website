import { cn } from "@/lib/utils";
import { ErrorSpan } from "./ErrorSpan";

type FormValidationTooltipProps = {
  message: string;
  className?: string;
};

export function FormValidationTooltip({
  message,
  className,
}: FormValidationTooltipProps) {
  return (
    <div
      className="absolute left-0 w-full min-w-60 top-full z-20 mt-1"
      role="alert"
      aria-live="polite"
    >
      <div
        className={cn(
          "absolute left-6 top-0 h-0 w-0 -translate-x-1/2 -translate-y-full border-x-4 border-b-4 border-x-transparent border-b-white drop-shadow-sm",
          className
        )}
        aria-hidden
      />
      <div className="flex items-center gap-2 bg-white px-3 py-2 text-xs font-medium leading-snug text-black shadow-md whitespace-normal">
        <ErrorSpan error={message} />
      </div>
    </div>
  );
}
