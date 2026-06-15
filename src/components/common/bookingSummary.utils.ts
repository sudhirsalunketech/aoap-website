import { ProductPricing, Unit } from "@/lib/api/catalogs";
import type { CartItem } from "@/types/cart";

/** US grouping only; do not pad or round API amounts. */
export function formatUsdFromApi(value: number): string {
  return value.toLocaleString("en-US", {
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  });
}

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
  const parsed = typeof raw === "string" ? parseFloat(raw) : Number(raw);
  return parsed;
}

export function groupCartItemsByProduct(
  cartItems: CartItem[]
): Record<string, CartItem[]> {
  return cartItems.reduce<Record<string, CartItem[]>>((acc, cartItem) => {
    const productKey = resolveCartProductId(cartItem);
    if (!productKey) return acc;
    if (!acc[productKey]) acc[productKey] = [];
    acc[productKey].push(cartItem);
    return acc;
  }, {});
}

export function displayUnitCodeFromCartItem(unitItem: CartItem): string {
  const unitId = String(unitItem.unitId ?? "").trim();
  const rawUnitCode = unitItem.unitCode || unitItem.unit?.unitCode || unitId;
  const normalized = rawUnitCode.toString().trim().toUpperCase();
  const compact = normalized.replace(/^DSTAY_CABINS_/i, "");
  return compact.split("_").pop()?.trim() || compact || unitId;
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

export function guestDisplayParts(
  adults: number,
  children: number,
  pets: number
) {
  const humanParts = [`${adults}A`, ...(children > 0 ? [`${children}C`] : [])];
  /** Adults + children in parens; pets after · (guest count API excludes pets). */
  const inlineBreakdown = `${humanParts.join(", ")}${pets > 0 ? ` · ${pets}P` : ""}`;
  const tooltipGuestParts = [
    `${adults} Adult${adults === 1 ? "" : "s"}`,
    ...(children > 0
      ? [`${children} Child${children === 1 ? "" : "ren"}`]
      : []),
    ...(pets > 0 ? [`${pets} Pet${pets === 1 ? "" : "s"}`] : []),
  ];
  return { inlineBreakdown, tooltipGuestParts };
}
