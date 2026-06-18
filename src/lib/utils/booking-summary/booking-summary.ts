import { ProductPricing, Unit } from "@/lib/api/catalogs";
import type { CartItem } from "@/types/cart";

export function resolveCartProductId(item: CartItem): string {
  const direct = item.productId;
  if (direct != null && String(direct).trim() !== "") {
    return String(direct).trim();
  }
  return "";
}

export function parseCartLineTotal(cartItem: CartItem): number | null {
  const snap = cartItem.rateSnapshot;
  const raw = snap?.totalWithTax;
  if (raw == null) return null;
  const parsed = Number(raw);
  return parsed;
}

export function productPricingForCartFromSummary(
  listing:
    | {
        id: number;
        title: string;
        capacity: number;
        units?: Unit[];
      }
    | undefined,
  firstItem: CartItem
): ProductPricing | null {
  if (!listing) return null;
  if (!Number.isFinite(listing.id)) return null;
  const title = listing.title?.trim();
  if (!title) return null;
  if (!Number.isFinite(listing.capacity) || listing.capacity <= 0) return null;
  const capacity = listing.capacity;
  const images: string[] = [];
  const img = firstItem.productImage;
  if (typeof img === "string" && img.trim() !== "") {
    images.push(img);
  }
  const units = listing.units ?? [];
  const lineTotal = parseCartLineTotal(firstItem);
  if (lineTotal == null) return null;
  return {
    id: listing.id,
    title,
    images,
    rating: 0,
    reviews: 0,
    capacity,
    description: "",
    features: "",
    price: lineTotal,
    originalPrice: lineTotal,
    discount: 0,
    availability: units.length || 1,
    tags: [],
    allInclusive: false,
    units,
  };
}
