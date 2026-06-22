import { SummaryLineItem } from "./SummaryLineItem";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { ShareCart } from "@/components/common/cart";
import styles from "./CartBookingSummary.module.scss";

import { cn } from "@/lib/utils";
import { useRouter } from "@/i18n/navigation";

const SUMMARY_ITEMS = [
  { id: "1", label: "Trackside Bunk House", price: "$6,669.00" },
  { id: "2", label: "Trackside Bunk House", price: "$6,669.00" },
] as const;

const SUBTOTAL = "$13,338.00";
const TOTAL = "$13,338.00";

type CartBookingSummaryProps = {
  className?: string;
};

export function CartBookingSummary({ className }: CartBookingSummaryProps) {
  const router = useRouter();
  return (
    <div
      className={cn(
        "rounded-xl bg-gray-100 p-5 shadow-md flex flex-col",
        styles.cartBookingSummary,
        className
      )}
    >
      <h2
        className={`text-center font-syne font-semibold text-brand-black ${styles.title}`}
      >
        Booking Summary
      </h2>

      <div className={`flex flex-col ${styles.subSummary}`}>
        {SUMMARY_ITEMS.map((item) => (
          <SummaryLineItem
            key={item.id}
            label={item.label}
            price={item.price}
            priceClassName="underline"
          />
        ))}

        <div className="border-t border-border-light-blue" />

        <SummaryLineItem label="Subtotal" price={SUBTOTAL} />

        <div className="border-t border-border-light-blue" />

        <SummaryLineItem
          label="Total Amount"
          price={TOTAL}
          labelClassName={`font-semibold ${styles.totalLineItem}`}
          priceClassName={`font-semibold ${styles.totalLineItem}`}
        />
      </div>
      <div className="flex flex-col items-center space-y-5">
        <CTAButtonV2
          text="Proceed to Payment"
          onClick={() => router.push("/checkout-page")}
          textClassName="base-text !py-1 text-center"
          className="w-85/100 !min-h-fit"
          iconSrc="/icons/arrow_forward.svg"
          iconClassName={`${styles.ctaIcon} !text-white`}
          iconWrapperClassName={`${styles.ctaIconWrapper} !mr-1`}
        />
        <ShareCart />
      </div>
    </div>
  );
}
