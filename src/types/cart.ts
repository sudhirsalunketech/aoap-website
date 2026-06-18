import { Response } from "./common";

export type CartGuestAttribute = {
  adult?: number;
  adults?: number;
  child?: number;
  children?: number;
  pet?: number;
  pets?: number;
};

export type CartUnitMeta = {
  unitCode?: string;
};

export type CartRateSnapshot = {
  totalWithTax?: number | string;
  totalPrice?: number | string;
  selectedDate?: string;
  quantity?: number;
};

export type CartProductMeta = {
  productId?: number;
};

export type CartItem = {
  cartItemId?: string | number;
  productId?: string | number;
  productName?: string;
  productImage?: string;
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
};

/** GET /cart/:cartId response */
export type GetCartResponse = {
  cartId?: string;
  items?: CartItem[];
  sessionToken?: string;
};

export type CartCountAPIResponse = {
  status: boolean;
  message?: string;
  data?: {
    cartCount: number;
  };
};
