import { pluralize } from "@/lib/utils";

type BookingSummaryHeadingProps = {
  cartCount?: number;
};

export function BookingSummaryHeading({
  cartCount,
}: BookingSummaryHeadingProps) {
  return (
    <h3 className="booking-summary-card__heading">
      My Cart{" "}
      {cartCount &&
        `(${pluralize({ showCount: true, length: cartCount, singular: "item", plural: "items" })})`}
    </h3>
  );
}
