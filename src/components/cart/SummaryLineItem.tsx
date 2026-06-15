import { cn } from "@/lib/utils";

export type SummaryLineItemProps = {
  label: string;
  price: string;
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
        "flex items-center justify-between gap-3 text-sm text-brand-black",
        className
      )}
    >
      <span className={labelClassName}>{label}</span>
      <span className={cn("shrink-0 text-right", priceClassName)}>{price}</span>
    </div>
  );
}
