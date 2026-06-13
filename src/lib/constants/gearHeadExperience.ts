type Feature = {
  title: string;
  desc?: string;
  iconSrc: string;
  iconAlt: string;
  active?: boolean;
  imageUrl?: string;
  imageUrls?: string[];
};

export const FEATURES: Feature[] = [
  {
    title: "Premium Custom Cabins",
    // desc: "Relax in private cabins for 2 to 6 guests. These rustic-modern home bases keep you steps from the action.",
    active: true,
    imageUrl: "/images/stays/luxury-family-cabins-4.webp",
    imageUrls: [
      "/images/stays/luxury-family-cabins-5.webp",
      "/images/stays/luxury-family-cabins-6.webp",
      "/images/stays/luxury-family-cabins-3.webp",
      "/images/stays/premium-custom-cabins-1.webp",
      "/images/stays/premium-custom-cabins-3.webp",
      "/images/stays/premium-custom-cabins-2.webp",
      "/images/stays/track-cabin-1.webp",
      "/images/stays/premium-custom-cabins-4.webp",
      "/images/stays/premium-king-2-beds-outside.webp",
      "/images/stays/premium-onebedroom-kingbed-v1-3.webp",
      "/images/stays/premium-onebedroom-kingbed-v1-2.webp",
      "/images/stays/premium-onebedroom-kingbed-v1-4.webp",
      "/images/stays/lakehouse-cabin-3.webp",
      "/images/stays/lakehouse-cabin-2.webp",
      "/images/stays/lake-cabin-image.webp",
      "/images/lakehouse-cabin.webp",
      "/images/amenities-images/cabin-1.webp",
    ],
    iconSrc: "/images/svg/camping-tent-1.svg",
    iconAlt: "Cabins",
  },
  {
    title: "Chef-Curated Dining",
    // desc: "Enjoy Continental Breakfast, to-go lunch, and gourmet 3-course dinners. Every meal is included from check-in to check-out.",
    imageUrl: "/images/adventure-food-images/sit-down-dinner-8.webp",
    imageUrls: [
      "/images/adventure-food-images/sit-down-dinner-8.webp",
      "/images/adventure-food-images/sit-down-dinner-9.webp",
      "/images/adventure-food-images/sit-down-dinner-7.webp",
      "/images/adventure-food-images/sit-down-dinner-6.webp",
      "/images/adventure-food-images/sit-down-dinner-4-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-3-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-1-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-2-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-5-v2.webp",
    ],
    iconSrc: "/images/gearhead-section-images/food-icon.png",
    iconAlt: "Dining",
  },
  {
    title: "Pro-Level Racing Clinics",
    // desc: "Master our professional tracks with a Polaris RZR SxS. Your stay includes daily, expert-led 2-hour high-octane sessions.",
    imageUrl: "/images/gearhead-section-images/water-atv-gearhead.webp",
    imageUrls: [
      // "/images/gearhead-section-images/water-atv-gearhead.webp",
      // "/images/gearhead-section-images/racing-clinic-3.webp",
      // "/images/gearhead-section-images/racing-clinic-1.webp",
      // "/images/gearhead-section-images/racing-clinic-2.webp",
      // "/images/gearhead-section-images/racing-clinic-4.webp",
      "/images/gearhead-section-images/pro-racing-1.webp",
      "/images/gearhead-section-images/pro-racing-2.webp",
      "/images/gearhead-section-images/pro-racing-3.webp",
      "/images/gearhead-section-images/pro-racing-4.webp",
      "/images/gearhead-section-images/pro-racing-5.webp",
      "/images/gearhead-section-images/pro-racing-6.webp",
      "/images/gearhead-section-images/pro-racing-7.webp",
      "/images/gearhead-section-images/pro-racing-8.webp",
    ],
    iconSrc: "/images/svg/quad-racing-icon.svg",
    iconAlt: "Racing",
  },
  {
    title: "Off-Road Expeditions",
    // desc: "Experience guided trail and adrenaline-packed night rides through scenic creeks. We provide all gear and guides for your adventure.",
    imageUrl: "/images/webp-images/offroad-webp/gearhead-straight-road.webp",
    imageUrls: [
      // "/images/gearhead-section-images/trails-4.webp",
      // "/images/gearhead-section-images/trails-5.webp",
      // "/images/gearhead-section-images/trails-1.webp",
      "/images/all-inclusive-experience/guided-trail-rides-5.webp",
      "/images/gearhead-section-images/water-atv-gearhead.webp",
      "/images/gearhead-section-images/racing-clinic-3.webp",
      "/images/all-inclusive-experience/excursion-to-disney-7.webp",
      "/images/all-inclusive-experience/excursion-to-disney-5.webp",
      "/images/gearhead-section-images/off-road-expeditions-1.webp",
      "/images/gearhead-section-images/off-road-expeditions-2.webp",
    ],
    iconSrc: "/images/svg/mountain-bike.svg",
    iconAlt: "Off-Road",
  },
  {
    title: "The Adventure Hub",
    // desc: "Fuel your competitive side with high-speed Go-Karts, a custom RC track, and an Arcade. Test your skill with Archery and Axe Throwing.",
    imageUrl: "/images/map/go-karting-1.webp",
    imageUrls: [
      "/images/map/go-karting-2.webp",
      "/images/gearhead-section-images/accordion-4.webp",
      "/images/gearhead-section-images/adventure-hub-1.webp",
      "/images/gearhead-section-images/adventure-hub-2.webp",
      "/images/gearhead-section-images/adventure-hub-3.webp",
      "/images/gearhead-section-images/adventure-hub-4.webp",
      "/images/gearhead-section-images/adventure-hub-5.webp",
      "/images/gearhead-section-images/adventure-hub-6.webp",
    ],
    iconSrc: "/images/gearhead-section-images/amenities-track.png",
    iconAlt: "Adventure Hub",
  },
  {
    title: "Pool & Lazy River",
    // desc: "Recharge at our seasonal pool complex featuring a scenic lazy river. It is the perfect spot to cool off between adventures.",
    imageUrl: "/images/map/pool-1.webp",
    imageUrls: [
      "/images/map/pool-2.webp",
      "/images/map/pool-3.webp",
      "/images/map/pool-4.webp",
      "/images/map/pool-5.webp",
      "/images/map/pool-6.webp",
      "/images/map/pool-7.webp",
      "/images/map/pool-8.webp",
    ],
    iconSrc: "/images/gearhead-section-images/pool-complex.png",
    iconAlt: "Pool",
  },
  {
    title: "Family-Focused Amenities",
    // desc: "Enjoy toddler SxS tracks, baby Highland cow encounters, and our splash pad. Relax with nightly bonfires and s'mores by the fire.",
    imageUrl: "/images/webp-images/gearhead-toddler/family-focused-6.webp",
    imageUrls: [
      "/images/webp-images/gearhead-toddler/family-focused-2.webp",
      "/images/webp-images/gearhead-toddler/family-focused-4.webp",
      "/images/webp-images/gearhead-toddler/family-focused-6.webp",
      "/images/webp-images/gearhead-toddler/family-focused-7.webp",
      "/images/gearhead-section-images/bonfire-smores-1.webp",
      "/images/gearhead-section-images/bonfire-smores-2.webp",
    ],
    iconSrc: "/images/svg/bonfire.svg",
    iconAlt: "Family",
  },
  {
    title: "Full-Service Concierge",
    // desc: "Our dedicated team handles everything from itinerary reservations to seamless check-in and checkout. We make your stay effortless.",
    imageUrl: "/images/cta-checkout.webp",
    imageUrls: ["/images/cta-checkout.webp"],
    iconSrc: "/images/svg/employee-1.svg",
    iconAlt: "Concierge",
  },
];

export const HERO_BG_URL = "/images/gearhead-bg.webp";
export const DEFAULT_FEATURE_IMAGE_URL =
  "/images/gearhead-section-images/accordion-1.webp";
