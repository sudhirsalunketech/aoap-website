import axiosAPI from "./axios";

export type BulkProductPricingParams = {
  startDate: string;
  endDate: string;
  numberOfGuests: number;
  page?: number;
  limit?: number;
  productCodes?: string[];
  amenityIds?: number[];
  minPrice?: number;
  maxPrice?: number;
  noOfBedrooms?: number;
  noOfBeds?: number;
  noOfBathrooms?: number;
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

export type HandleShareCabinTypes = {
  id: number;
  title: string;
  imageUrl: string;
  shareUrl: string;
  attributes: CatalogProductAttributes;
};
export type CatalogProductAttributes = {
  people?: number | null;
  bundles?: number | null;
  no_of_beds?: number | null;
  no_of_bedrooms?: number | null;
  no_of_bathrooms?: number | null;
  cabin_view?: string | null;
  all_inc_package?: string[] | null;
  maxGuests?: number | null;
};
export type CatalogProduct = {
  productId: number;
  name: string;
  description: string;
  title: string;
  overview: string;
  images: string[];
  attributes: CatalogProductAttributes;
  amenityCount: number;
  units?: Unit[];
  policy?: Policy;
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

export interface Policy {
  policyId: string;
  checkInTime: string | null;
  checkOutTime: string | null;
  petsAllowed: boolean;
  wheelchairAccessible: boolean;
  smokingAllowed: boolean;
  cancellationPolicy: string | null;
}
// Mapped type for ListingCard component
export type ProductPricing = {
  id: number;
  title: string;
  images: string[];
  policy?: Policy;
  attributes?: CatalogProductAttributes;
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
  // Keep booked units visible, only hide inactive units
  const availableUnits = units.filter((unit) => unit.isActive);
  const availability = availableUnits.filter((unit) => !unit.booked).length;

  return {
    id: item.catalogProduct.productId,
    title: item.catalogProduct.name,
    images: item.catalogProduct.images || [],
    policy: item.catalogProduct.policy,
    attributes: item.catalogProduct.attributes ?? {},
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

  if (params.minPrice != null)
    queryParams.set("minPrice", params.minPrice.toString());
  if (params.maxPrice != null)
    queryParams.set("maxPrice", params.maxPrice.toString());
  if (params.noOfBedrooms != null)
    queryParams.set("noOfBedrooms", params.noOfBedrooms.toString());
  if (params.noOfBeds != null)
    queryParams.set("noOfBeds", params.noOfBeds.toString());
  if (params.noOfBathrooms != null)
    queryParams.set("noOfBathrooms", params.noOfBathrooms.toString());
  params.productCodes?.forEach((code) =>
    queryParams.append("productCodes", code)
  );
  params.amenityIds?.forEach((id) =>
    queryParams.append("amenityIds", id.toString())
  );

  const response = await axiosAPI.get<BulkProductPricingResponse>(
    `/pricing/bulk-product-pricing?${queryParams.toString()}`
  );

  return response as unknown as BulkProductPricingResponse;
};

export const addItemsToCart = (payload: object) => {
  return axiosAPI.post("/cart/add-item", payload);
};

export const getCartItems = (cartId: string) => {
  return axiosAPI.get(`/cart/${cartId}`);
};

export const deleteCartItem = (payload: {
  cartItemId: string;
  cartId: string;
}) => {
  return axiosAPI.delete("/cart/item", { data: payload });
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
  return axiosAPI.put("/cart/item", payload);
};

export const saveGuestDetails = (payload: object) => {
  return axiosAPI.post("/cart/guest-info", payload);
};

export type CreateCheckoutSessionPayload = {
  cartId: string;
  sessionToken: string;
  successUrl: string;
  cancelUrl: string;
  paymentQuoteId?: string;
};

export type CreateCheckoutSessionResponse = {
  checkoutUrl: string;
  sessionId: string;
  cartId: string;
  /** Present when the backend creates a provisional booking for this checkout session. */
  bookingId?: string;
};

export const createCheckoutSession = async (
  payload: CreateCheckoutSessionPayload
): Promise<CreateCheckoutSessionResponse> => {
  const response = await axiosAPI.post<CreateCheckoutSessionResponse>(
    "/payment/create-checkout-session",
    payload
  );
  // Axios interceptor unwraps response.data, so response is already CreateCheckoutSessionResponse
  return response as unknown as CreateCheckoutSessionResponse;
};
