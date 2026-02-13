export interface AmenityItem {
  name: string;
  iconKey?:
    | "AirConditioning"
    | "Heat"
    | "CeilingFan"
    | "Electricity"
    | "Wifi"
    | "OneKingBed"
    | "PrivateBathroom"
    | "Microwave"
    | "TV"
    | "PrivateShower"
    | "MiniFridge"
    | "Cable";
  included: boolean;
}

export interface AmenityCategory {
  categoryName: string;
  amenities: AmenityItem[];
}

export interface AmenitiesData {
  cabinName: string;
  categories: AmenityCategory[];
}

export const amenitiesData: AmenitiesData[] = [
  {
    cabinName: "Blue Duplex D Cabin",
    categories: [
      {
        categoryName: "Essentials",
        amenities: [
          {
            name: "Air Conditioning",
            iconKey: "AirConditioning",
            included: true,
          },
          { name: "Heat", iconKey: "Heat", included: true },
          { name: "Ceiling Fan", iconKey: "CeilingFan", included: true },
          { name: "Electricity", iconKey: "Electricity", included: true },
          { name: "Wifi", iconKey: "Wifi", included: true },
          { name: "One king bed", iconKey: "OneKingBed", included: true },
        ],
      },
      {
        categoryName: "Specials",
        amenities: [
          {
            name: "Private Bathroom",
            iconKey: "PrivateBathroom",
            included: true,
          },
          { name: "Private Shower", iconKey: "PrivateShower", included: true },
          { name: "Microwave", iconKey: "Microwave", included: true },
          { name: "Mini Fridge", iconKey: "MiniFridge", included: true },
          { name: "TV", iconKey: "TV", included: true },
          { name: "Cable", iconKey: "Cable", included: true },
        ],
      },
    ],
  },
  {
    cabinName: "Trackside Bunk House Cabin",
    categories: [
      {
        categoryName: "Essentials",
        amenities: [
          {
            name: "Air Conditioning",
            iconKey: "AirConditioning",
            included: true,
          },
          { name: "Heat", iconKey: "Heat", included: true },
          { name: "Ceiling Fan", iconKey: "CeilingFan", included: true },
          { name: "Electricity", iconKey: "Electricity", included: true },
          { name: "Wifi", iconKey: "Wifi", included: true },
          { name: "One king bed", iconKey: "OneKingBed", included: true },
        ],
      },
      {
        categoryName: "Specials",
        amenities: [
          {
            name: "Private Bathroom",
            iconKey: "PrivateBathroom",
            included: true,
          },
          { name: "Private Shower", iconKey: "PrivateShower", included: true },
          { name: "Microwave", iconKey: "Microwave", included: true },
          { name: "Mini Fridge", iconKey: "MiniFridge", included: true },
          { name: "TV", iconKey: "TV", included: true },
          { name: "Cable", iconKey: "Cable", included: true },
        ],
      },
    ],
  },
  {
    cabinName: "Another Cabin",
    categories: [
      {
        categoryName: "Essentials",
        amenities: [
          {
            name: "Air Conditioning",
            iconKey: "AirConditioning",
            included: true,
          },
          { name: "Heat", iconKey: "Heat", included: true },
          { name: "Ceiling Fan", iconKey: "CeilingFan", included: true },
          { name: "Electricity", iconKey: "Electricity", included: true },
          { name: "Wifi", iconKey: "Wifi", included: true },
          { name: "One king bed", iconKey: "OneKingBed", included: true },
        ],
      },
      {
        categoryName: "Specials",
        amenities: [
          {
            name: "Private Bathroom",
            iconKey: "PrivateBathroom",
            included: true,
          },
          { name: "Private Shower", iconKey: "PrivateShower", included: true },
          { name: "Microwave", iconKey: "Microwave", included: true },
          { name: "Mini Fridge", iconKey: "MiniFridge", included: true },
          { name: "TV", iconKey: "TV", included: true },
          { name: "Cable", iconKey: "Cable", included: true },
        ],
      },
    ],
  },
];

export const amenitiesNameWithIcon = [
  {
    categoryName: "Essentials",
    amenities: [
      {
        name: "Air Conditioning",
        iconKey: "AirConditioning",
        included: true,
      },
      { name: "Heat", iconKey: "Heat", included: true },
      { name: "Ceiling Fan", iconKey: "CeilingFan", included: true },
      { name: "Electricity", iconKey: "Electricity", included: true },
      { name: "Wifi", iconKey: "Wifi", included: true },
      { name: "One king bed", iconKey: "OneKingBed", included: true },
    ],
  },
  {
    categoryName: "Specials",
    amenities: [
      {
        name: "Private Bathroom",
        iconKey: "PrivateBathroom",
        included: true,
      },
      { name: "Private Shower", iconKey: "PrivateShower", included: true },
      { name: "Microwave", iconKey: "Microwave", included: true },
      { name: "Mini Fridge", iconKey: "MiniFridge", included: true },
      { name: "TV", iconKey: "TV", included: true },
      { name: "Cable", iconKey: "Cable", included: true },
    ],
  },
];
