import { CatalogProduct, Unit } from "@/lib/api/catalogs";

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

export type CartRateSnapshot = {
  totalWithTax?: number | string;
  totalPrice?: number | string;
  selectedDate?: string;
  quantity?: number;
  pricePerNight?: number;
  taxAmount?: number;
};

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
  totalNights: number;
  totalGuests: number;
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
