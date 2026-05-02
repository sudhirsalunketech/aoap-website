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
export const faqData = [
  {
    question: "View Details\u2003",
    answer:
      "Because our standard insurance policy excludes drivers under the age of 21, a $500 Non-Refundable High-Risk Fee applies per cabin/group utilizing a minor driver. This fee is required at check-in and must be paid before the rider may drive — no exceptions.\n \n This surcharge functions as a self-insurance mechanism. Without it, an uninsured minor driver would be personally liable for up to $30,000 in the event of an incident. By paying the High-Risk Surcharge, your group's liability exposure is significantly reduced — typically to $1,500 or the applicable deductible — while still allowing riders ages 16–20 to enjoy the full AOAP Racing Clinic experience. This fee is non-refundable under any circumstances. Guests must be at least 16 years old to operate a vehicle. All drivers must present a valid driver's license or learner's permit prior to participating.",
  },
];
