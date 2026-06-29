import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SummaryLineItemProps = {
  label: ReactNode;
  price: ReactNode;
  labelClassName?: string;
  priceClassName?: string;
  className?: string;
};

export function SummaryLineItem({
  label,
  price,
  labelClassName,
  priceClassName,
  className,
}: SummaryLineItemProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between base-text gap-3 text-brand-black",
        className
      )}
    >
      <span className={labelClassName}>{label}</span>
      <span className={cn("shrink-0 text-right", priceClassName)}>{price}</span>
    </div>
  );
}
