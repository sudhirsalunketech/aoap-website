import AddonCard from "./AddonCard";

import type { AddonGridProps } from "@/types/addon";

export default function AddonGrid({
  items,
  isMobile = false,
  getDetailsPath,
  onViewDetails,
  onAddToCart,
}: AddonGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:justify-items-start">
      {items.map((addon) => (
        <AddonCard
          key={addon.addonId}
          className="w-full"
          {...addon}
          isMobile={isMobile}
          detailsPath={getDetailsPath?.(addon)}
          onViewDetails={onViewDetails ? () => onViewDetails(addon) : undefined}
          onAddToCart={onAddToCart ? () => onAddToCart(addon) : undefined}
        />
      ))}
    </div>
  );
}
