/* ================= TYPES ================= */

export type AmenityCategory = "HIGHLIGHTS" | "ALL_INCLUSIVE";

export type AmenityCode =
  | "SELF_CHECKIN"
  | "EXTRA_SPACIOUS"
  | "ALL_INCLUSIVE_PACKAGE"
  | "ALL_YOU_CAN_EAT"
  | "PRIVATE_CABANA"
  | "EXCURSION_TICKET"
  | "CHARCUTERIE_BOARD"
  | "PHOTO_SESSION"
  | "CONCIERGE_SERVICE"
  | "RC_RENTAL"
  | "CIGAR_LOUNGE"
  | "LIMITED_EDITION_MERCH"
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
  iconSrc: string;
};

/* ================= DATA ================= */

export const AMENITY_ICON_MAP: Record<AmenityCode, AmenityConfig> = {
  SELF_CHECKIN: {
    code: "SELF_CHECKIN",
    label: "Self check-in",
    description: "Check yourself in with the smartlock.",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/door.svg",
  },

  EXTRA_SPACIOUS: {
    code: "EXTRA_SPACIOUS",
    label: "Extra spacious",
    description:
      "Guests love this cabin's spaciousness for a comfortable stay.",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/storage.svg",
  },

  ALL_INCLUSIVE_PACKAGE: {
    code: "ALL_INCLUSIVE_PACKAGE",
    label: "All Inclusive Package",
    description: "Meals, activities & premium experiences included.",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/infinity.svg",
  },

  ALL_YOU_CAN_EAT: {
    code: "ALL_YOU_CAN_EAT",
    label: "All-you-can-eat (Breakfast, Lunch & Dinner)",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/cabin-images/eat.svg",
  },

  EXCURSION_TICKET: {
    code: "EXCURSION_TICKET",
    label: "One guided excursion ticket",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/cabin-images/excrusion-ticket.svg",
  },

  PRIVATE_CABANA: {
    code: "PRIVATE_CABANA",
    label: "Private Cabana",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/svg/beach-cabana-1.svg",
  },

  CHARCUTERIE_BOARD: {
    code: "CHARCUTERIE_BOARD",
    label: "Charcuterie Board",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/svg/charcuterie-1.svg",
  },

  PHOTO_SESSION: {
    code: "PHOTO_SESSION",
    label: "1-hour photo session",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/svg/video-camera-1.svg",
  },

  CONCIERGE_SERVICE: {
    code: "CONCIERGE_SERVICE",
    label: "Full concierge service for your entire stay",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/svg/employee-1.svg",
  },

  RC_RENTAL: {
    code: "RC_RENTAL",
    label: "RC rental",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/cabin-images/rc-track.svg",
  },

  CIGAR_LOUNGE: {
    code: "CIGAR_LOUNGE",
    label: "Cigar lounge access",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/cabin-images/cigar-lounge.svg",
  },

  LIMITED_EDITION_MERCH: {
    code: "LIMITED_EDITION_MERCH",
    label: "Limited edition merch package",
    category: "ALL_INCLUSIVE",
    iconSrc: "/images/svg/merchandising-1.svg",
  },

  AIR_CONDITIONING: {
    code: "AIR_CONDITIONING",
    label: "Air conditioning",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/ac.svg",
  },

  ELECTRICITY: {
    code: "ELECTRICITY",
    label: "Electricity",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/plug.svg",
  },

  WIFI: {
    code: "WIFI",
    label: "Wifi",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/wifi.svg",
  },

  CEILING_FAN: {
    code: "CEILING_FAN",
    label: "Ceiling fan",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/fan.svg",
  },

  KING_BED: {
    code: "KING_BED",
    label: "King bed",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/bed.svg",
  },

  PRIVATE_BATHROOM: {
    code: "PRIVATE_BATHROOM",
    label: "Private bathroom",
    category: "HIGHLIGHTS",
    iconSrc: "/icons/private-bathroom.svg",
  },

  PRIVATE_SHOWER: {
    code: "PRIVATE_SHOWER",
    label: "Private shower",
    category: "HIGHLIGHTS",
    iconSrc: "/images/svg/bathtub.svg",
  },

  MICROWAVE: {
    code: "MICROWAVE",
    label: "Microwave",
    category: "HIGHLIGHTS",
    iconSrc: "/images/svg/microwave.svg",
  },

  MINI_FRIDGE: {
    code: "MINI_FRIDGE",
    label: "Mini fridge",
    category: "HIGHLIGHTS",
    iconSrc: "/images/svg/fridge.svg",
  },

  TV: {
    code: "TV",
    label: "TV",
    category: "HIGHLIGHTS",
    iconSrc: "/images/cabin-images/TV.svg",
  },

  CABLE: {
    code: "CABLE",
    label: "Cable",
    category: "HIGHLIGHTS",
    iconSrc: "/icons/cables.svg",
  },
};
