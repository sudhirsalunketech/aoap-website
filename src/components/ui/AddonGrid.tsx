import AddonCard from "@/components/ui/AddonCard";
import type { AddonGridProps } from "@/types/addon";

export default function AddonGrid({ items, isMobile = false }: AddonGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:justify-items-start">
      {items.map((addon) => (
        <AddonCard
          key={addon.id}
          className="w-full"
          {...addon}
          isMobile={isMobile}
        />
      ))}
    </div>
  );
}
