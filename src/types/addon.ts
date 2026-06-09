export type AddonItem = {
  id: number;
  title: string;
  description: string;
  price: number;
  priceSuffix?: string;
  useLogoPlaceholder?: boolean;
  image?: string;
};

export type AddonGridProps = {
  items: AddonItem[];
  isMobile?: boolean;
};

export type AddonCardProps = {
  id: number;
  title: string;
  description: string;
  price: number;
  priceSuffix?: string;
  /** Photo header when false; logo placeholder when true (default). */
  useLogoPlaceholder?: boolean;
  image?: string;
  isMobile?: boolean;
  className?: string;
  detailsPath?: string;
  onViewDetails?: () => void;
  onAddToCart?: () => void;
};
