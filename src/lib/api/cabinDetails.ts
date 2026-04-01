import axiosAPI from "./axios";

export type CabinDetailAmenity = {
  amenityId: number;
  amenityName: string;
  propertyAmenityCode?: string | null;
  propertyAmenityDescription?: string | null;
};

export type CabinDetailUnit = {
  unitId: string;
  unitCode: string;
  unitName: string;
  unitStatus: string;
};

export type CabinDetailPolicy = {
  policyId: string;
  checkInTime?: string | null;
  checkOutTime?: string | null;
  petsAllowed?: boolean | null;
  wheelchairAccessible?: boolean | null;
  smokingAllowed?: boolean | null;
  cancellationPolicy?: string | null;
};

export type CabinDetailResponse = {
  catalog: {
    productId: number;
    productName: string;
    productTitle: string;
    productCode: string;
    productDescription?: string | null;
    productOverview?: string | null;
    attributes?: {
      no_of_beds?: number | null;
      no_of_bedrooms?: number | null;
      no_of_bathrooms?: number | null;
      people?: number | null;
      maxGuests?: number | null;
      [key: string]: unknown;
    } | null;
    productImages?: string[] | null;
  };
  units?: CabinDetailUnit[];
  unitCount?: number;
  amenities?: CabinDetailAmenity[];
  amenityCount?: number;
  productPolicies?: CabinDetailPolicy[];
};

export const fetchCabinDetail = async (
  id: number | string
): Promise<CabinDetailResponse> => {
  const response = await axiosAPI.get<CabinDetailResponse>(
    `/catalog/detail/${id}`
  );
  return response as unknown as CabinDetailResponse;
};
