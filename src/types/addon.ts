export type ActivitiesAddonListItem = {
  addonId: string;
  productId: string;
  productCode?: string | null;
  name: string;
  description?: string | null;
  image?: string | null;
  price?: number | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  currencyCode?: string | null;
  pricingSource?: string | null;
  subCategoryCode?: string | null;
  subCategoryName?: string | null;
  isActive?: boolean;
  isPublished?: boolean;
  pricingUnit?: string | null;
  minQuantity?: number | null;
  maxQuantity?: number | null;
};

export type AddonItem = ActivitiesAddonListItem;

export type GetActivitiesAddonsParams = {
  page?: number;
  limit?: number;
  search?: string;
  subCategoryCodes?: string[];
  activityDate?: string;
  propertyId?: string;
  isAdminView?: boolean;
};

export type GetActivitiesAddonsResponse = {
  data: ActivitiesAddonListItem[];
  total: number;
  page: number;
  limit: number;
};

export type ActivitiesAddonDetails = ActivitiesAddonListItem & {
  title?: string | null;
  overview?: string | null;
  images?: string[] | null;
  attributes?: Record<string, unknown> | null;
  policySnapshot?: Record<string, unknown> | null;
  pricingBreakdown?: Record<string, unknown> | null;
};

export type GetActivitiesAddonDetailsResponse = {
  data: ActivitiesAddonDetails;
};

export type AddActivitiesAddonToCartPayload = {
  cartId: string;
  productId: string;
  quantity: number;
  date: string;
  guestsCount?: number;
};

export type UpdateActivitiesAddonInCartPayload = {
  quantity: number;
  date: string;
};

export type ActivitiesAddonCartItem = {
  cartItemId?: string;
  cartId: string;
  productId: string;
  name: string;
  image?: string | null;
  selectedDate: string;
  quantity: number;
  totalPrice: number;
  currencyCode: string;
  pricingSource: string;
  rateSnapshot?: Record<string, unknown>;
  policySnapshot?: Record<string, unknown> | null;
  attribute?: Record<string, unknown> | null;
  specialRequests?: string | null;
  guestsCount?: number | null;
};

export type ActivitiesAddonCartSummary = {
  cartId: string;
  currencyCode: string;
  itemCount: number;
  subtotal: number;
  taxAmount: number;
  serviceFee: number;
  discountAmount: number;
  totalAmount: number;
  items: ActivitiesAddonCartItem[];
  pricingBreakdown?: Record<string, unknown> | null;
};

export type AddActivitiesAddonToCartResponse = {
  item: ActivitiesAddonCartItem;
  summary: ActivitiesAddonCartSummary;
};

export type AddonGridProps = {
  items: AddonItem[];
  isMobile?: boolean;
  getDetailsPath?: (addon: AddonItem) => string;
  onAddToCart?: (addon: AddonItem) => void;
};

export type AddonCardProps = AddonItem & {
  isMobile?: boolean;
  className?: string;
  detailsPath?: string;
  onViewDetails?: () => void;
  onAddToCart?: () => void;
};

export type AddonAddToCartPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addon: AddonItem | null;
  defaultDate?: string | null;
  initialQuantity?: number;
  isSubmitting?: boolean;
  onAddToCart: (payload: {
    productId: string;
    quantity: number;
    date: string;
  }) => Promise<void>;
};
