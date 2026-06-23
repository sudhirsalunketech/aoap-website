import { cn } from "@/lib/utils";
import styles from "./CartBookingSummary.module.scss";

type CartBookingSummaryHeadingProps = {
  className?: string;
};

export function CartBookingSummaryHeading({
  className,
}: CartBookingSummaryHeadingProps) {
  return (
    <h2
      className={cn(
        `text-center font-syne font-semibold text-brand-black ${styles.title}`,
        className
      )}
    >
      Booking Summary
    </h2>
  );
}
