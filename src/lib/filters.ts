import {
  FILTER_AMENITIES,
  FILTER_MAX_PRICE,
  FILTER_MIN_PRICE,
} from "@/lib/constants/filters";

type SearchParamsLike = Pick<URLSearchParams, "get" | "getAll">;

export type FilterState = {
  productCodes: string[];
  priceRange: [number, number];
  bedrooms: number | null;
  beds: number | null;
  bathrooms: number | null;
  amenityIds: number[];
};

const FILTER_KEYS = [
  "productCodes",
  "amenityIds",
  "minPrice",
  "maxPrice",
  "noOfBedrooms",
  "noOfBeds",
  "noOfBathrooms",
] as const;

export function writeFiltersToSearchParams(
  base: URLSearchParams,
  filters: FilterState
): URLSearchParams {
  const params = new URLSearchParams(base.toString());

  for (const key of FILTER_KEYS) {
    params.delete(key);
  }

  filters.productCodes.forEach((code) => params.append("productCodes", code));
  filters.amenityIds.forEach((id) =>
    params.append("amenityIds", id.toString())
  );

  if (filters.priceRange[0] > FILTER_MIN_PRICE) {
    params.set("minPrice", filters.priceRange[0].toString());
  }
  if (filters.priceRange[1] < FILTER_MAX_PRICE) {
    params.set("maxPrice", filters.priceRange[1].toString());
  }
  if (filters.bedrooms != null) {
    params.set("noOfBedrooms", filters.bedrooms.toString());
  }
  if (filters.beds != null) {
    params.set("noOfBeds", filters.beds.toString());
  }
  if (filters.bathrooms != null) {
    params.set("noOfBathrooms", filters.bathrooms.toString());
  }

  return params;
}

/** Counts applied filter groups — mirrors listings API spread logic. */
export function getAppliedFilterCount(searchParams: SearchParamsLike): number {
  const productCodes = searchParams.getAll("productCodes");
  const amenityIds = searchParams
    .getAll("amenityIds")
    .map(Number)
    .filter(Boolean);
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const noOfBedrooms = searchParams.get("noOfBedrooms");
  const noOfBeds = searchParams.get("noOfBeds");
  const noOfBathrooms = searchParams.get("noOfBathrooms");

  let count = 0;

  if (productCodes.length > 0) count += 1;
  if (amenityIds.length > 0) count += 1;
  if (minPrice) count += 1;
  if (maxPrice) count += 1;
  if (noOfBedrooms) count += 1;
  if (noOfBeds) count += 1;
  if (noOfBathrooms) count += 1;

  return count;
}

export const amenityIdsFromKeys = (keys: string[]) =>
  keys
    .map((id) => FILTER_AMENITIES.find((a) => a.id === id)?.amenityId)
    .filter((id): id is number => id != null);

export function buildFilterState(fields: {
  productCodes: string[];
  priceRange: [number, number];
  bedrooms: number | null;
  beds: number | null;
  bathrooms: number | null;
  amenities: string[];
}): FilterState {
  return {
    productCodes: fields.productCodes,
    priceRange: fields.priceRange,
    bedrooms: fields.bedrooms,
    beds: fields.beds,
    bathrooms: fields.bathrooms,
    amenityIds: amenityIdsFromKeys(fields.amenities),
  };
}

/** UI state for FiltersPopup — parsed from URL search params. */
export function parseFiltersFromSearchParams(searchParams: SearchParamsLike): {
  productCodes: string[];
  priceRange: [number, number];
  bedrooms: number | null;
  beds: number | null;
  bathrooms: number | null;
  amenities: string[];
} {
  const min = searchParams.get("minPrice");
  const max = searchParams.get("maxPrice");
  return {
    productCodes: searchParams.getAll("productCodes"),
    priceRange: [
      min ? parseInt(min, 10) : FILTER_MIN_PRICE,
      max ? parseInt(max, 10) : FILTER_MAX_PRICE,
    ],
    bedrooms: (() => {
      const v = searchParams.get("noOfBedrooms");
      return v ? parseInt(v, 10) : null;
    })(),
    beds: (() => {
      const v = searchParams.get("noOfBeds");
      return v ? parseInt(v, 10) : null;
    })(),
    bathrooms: (() => {
      const v = searchParams.get("noOfBathrooms");
      return v ? parseInt(v, 10) : null;
    })(),
    amenities: searchParams
      .getAll("amenityIds")
      .map(Number)
      .filter(Boolean)
      .map((id) => FILTER_AMENITIES.find((a) => a.amenityId === id)?.id ?? "")
      .filter(Boolean),
  };
}

/** API filter fields from URL (use window.location on client for freshest query). */
export function getFilterApiParamsFromSearchParams(
  searchParams: SearchParamsLike
) {
  const productCodes = searchParams.getAll("productCodes");
  const amenityIds = searchParams
    .getAll("amenityIds")
    .map(Number)
    .filter(Boolean);
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const noOfBedrooms = searchParams.get("noOfBedrooms");
  const noOfBeds = searchParams.get("noOfBeds");
  const noOfBathrooms = searchParams.get("noOfBathrooms");

  return {
    ...(productCodes.length > 0 && { productCodes }),
    ...(amenityIds.length > 0 && { amenityIds }),
    ...(minPrice && { minPrice: parseInt(minPrice, 10) }),
    ...(maxPrice && { maxPrice: parseInt(maxPrice, 10) }),
    ...(noOfBedrooms && {
      noOfBedrooms: parseInt(noOfBedrooms, 10),
    }),
    ...(noOfBeds && { noOfBeds: parseInt(noOfBeds, 10) }),
    ...(noOfBathrooms && {
      noOfBathrooms: parseInt(noOfBathrooms, 10),
    }),
  };
}

/** Updates booking params on a URL while keeping filters and other query keys. */
export function mergeBookingIntoSearchParams(
  base: URLSearchParams,
  booking: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    pets: number;
  }
): URLSearchParams {
  const params = new URLSearchParams(base.toString());
  params.set("checkIn", booking.checkIn);
  params.set("checkOut", booking.checkOut);
  params.set("adults", booking.adults.toString());
  params.set("children", booking.children.toString());
  params.set("pets", booking.pets.toString());
  return params;
}
