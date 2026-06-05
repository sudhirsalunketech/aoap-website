export const FILTER_MIN_PRICE = 0;
export const FILTER_MAX_PRICE = 10000;
export const FILTER_PRICE_STEP = 100;

export type FilterStayType = {
  label: string;
  productCode: string;
};

/** TODO: Verify productCode values with backend */
export const FILTER_STAY_TYPES: FilterStayType[] = [
  { label: "Duplex Cabins", productCode: "CABINS_DUP_FEN" },
  { label: "Dry Cabins", productCode: "CABINS_DRY" },
  { label: "Lakehouse Cabin", productCode: "CABINS_LAKEHOUSE" },
  { label: "Family Cabins", productCode: "CABINS_FAMILY" },
  { label: "Trackside Cabins", productCode: "CABINS_TRACKSIDE" },
  { label: "Luxury One Bedroom", productCode: "CABINS_LUXURY_1BR" },
];

export type FilterAmenityOption = {
  id: string;
  amenityId: number;
  label: string;
  icon: string;
};

/** TODO: Verify amenityId values with backend */
export const FILTER_AMENITIES: FilterAmenityOption[] = [
  {
    id: "air-conditioning",
    amenityId: 5,
    label: "Air Conditioning",
    icon: "/icons/air-conditioning.svg",
  },
  {
    id: "electricity",
    amenityId: 6,
    label: "Electricity",
    icon: "/icons/power-cable.svg",
  },
  {
    id: "heat",
    amenityId: 7,
    label: "Heat",
    icon: "/icons/thermometer.svg",
  },
  {
    id: "wifi",
    amenityId: 8,
    label: "WiFi",
    icon: "/icons/wifi-rounded-border.svg",
  },
  {
    id: "ceiling-fan",
    amenityId: 9,
    label: "Ceiling Fan",
    icon: "/icons/fan.svg",
  },
  {
    id: "king-size-bed",
    amenityId: 10,
    label: "King Size Bed",
    icon: "/icons/bed.svg",
  },
];

export type FilterCabinViewOption = {
  id: string;
  label: string;
};

export const FILTER_CABIN_VIEWS: FilterCabinViewOption[] = [
  { id: "track-side", label: "Track Side" },
  { id: "lake-view", label: "Lake View" },
  { id: "trail-view", label: "Trail View" },
];
