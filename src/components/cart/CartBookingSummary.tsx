import { useMemo } from "react";

import { SummaryLineItem } from "./SummaryLineItem";
import { CartBookingSummaryHeading } from "./CartBookingSummaryHeading";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { ShareCart } from "@/components/common/cart";
import LoadingSpinner from "@/components/common/LoadingSpinner";

import { cn, getCurrencyFormat } from "@/lib/utils";
import styles from "./CartBookingSummary.module.scss";
import { useRouter } from "@/i18n/navigation";
import { useAppSelector } from "@/store/hooks";
import {
  selectCartItems,
  selectCartLoading,
  selectCartNights,
} from "@/store/features/cartSlice";
import { CartItem } from "@/types/cart";

type CartBookingSummaryProps = {
  className?: string;
};

export function CartBookingSummary({ className }: CartBookingSummaryProps) {
  const router = useRouter();
  const isCartLoading = useAppSelector(selectCartLoading);
  const cartItems = useAppSelector(selectCartItems) as CartItem[];
  const nights = useAppSelector(selectCartNights);

  const { subTotal, total, tax } = useMemo(() => {
    let subTotal = 0;
    let total = 0;
    let tax = 0;

    cartItems.forEach((item) => {
      const price = (item?.rateSnapshot?.pricePerNight || 0) * nights;

      subTotal += Number(price);
      total += Number(item?.rateSnapshot?.totalWithTax || 0);
      tax += Number(item?.rateSnapshot?.taxAmount || 0);
    });
    return {
      subTotal: getCurrencyFormat(subTotal),
      total: getCurrencyFormat(total),
      tax: getCurrencyFormat(2),
    };
  }, [cartItems]);

  return (
    <div
      className={cn(
        "rounded-xl lg:bg-gray-100 lg:p-5 lg:shadow-md flex flex-col max-w-sm mx-auto",
        styles.cartBookingSummary,
        className
      )}
    >
      <CartBookingSummaryHeading className="lg:inline-block hidden" />
      {isCartLoading ? (
        <LoadingSpinner message="Loading summary..." />
      ) : (
        <div className={`flex flex-col ${styles.subSummary}`}>
          {cartItems.map((item) => {
            const price = (item.rateSnapshot?.pricePerNight || 0) * nights;
            return (
              <SummaryLineItem
                key={`${item.cartItemId}-summary-line-item`}
                label={item?.productName || "N/A"}
                price={getCurrencyFormat(price)}
                priceClassName="underline"
              />
            );
          })}

          <div className="border-t border-border-light-blue" />

          <SummaryLineItem label="Subtotal" price={subTotal} />

          <SummaryLineItem label="Tax" price={tax} />

          <div className="border-t border-border-light-blue" />

          <SummaryLineItem
            label="Total Amount"
            price={total}
            labelClassName={`font-semibold ${styles.totalLineItem}`}
            priceClassName={`font-semibold ${styles.totalLineItem}`}
          />
        </div>
      )}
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
