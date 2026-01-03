import axiosAPI from "./axios";

export type BulkProductPricingParams = {
  startDate: string;
  endDate: string;
  numberOfGuests: number;
  page?: number;
  limit?: number;
};

// API Response Types
export type Unit = {
  unitId: string;
  unitCode: string;
  name: string;
  status: string;
  location: Record<string, unknown>;
  isActive: boolean;
  booked: boolean;
};

export type CatalogProduct = {
  productId: number;
  name: string;
  description: string;
  title: string;
  overview: string;
  images: string[];
  attributes: Record<string, unknown>;
  amenityCount: number;
  units?: Unit[];
};

export type BulkProductPricingItem = {
  productCodeId: string;
  productCode: string;
  dateRange: {
    start: string;
    end: string;
  };
  totalMinPrice: number;
  stayNight: number;
  currencyCode: string;
  source: string;
  catalogProduct: CatalogProduct | null;
};

export type BulkProductPricingResponse = {
  data: BulkProductPricingItem[];
  total: number;
  page: number;
  limit: number;
  numberOfSearchGuests: number;
};

// Mapped type for ListingCard component
export type ProductPricing = {
  id: number;
  title: string;
  images: string[];
  rating: number;
  reviews: number;
  capacity: number;
  description: string;
  features: string;
  price: number;
  originalPrice: number;
  discount: number;
  availability: number;
  amenityCount?: number;
  tags: string[];
  allInclusive: boolean;
  units?: Unit[];
};

/**
 * Map API response item to ProductPricing format for ListingCard
 */
export const mapApiResponseToProductPricing = (
  item: BulkProductPricingItem
): ProductPricing | null => {
  // Skip items without catalogProduct data
  if (!item.catalogProduct) {
    return null;
  }

  // Extract units array from catalogProduct
  const units = item.catalogProduct.units || [];
  // Filter to only active, non-booked units
  const availableUnits = units.filter((unit) => unit.isActive && !unit.booked);
  const availability = availableUnits.length;

  return {
    id: item.catalogProduct.productId,
    title: item.catalogProduct.name,
    images: item.catalogProduct.images || [],
    description: item.catalogProduct.description,
    // Placeholder/default values until more mapping info is provided
    rating: 0,
    reviews: 0,
    capacity: (item.catalogProduct.attributes?.people as number) || 0,
    features: "",
    price: item.totalMinPrice || 0,
    originalPrice: item.totalMinPrice || 0,
    discount: 0,
    availability: availability,
    amenityCount: item.catalogProduct.amenityCount,
    tags: [],
    allInclusive: false,
    units: availableUnits,
  };
};

/**
 * Fetch bulk product pricing from the API
 */
export const fetchBulkProductPricing = async (
  params: BulkProductPricingParams
): Promise<BulkProductPricingResponse> => {
  const queryParams = new URLSearchParams({
    startDate: params.startDate,
    endDate: params.endDate,
    numberOfGuests: params.numberOfGuests.toString(),
    page: (params.page || 1).toString(),
    limit: (params.limit || 10).toString(),
  });

  const response = await axiosAPI.get<BulkProductPricingResponse>(
    `/api/pricing/bulk-product-pricing?${queryParams.toString()}`
  );

  // Axios interceptor unwraps response.data, so response is already BulkProductPricingResponse
  return response as unknown as BulkProductPricingResponse;
};

export const addItemsToCart = (payload: object) => {
  return axiosAPI.post("/api/cart/add-item", payload);
};

export const getCartItems = (cartId: string) => {
  return axiosAPI.get(`/api/cart/${cartId}`);
};

export const deleteCartItem = (payload: { cartItemId: string }) => {
  return axiosAPI.delete("/api/cart/item", { data: payload });
};

export const updateCartItem = (payload: {
  cartItemId: string;
  cartId: string;
  productId: string;
  unitId: string;
  quantity: number;
  durationUnit: string;
  startDate: string;
  endDate: string;
  guestsCount: number;
}) => {
  return axiosAPI.put("/api/cart/item", payload);
};

export const saveGuestDetails = (payload: object) => {
  return axiosAPI.post("/api/cart/guest-info", payload);
};

export type CreateCheckoutSessionPayload = {
  cartId: string;
  sessionToken: string;
  successUrl: string;
  cancelUrl: string;
};

export type CreateCheckoutSessionResponse = {
  checkoutUrl: string;
  sessionId: string;
  cartId: string;
};

export const createCheckoutSession = async (
  payload: CreateCheckoutSessionPayload
): Promise<CreateCheckoutSessionResponse> => {
  const response = await axiosAPI.post<CreateCheckoutSessionResponse>(
    "/api/payment/create-checkout-session",
    payload
  );
  // Axios interceptor unwraps response.data, so response is already CreateCheckoutSessionResponse
  return response as unknown as CreateCheckoutSessionResponse;
};
