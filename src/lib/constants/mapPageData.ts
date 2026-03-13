import { MAP_PIN_IMAGES } from "@/constants/mapPinImages";

export type Pin = {
  label: string;
  left: string;
  top: string;
  slug: string;
  images: string[];
  category: string;
  amenities?: string[];
  path?: string;
};

export const MAP_PINS: Pin[] = [
  {
    label: "Go-Karts",
    category: "Go-Karts",
    left: "26%",
    top: "23%",
    slug: "go-carts",
    images: MAP_PIN_IMAGES["GO-KARTS"],
    amenities: [
      "Professional Go-Kart Track",
      "Safety Gear Provided",
      "Timed Racing Sessions",
      "Spectator Viewing Area",
    ],
  },
  {
    label: "Trails",
    category: "Trails",
    left: "19%",
    top: "36%",
    slug: "trails",
    images: [
      "/images/amenities-images/trails-car.webp",
      "/images/amenities-images/hills-drone-trail.webp",
      "/images/contactus-page-images/contact-bg.webp",
      "/images/all-inclusive-experience/guided-trail-rides-3.webp",
      "/images/all-inclusive-experience/guided-trail-rides-4.webp",
    ],
    path: "/amenities/trails",
    amenities: [
      "ATV / UTV Trails",
      "Beginner to Advanced Routes",
      "Guided Trail Options",
      "Scenic Nature Views",
    ],
  },
  {
    label: "RC Track",
    category: "RC Track",
    left: "35%",
    top: "50%",
    slug: "rc-track",
    images: MAP_PIN_IMAGES["RC TRACK"],
    path: "/amenities/rc-track",
    amenities: [
      "Custom RC Racing Track",
      "Electric & Nitro Friendly",
      "Practice Sessions Available",
      "Event Hosting Area",
    ],
  },
  {
    label: "Short Course",
    category: "Short Course",
    left: "44%",
    top: "40%",
    slug: "race-tracks",
    images: MAP_PIN_IMAGES["SHORT COURSE"],
    amenities: [
      "Short Track Racing",
      "High-Speed Corners",
      "Practice & Events",
      "Spectator Zones",
    ],
  },
  {
    label: "Pool Complex",
    category: "Pool Complex",
    left: "29%",
    top: "61%",
    slug: "resort-pool",
    images: MAP_PIN_IMAGES["POOL"],
    path: "/amenities/resort-pool",
    amenities: [
      "Private Pool Cabanas",
      "Poolside Bar",
      "Family / Toddler Pool",
      "Lazy River Access",
    ],
  },
  {
    label: "Cabin Area",
    category: "Cabin Area",
    left: "19%",
    top: "68%",
    slug: "cabin-area",
    images: MAP_PIN_IMAGES["CABINS"],
    path: "/accommodations",
    amenities: [
      "Private Cabins",
      "Air-Conditioned Rooms",
      "Parking Near Cabins",
      "Peaceful Nature Stay",
    ],
  },
  {
    label: "Figure 8 Course",
    category: "Figure 8 Course",
    left: "38%",
    top: "70%",
    slug: "race-tracks",
    images: MAP_PIN_IMAGES["FIGURE 8 COURSE"],
    amenities: [
      "Figure-8 Racing Track",
      "High Adrenaline Turns",
      "Professional Layout",
      "Safety Marshals",
    ],
  },
  {
    label: "Orion's Belt",
    category: "Orion's Belt",
    left: "51%",
    top: "62%",
    slug: "atv-utv-trails",
    images: MAP_PIN_IMAGES["ORION'S BELT"],
    amenities: [
      "Off-Road Adventure Track",
      "Technical Terrain",
      "Training Sessions",
      "Event Ready Course",
    ],
  },
  {
    label: "Boulder Alley",
    category: "Boulder Alley",
    left: "70%",
    top: "70%",
    slug: "race-tracks",
    images: MAP_PIN_IMAGES["DRAG STRIP"],
    amenities: [
      "Rock & Obstacle Course",
      "Technical Driving Zone",
      "Adventure Challenges",
      "Photography Spots",
    ],
  },
  {
    label: "Drag Strip",
    category: "Drag Strip",
    left: "60%",
    top: "81%",
    slug: "drag-strip",
    images: MAP_PIN_IMAGES["DRAG STRIP"],
    path: "/amenities/drag-strip",
    amenities: [
      "Straight Line Drag Racing",
      "Speed Testing Zone",
      "Safety Crew Available",
      "Event Racing Days",
    ],
  },
  {
    label: "Pavilion",
    category: "Pavilion",
    left: "29%",
    top: "80%",
    slug: "pavilion",
    images: MAP_PIN_IMAGES["PAVILION"],
    path: "/amenities/pavilion",
    amenities: [
      "Event Pavilion",
      "Group Gatherings",
      "Shaded Seating Area",
      "Celebration Friendly Space",
    ],
  },
  {
    label: "The Lodge",
    category: "The Lodge",
    left: "14%",
    top: "81%",
    slug: "restaurant",
    images: MAP_PIN_IMAGES["LODGE"],
    path: "/amenities/restaurant",
    amenities: [
      "Restaurant & Dining",
      "Indoor Seating",
      "Relaxation Lounge",
      "Central Park Access",
    ],
  },
  {
    label: "POND CABIN",
    category: "Pond Cabin",
    left: "85%",
    top: "80%",
    slug: "trails",
    images: MAP_PIN_IMAGES["LAKE HOUSE"],
    path: "/accommodations/pond-cabin",
    amenities: [
      "Lake View Stay",
      "Peaceful Surroundings",
      "Photography Spots",
      "Relaxation Area",
    ],
  },
  {
    label: "Entrance",
    category: "Entrance",
    left: "11%",
    top: "95%",
    slug: "entrance",
    images: MAP_PIN_IMAGES["ENTRANCE"],
    amenities: [
      "Main Park Entrance",
      "Parking Area",
      "Information Desk",
      "Easy Access Point",
    ],
  },
];

