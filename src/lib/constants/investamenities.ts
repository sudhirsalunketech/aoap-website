export type InvestAmenityStat = {
  value: string;
  label: string;
};

export type InvestAmenity = {
  label: string;
};

export const INVEST_AMENITIES_COPY = {
  titlePrefix: "This Isn’t a Concept. ",
  titleHighlight: "It’s Already Running.",
  description:
    "You're not funding a startup. You're buying into a resort that's already open. America's Outdoor Adventure Park — 383 acres, Jay, Oklahoma — all-inclusive adventure resort. Already built, already cash-flowing, already attracting guests from across the country and internationally.",
  amenitiesTitle: "All-inclusive guest amenities",
  ctaText: "Book Your Call",
  disclaimer: "Accredited investors only • $250K minimum",
} as const;

export const INVEST_AMENITIES_STATS: InvestAmenityStat[] = [
  { value: "383", label: "Acres" },
  { value: "70", label: "Cabins at full build-out" },
  { value: "60M+", label: "Social views in 2 months" },
  { value: "80%+", label: "Family cabin occupancy (peak)" },
];

export const INVEST_AMENITIES: InvestAmenity[] = [
  { label: "Polaris RZR Side-by-Sides" },
  { label: "Racing Clinics" },
  { label: "Trail Rides" },
  { label: "3 Meals Daily" },
  { label: "Pool" },
  { label: "Go-Karts" },
  { label: "Archery" },
  { label: "Axe Throwing" },
  { label: "Animal Encounters" },
  { label: "Official Polaris Adventures Partner" },
  { label: "Expert Management Team" },
];

export const INVEST_AMENITIES_ASSETS = {
  imageSrc: "/images/webp-images/invest-resort.webp",
  imageAlt: "AOA resort amenities and guest experience",
  ctaArrowIconSrc: "/icons/arrow_forward.svg",
} as const;
