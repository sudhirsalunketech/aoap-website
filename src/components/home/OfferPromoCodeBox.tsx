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
    <div className="flex w-full items-center justify-between rounded-lg border-2 border-dashed border-[var(--brand-orange)] px-5 py-3">
      <span className="text-lg font-bold tracking-wide text-[var(--brand-orange)]">
        {OFFER_PROMO_CODE}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy promo code"
        className="text-gray-500 transition-colors hover:text-[var(--brand-orange)]"
      >
        <Copy className="h-5 w-5" />
      </button>
    </div>
  );
}
