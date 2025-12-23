import {
  Bath,
  Bed,
  Camera,
  DoorOpen,
  Fan,
  Home,
  Microwave,
  Monitor,
  Mountain,
  Radio,
  Refrigerator,
  Shirt,
  ShowerHead,
  Sofa,
  Sparkles,
  Tent,
  Tv,
  User,
  Utensils,
  UtensilsCrossed,
  Wifi,
  Wind,
  Zap,
} from "lucide-react";

/* ================= TYPES ================= */

export type AmenityCategory = "HIGHLIGHTS" | "ALL_INCLUSIVE";

// amenityIconMap.ts

export type AmenityCode =
  | "SELF_CHECKIN"
  | "EXTRA_SPACIOUS"
  | "ALL_INCLUSIVE_PACKAGE"
  | "ALL_YOU_CAN_EAT"
  | "PRIVATE_CABANA"
  | "CHARCUTERIE_BOARD"
  | "PHOTO_SESSION"
  | "CONCIERGE_SERVICE"
  | "GUIDED_EXCURSION"
  | "RC_RENTAL"
  | "CIGAR_LOUNGE"
  | "LIMITED_EDITION_MERCH"
  // Add these new codes here:
  | "AIR_CONDITIONING"
  | "ELECTRICITY"
  | "WIFI"
  | "CEILING_FAN"
  | "KING_BED"
  | "PRIVATE_BATHROOM"
  | "PRIVATE_SHOWER"
  | "MICROWAVE"
  | "MINI_FRIDGE"
  | "TV"
  | "CABLE";

export type AmenityConfig = {
  code: AmenityCode;
  label: string;
  description?: string;
  category: AmenityCategory;
  Icon: React.ComponentType<{ className?: string }>;
};

/* ================= DATA ================= */

export const AMENITY_ICON_MAP: Record<AmenityCode, AmenityConfig> = {
  SELF_CHECKIN: {
    code: "SELF_CHECKIN",
    label: "Self check-in",
    description: "Check yourself in with the smartlock.",
    category: "HIGHLIGHTS",
    Icon: DoorOpen,
  },

  EXTRA_SPACIOUS: {
    code: "EXTRA_SPACIOUS",
    label: "Extra spacious",
    description:
      "Guests love this cabin’s spaciousness for a comfortable stay.",
    category: "HIGHLIGHTS",
    Icon: Home,
  },

  ALL_INCLUSIVE_PACKAGE: {
    code: "ALL_INCLUSIVE_PACKAGE",
    label: "All Inclusive Package",
    description: "Meals, activities & premium experiences included.",
    category: "HIGHLIGHTS",
    Icon: Sparkles,
  },

  ALL_YOU_CAN_EAT: {
    code: "ALL_YOU_CAN_EAT",
    label: "All-you-can-eat meals",
    category: "ALL_INCLUSIVE",
    Icon: Utensils,
  },

  PRIVATE_CABANA: {
    code: "PRIVATE_CABANA",
    label: "Private Cabana",
    category: "ALL_INCLUSIVE",
    Icon: Tent,
  },

  CHARCUTERIE_BOARD: {
    code: "CHARCUTERIE_BOARD",
    label: "Charcuterie Board",
    category: "ALL_INCLUSIVE",
    Icon: UtensilsCrossed,
  },

  PHOTO_SESSION: {
    code: "PHOTO_SESSION",
    label: "1-hour photo session",
    category: "ALL_INCLUSIVE",
    Icon: Camera,
  },

  CONCIERGE_SERVICE: {
    code: "CONCIERGE_SERVICE",
    label: "Full concierge service",
    category: "ALL_INCLUSIVE",
    Icon: User,
  },

  GUIDED_EXCURSION: {
    code: "GUIDED_EXCURSION",
    label: "Guided excursion ticket",
    category: "ALL_INCLUSIVE",
    Icon: Mountain,
  },

  RC_RENTAL: {
    code: "RC_RENTAL",
    label: "RC rental",
    category: "ALL_INCLUSIVE",
    Icon: Radio,
  },

  CIGAR_LOUNGE: {
    code: "CIGAR_LOUNGE",
    label: "Cigar lounge access",
    category: "ALL_INCLUSIVE",
    Icon: Sofa,
  },

  LIMITED_EDITION_MERCH: {
    code: "LIMITED_EDITION_MERCH",
    label: "Limited edition merch package",
    category: "ALL_INCLUSIVE",
    Icon: Shirt,
  },
  AIR_CONDITIONING: {
    code: "AIR_CONDITIONING",
    label: "Air conditioning",
    category: "HIGHLIGHTS", // or create a new category if needed
    Icon: Wind,
  },
  ELECTRICITY: {
    code: "ELECTRICITY",
    label: "Electricity",
    category: "HIGHLIGHTS",
    Icon: Zap,
  },
  WIFI: {
    code: "WIFI",
    label: "Wifi",
    category: "HIGHLIGHTS",
    Icon: Wifi,
  },
  CEILING_FAN: {
    code: "CEILING_FAN",
    label: "Ceiling fan",
    category: "HIGHLIGHTS",
    Icon: Fan,
  },
  KING_BED: {
    code: "KING_BED",
    label: "King bed",
    category: "HIGHLIGHTS",
    Icon: Bed,
  },
  PRIVATE_BATHROOM: {
    code: "PRIVATE_BATHROOM",
    label: "Private bathroom",
    category: "HIGHLIGHTS",
    Icon: Bath,
  },
  PRIVATE_SHOWER: {
    code: "PRIVATE_SHOWER",
    label: "Private shower",
    category: "HIGHLIGHTS",
    Icon: ShowerHead,
  },
  MICROWAVE: {
    code: "MICROWAVE",
    label: "Microwave",
    category: "HIGHLIGHTS",
    Icon: Microwave,
  },
  MINI_FRIDGE: {
    code: "MINI_FRIDGE",
    label: "Mini fridge",
    category: "HIGHLIGHTS",
    Icon: Refrigerator,
  },
  TV: {
    code: "TV",
    label: "TV",
    category: "HIGHLIGHTS",
    Icon: Tv,
  },
  CABLE: {
    code: "CABLE",
    label: "Cable",
    category: "HIGHLIGHTS",
    Icon: Monitor,
  },
};
