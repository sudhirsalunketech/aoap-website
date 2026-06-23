import { useEffect, useState } from "react";

import { pluralize } from "@/lib/utils";

type BookingSummaryHeadingProps = {
  cartCount?: number;
};

export function BookingSummaryHeading({
  cartCount,
}: BookingSummaryHeadingProps) {
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, [setMounted]);
  return (
    <h3 className="booking-summary-card__heading">
      My Cart{" "}
      {mounted &&
        cartCount &&
        `(${pluralize({ length: cartCount, singular: "item", plural: "items", showCount: true })})`}
    </h3>
  );
}