export const CATEGORY_COLORS: Record<string, string> = {
  "Go-Karts": "#0e1a79",
  Trails: "#6B8E4E",
  "RC Track": " #b92828",
  "Short Course": "#000000",
  "Pool Complex": "#1c6ce4",
  "Cabin Area": " #e4b809",
  "Figure 8 Course": "#000000",
  "Orion's Belt": "#000000",
  "Boulder Alley": "#000000",
  "Drag Strip": "#000000",
  Pavilion: "#AD0EA2",
  "The Lodge": "#860d0d",
  "Pond Cabin": "#653416",
  Entrance: " #0d6831",
};

export const MAP_FILTERS = [
  {
    label: "Pool Complex",
    icon: "/images/svg/pool.svg",
  },
  {
    label: "Cabin Area",
    icon: "/images/svg/cabin.svg",
  },
  {
    label: "Pond Cabin",
    icon: "/images/svg/lakehouse.svg",
  },
  {
    label: "Pavilion",
    icon: "/images/svg/cabin.svg",
  },
  {
    label: "The Lodge",
    icon: "/images/svg/lodge.svg",
  },
  {
    label: "Figure 8 Course",
    icon: "/images/svg/race-track.svg",
  },
  {
    label: "Orion's Belt",
    icon: "/images/svg/race-track.svg",
  },
  {
    label: "Short Course",
    icon: "/images/svg/race-track.svg",
    path: "/amenities/race-tracks",
  },
  {
    label: "Boulder Alley",
    icon: "/images/svg/race-track.svg",
  },
  {
    label: "Drag Strip",
    icon: "/images/svg/race-track.svg",
  },
  {
    label: "RC Track",
    icon: "/images/svg/track.svg",
  },
  {
    label: "Go-Karts",
    icon: "/images/svg/gocart.svg",
  },
  {
    label: "Entrance",
    icon: "/images/svg/park-entrance.svg",
  },
  {
    label: "Trails",
    icon: "/images/svg/entrance.svg",
  },
];
