export const HIDDEN_ACTIVITIES = new Set([
  "Mountain Biking",
  "Gardening 101",
  "Homesteading",
  "Bushcraft / Survival Skills",
  "Hiking",
  "Geocaching",
]);

export const HIDDEN_ADDON_ACTIVITIES = new Set<string>([
  "Supervised Kids Club",
  "Wine Tasting",
  "Art Classes",
  "Pasta Making Class",
  "Sunrise Yoga",
  "Family Photo Session",
  "Jet Skiing",
  "Water Skiing/Wakeboarding",
  "Yocht or Sailboat Excursion",
  "Equestrian Activities",
]);

export const ONSITE_ADDONS = [
  { name: "Supervised Kids Club", price: "$80" },
  { name: "Wine Tasting", price: "$80" },
  { name: "Hat Customization", price: "$40 per hat" },
  { name: "Mixology Class", price: "$20" },
  { name: "Wood Burning Class", price: "$20" },
  { name: "Art Classes", price: "$80" },
  { name: "Pasta Making Class", price: "$80" },
  { name: "Sunrise Yoga", price: "$80" },
  { name: "Family Photo Session", price: "$80" },
  { name: "Couples Massages", price: "$250 per person" },
] as const;

export const OFFSITE_ADDONS = [
  { name: "Gigging Charter", price: "$250 per person" },
  { name: "Bowfishing Charter", price: "$250 per person" },
  { name: "Fishing Charter", price: "$250 per person" },
  { name: "Jet Skiing", price: "$80" },
  { name: "Water Skiing/Wakeboarding", price: "$80" },
  { name: "Yocht or Sailboat Excursion", price: "$80" },
  { name: "Equestrian Activities", price: "$80" },
] as const;
