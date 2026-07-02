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
  selectCartSummary,
  selectCartSummaryTaxAmount,
  selectCartSummaryTotalAmount,
} from "@/store/features/cartSlice";
import { CartItem } from "@/types/cart";
import { BookingSummaryTaxTooltip } from "../common";
import { getCartItemTotal, getCartSubTotal } from "@/lib/utils/cart";

type CartBookingSummaryProps = {
  className?: string;
};

export function CartBookingSummary({ className }: CartBookingSummaryProps) {
  const router = useRouter();
  const isCartLoading = useAppSelector(selectCartLoading);
  const cartItems = useAppSelector(selectCartItems) as CartItem[];
  const summary = useAppSelector(selectCartSummary);

  const subTotal = getCartSubTotal(summary) || 0;
  const tax = useAppSelector(selectCartSummaryTaxAmount) || 0;
  const total = useAppSelector(selectCartSummaryTotalAmount) || 0;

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
          <div
            className={`flex flex-col ${styles.subSummary} max-h-45 overflow-y-auto`}
          >
            {cartItems.map((item) => {
              const price = getCartItemTotal(item);
              const isBooked = item.booked;
              return (
                <SummaryLineItem
                  key={`${item.cartItemId}-summary-line-item`}
                  label={item?.productName || "N/A"}
                  price={isBooked ? "Unavailable" : getCurrencyFormat(price)}
                  priceClassName={cn(
                    isBooked ? "text-(--alert-dark)" : "underline"
                  )}
                />
              );
            })}
          </div>

          <div className="border-t border-border-light-blue" />

          <SummaryLineItem
            label="Subtotal"
            price={getCurrencyFormat(subTotal)}
          />

          <SummaryLineItem
            label={<BookingSummaryTaxTooltip />}
            price={getCurrencyFormat(tax)}
          />

          <div className="border-t border-border-light-blue" />

          <SummaryLineItem
            label="Total Amount"
            price={getCurrencyFormat(total)}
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
          className="!hidden lg:!block w-85/100 !min-h-fit"
          iconSrc="/icons/arrow_forward.svg"
          iconClassName={`${styles.ctaIcon} !text-white`}
          showAnimation
          iconWrapperClassName={`${styles.ctaIconWrapper} !mr-1`}
        />
        <ShareCart />
      </div>
    </div>
  );
}
