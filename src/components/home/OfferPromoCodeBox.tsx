"use client";

import showToast from "@/lib/toast";
import { Copy } from "lucide-react";

const OFFER_PROMO_CODE = "JUNE300";

export function OfferPromoCodeBox() {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(OFFER_PROMO_CODE);
      showToast.success("Copied", "Promo code copied to clipboard.");
    } catch {
      showToast.error("Copy failed", "Please copy the code manually.");
    }
  };

  return (
    <div className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-(--pumpkin-spice) p-5">
      <span className="text-lg font-bold tracking-wide text-(--pumpkin-spice) text-xl">
        {OFFER_PROMO_CODE}
      </span>
      <button type="button" onClick={handleCopy} aria-label="Copy promo code">
        <Copy className="h-5 w-5 transition-colors text-(--pumpkin-spice) hover:text-(--color-orange-600)" />
      </button>
    </div>
  );
}
