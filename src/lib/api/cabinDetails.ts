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
      people?: number | null;
      no_of_beds?: number | null;
      no_of_bedrooms?: number | null;
      no_of_bathrooms?: number | null;
      all_inc_package?: string[] | null;
    } | null;
    productImages?: string[] | null;
  };
  units?: CabinDetailUnit[];
  unitCount?: number;
  amenities?: CabinDetailAmenity[];
  amenityCount?: number;
  productPolicies?: CabinDetailPolicy[];
};

export type CabinDetailApiResponse = {
  status: boolean;
  message: string;
  data: CabinDetailResponse;
};

export const fetchCabinDetail = async (
  productId: number
): Promise<CabinDetailApiResponse> => {
  const response = (await axiosAPI.get<CabinDetailApiResponse>(
    `/catalog/detail/${productId}`
  )) as unknown as CabinDetailApiResponse;

  return response;
};
