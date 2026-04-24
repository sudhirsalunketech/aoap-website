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
};

export type CartProductMeta = {
  productId?: number;
};

export type CartItem = {
  cartItemId?: string | number;
  productId?: string | number;
  productName?: string;
  productImage?: string;
  unitId?: string | number;
  unitCode?: string;
  unit?: CartUnitMeta;
  guestsCount?: number;
  attribute?: CartGuestAttribute;
  rateSnapshot?: CartRateSnapshot;
  totalMinPrice?: number | string;
  catalogProduct?: CartProductMeta;
};
