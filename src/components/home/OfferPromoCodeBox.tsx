"use client";

import showToast from "@/lib/toast";
import { Copy } from "lucide-react";

type OfferPromoCodeBoxProps = {
  promoCode: string;
};

export function OfferPromoCodeBox({ promoCode }: OfferPromoCodeBoxProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      showToast.success("Copied", "Promo code copied to clipboard.");
    } catch {
      showToast.error("Copy failed", "Please copy the code manually.");
    }
  };

  return (
    <div className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-(--pumpkin-spice) p-5">
      <span className="text-lg font-bold tracking-wide text-(--pumpkin-spice) text-xl">
        {promoCode}
      </span>
      <button type="button" onClick={handleCopy} aria-label="Copy promo code">
        <Copy className="h-5 w-5 transition-colors text-(--pumpkin-spice) hover:text-(--color-orange-600)" />
      </button>
    </div>
  );
}
