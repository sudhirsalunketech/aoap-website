import { CatalogProduct, Unit } from "@/lib/api/catalogs";
import { CartPricingComparisonData } from "@/schemas/cart";

export type CartGuestAttribute = {
  adult?: number;
  adults?: number;
  child?: number;
  children?: number;
  pet?: number;
  pets?: number;
};

export type ProductUnitMap = Record<
  string,
  {
    units: Unit[];
    product: CatalogProduct;
  }
>;

export type CartUnitMeta = {
  unitCode?: string;
};

export type CartRateSnapshotPetBreakdown = {
  petCount: number;
  petFeeAmount: number;
  petFeePerUnit: number;
  totalPetAmount: number;
};

export type CartRateSnapshot = {
  totalWithTax?: number | string;
  totalPrice?: number | string;
  selectedDate?: string;
  quantity?: number;
  pricePerNight?: number;
  taxAmount?: number;
  totalMinPrice?: number;
  pet?: CartRateSnapshotPetBreakdown;
};

export type BookingModalCounter = Required<
  Omit<CartGuestAttribute, "adults" | "children" | "pets">
>;

export type CartProductMeta = {
  productId?: number;
};

export type CartItemAmenity = {
  amenityId: number;
  code: string;
  name: string;
  description?: string;
  categoryId: number;
};

export type CartSummary = {
  dateRangeStart: string;
  subTotalAmount: number;
  taxAmount: number;
  totalAmount: number;
  dateRangeEnd: string;
  pet_fee: number;
  totalNights: number;
  totalGuests: number;
  taxPercentage: number;
};

export type CartItem = {
  cartItemId?: string | number;
  productId?: string | number;
  productName?: string;
  productImage?: string;
  name?: string;
  image?: string | null;
  selectedDate?: string;
  totalPrice?: number;
  productCode: string;
  quantity?: number | string;
  unitId?: string | number | null;
  unitName?: string;
  unitCode?: string;
  unit?: CartUnitMeta;
  guestsCount?: number;
  attribute?: CartGuestAttribute;
  rateSnapshot?: CartRateSnapshot;
  totalMinPrice?: number | string;
  catalogProduct?: CartProductMeta;
  startDate?: string;
  endDate?: string;
  amenities?: CartItemAmenity[];
  booked?: boolean;
};

export type UnitCarouselItem = {
  unit: Unit;
  product: CatalogProduct;
};

/** GET /cart/:cartId response */
export type GetCartResponse = {
  cartId?: string;
  items?: CartItem[];
  sessionToken?: string;
};

export type UpdateCartItemResponse = {
  success: boolean;
  message: string;
  cartData?: Record<string, unknown>;
};

export type CartCountAPIResponse = {
  status: boolean;
  message?: string;
  data?: {
    cartCount: number;
  };
};

export type CartPricingComparisonResponse = {
  status: boolean;
  message?: string;
  data?: CartPricingComparisonData;
};
