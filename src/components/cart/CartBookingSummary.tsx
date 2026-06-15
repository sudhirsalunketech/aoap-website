import { Share2Icon } from "lucide-react";

import { SummaryLineItem } from "./SummaryLineItem";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { Button } from "@/components/ui/Button";

import { cn } from "@/lib/utils";

const SUMMARY_ITEMS = [
  { id: "1", label: "Trackside Bunk House", price: "$6,669.00" },
  { id: "2", label: "Trackside Bunk House", price: "$6,669.00" },
] as const;

const SUBTOTAL = "$13,338.00";
const TOTAL = "$13,338.00";

export type CartBookingSummaryProps = {
  className?: string;
};

export function CartBookingSummary({ className }: CartBookingSummaryProps) {
  return (
    <div
      className={cn(
        "rounded-xl bg-gray-100 p-5 shadow-md space-y-7.5",
        className
      )}
    >
      <h2 className="text-center font-syne text-xl font-semibold text-brand-black !mb-7.5">
        Booking Summary
      </h2>

      <div className="flex flex-col gap-3">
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
          labelClassName="text-base font-semibold"
          priceClassName="text-base font-semibold"
        />
      </div>
      <div className="text-center space-y-5">
        <CTAButtonV2
          text="Proceed to Payment"
          textClassName="text-base text-center"
          className="w-80/100"
          iconSrc="/icons/arrow_forward.svg"
          iconClassName="!size-4"
        />
        <Button className="border-0 bg-transparent text-base">
          <span>Share this cart</span>
          <div className="p-1.5 bg-brand-orange rounded-full text-white">
            <Share2Icon size={18} />
          </div>
        </Button>
      </div>
    </div>
  );
}
