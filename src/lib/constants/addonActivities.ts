export const HIDDEN_ACTIVITIES = new Set([
  "Mountain Biking",
  "Gardening 101",
  "Homesteading",
  "Bushcraft / Survival Skills",
  "Hiking",
  "Geocaching",
]);

export type AddonActivity = {
  name: string;
  price: string;
  /** When set, `price` is shown as a link (e.g. "View prices"). */
  priceHref?: string;
};

export const HIDDEN_ADDON_ACTIVITIES = new Set<string>([
  "Supervised Kids Club",
  "Wine Tasting",
  "Art Classes",
  "Pasta Making Class",
  "Sunrise Yoga",
  "Family Photo Session",
  "Gigging Charter",
  "Bowfishing Charter",
  "Jet Skiing",
  "Water Skiing/Wakeboarding",
  "Yocht or Sailboat Excursion",
  "Equestrian Activities",
  "In-Cabin Massage",
]);

export const ONSITE_ADDONS: AddonActivity[] = [
  { name: "Supervised Kids Club", price: "$80" },
  { name: "Wine Tasting", price: "$80" },
  {
    name: "Hat Bar Customization",
    price: "View prices",
    priceHref: `${process.env.NEXT_PUBLIC_S3_BASE_URL}/aoap-hat-bar-price-list.png`,
  },
  // { name: "Mixology Class", price: "$20" },
  // { name: "Wood Burning Class", price: "$20" },
  { name: "Art Classes", price: "$80" },
  { name: "Pasta Making Class", price: "$80" },
  { name: "Sunrise Yoga", price: "$80" },
  { name: "Family Photo Session", price: "$80" },
  { name: "In-Cabin Massage", price: "$250" },
];

export const OFFSITE_ADDONS: AddonActivity[] = [
  { name: "Gigging Charter", price: "$250" },
  { name: "Bowfishing Charter", price: "$250" },
  { name: "Fishing Charter", price: "$250" },
  { name: "Gun-Shooting Experience", price: "$250" },
  // { name: "Fishing Experience", price: "$250" },
  { name: "Jet Skiing", price: "$80" },
  { name: "Water Skiing/Wakeboarding", price: "$80" },
  { name: "Yocht or Sailboat Excursion", price: "$80" },
  { name: "Equestrian Activities", price: "$80" },
];
