export type AddonProduct = {
  productId: string;
  name: string;
  description?: string | null;
  images?: string[] | null;
};

export enum AddonCarouselVariant {
  Card = "card",
  Details = "details",
}

export type AddonCarouselProps = {
  images: string[];
  alt: string;
  variant?: AddonCarouselVariant;
  initialIndex?: number;
  isMobile?: boolean;
  className?: string;
};

export type AddonItem = {
  addonId: string;
  productId: string;
  product?: AddonProduct;
  name?: string;
  description?: string | null;
  image?: string | null;
  price?: number | null;
  minPrice?: number | null;
  pricingUnit?: string | null;
  minQuantity?: number | null;
  maxQuantity?: number | null;
  totalCapacity?: number | null;
  taxAmount?: number | null;
};

export type AddonDetailsPageRoute = {
  path: string;
  nameIncludes: readonly string[];
};

export type GetActivitiesAddonsParams = {
  page?: number;
  limit?: number;
  search?: string;
  subCategoryCodes?: string[];
  activityDate?: string;
  propertyId?: string;
  isAdminView?: boolean;
};

export type AddActivitiesAddonToCartPayload = {
  cartId: string;
  addonId: number;
  quantity: number;
  date: string;
  guestsCount?: number;
};

export type UpdateActivitiesAddonInCartPayload = {
  cartId: string;
  quantity: number;
  date: string;
};

export type AddonGridProps = {
  items: AddonItem[];
  isMobile?: boolean;
  getDetailsPath?: (addon: AddonItem) => string;
  onViewDetails?: (addon: AddonItem) => void;
  onAddToCart?: (addon: AddonItem) => void;
};

export type AddonCardProps = AddonItem & {
  isMobile?: boolean;
  className?: string;
  detailsPath?: string;
  onViewDetails?: () => void;
  onAddToCart?: () => void;
};

export type AddonDetailsPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addon: AddonItem | null;
  defaultDate?: string | null;
  checkIn?: string | null;
  checkOut?: string | null;
  isSubmitting?: boolean;
  onAddToCart: (payload: {
    addonId: number;
    quantity: number;
    date: string;
    guestsCount?: number;
  }) => Promise<void>;
};

export type AddonAddToCartPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addon: AddonItem | null;
  defaultDate?: string | null;
  checkIn?: string | null;
  checkOut?: string | null;
  initialQuantity?: number;
  isSubmitting?: boolean;
  onAddToCart: (payload: {
    addonId: number;
    quantity: number;
    date: string;
    guestsCount?: number;
  }) => Promise<void>;
};
