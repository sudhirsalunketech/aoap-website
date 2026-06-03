type SearchParamsLike = Pick<URLSearchParams, "get" | "getAll">;

/**
 * Counts applied filter groups — mirrors listings `fetchBulkProductPricing` spread logic:
 * one count per param group (not per individual product code / amenity).
 */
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
