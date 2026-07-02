import { cn } from "@/lib/utils";
import { IconProps } from "@/types/common";

interface CtaArrowProps extends IconProps {
  containerClassName?: string;
}

export function CtaArrow({
  containerClassName,
  className,
  ...props
}: CtaArrowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden bg-transparent p-2 rounded-full bg-(--brand-orange) text-white",
        containerClassName
      )}
    >
      <svg
        viewBox="0 0 11 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("size-2.5", className)}
        {...props}
      >
        <path
          d="M9.04128 5.28H0V4.32H9.04128L5.39568 0.6744L6.08 0L10.88 4.8L6.08 9.6L5.39568 8.9256L9.04128 5.28Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
