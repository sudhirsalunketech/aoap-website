import { getSiteBaseUrl } from "./site-url";

type SeoEntry = {
  title: string;
  description: string;
};

const HOME_SEO: SeoEntry = {
  title: "Ultimate All-Inclusive Outdoor Adventure Resort in Jay, OK",
  description:
    "All-inclusive stay at an outdoor adventure resort. Food, beverages, SXS rides, and activities included. VIP service. Simple, quick booking for your getaway.",
};

const SEO_BY_PATH: Record<string, SeoEntry> = {
  "/": HOME_SEO,
  "/about-us": {
    title: "Your Ultimate Outdoor Adventure Park in Oklahoma City",
    description:
      "Explore our outdoor adventure park for all ages. Don't miss the top adventure park near Oklahoma City. Enjoy best all-inclusive rates with SXS excursions.",
  },
  "/accommodations": {
    title: "Best All Inclusive Resort Accommodations at AOA Park",
    description:
      "AOA Park near OKC is perfect for your all inclusive family vacation. Resort offering comfortable cabins, outdoor adventure, memories for a lifetime. Book now!",
  },
  "/amenities": {
    title: "Experience Best Resort Facilities and Amenities at AOA Park",
    description:
      "Embark on a seamless offroad adventure vacation with Food, Beverage, Excursion and Activities All Inclusive Offer. Resort with pools, dining, and more!",
  },
  "/lodge-restaurant-and-bar": {
    title: "Family-Friendly Lodge, Restaurant & Bar at AOA Park",
    description:
      "AOA Park's lodge restaurant and bar: delicious meals, live music, and unforgettable dining experiences. Reserve your table for an exceptional night.",
  },
  "/map": {
    title: "Explore Our Adventure Resort Map for Thrills & Amenities",
    description:
      "AOA Park adventure resort map: easily navigate attractions, dining, and amenities to enhance your outdoor experience. Download your guide now.",
  },
  "/privacy-policy": {
    title: "AOA Park Privacy Policy | Your Safety and Privacy First",
    description:
      "AOA Park is committed to protecting visitor information with transparent security practices and safe handling of personal data. Review our privacy policy to learn more!",
  },
  "/rules-and-policies": {
    title: "Read Our Rules & Policies | Visitor Guidelines Simplified",
    description:
      "AOA Park provides clear rules and policies for all visitors. Follow guidelines to enjoy a safe, organized, and memorable park visit. Plan ahead now!",
  },
  "/terms-of-use": {
    title: "AOA Park Terms of Use | Official Rules & Policies",
    description:
      "Read our website terms of use for safe, fair, and responsible access. Read the policies to understand your rights. Stay informed and browse wisely.",
  },
  "/terms-and-conditions": {
    title: "AOA Park Terms of Use | Official Rules & Policies",
    description:
      "Read our website terms of use for safe, fair, and responsible access. Read the policies to understand your rights. Stay informed and browse wisely.",
  },
  "/careers": {
    title: "Join the Team - Careers at America's Outdoor Adventure Park",
    description:
      "Love adventure and new challenges? Join AOA Park's team and grow your career, embrace excitement, unleash your potential, and make every day unforgettable!",
  },
  "/career-page": {
    title: "Join the Team - Careers at America's Outdoor Adventure Park",
    description:
      "Love adventure and new challenges? Join AOA Park's team and grow your career, embrace excitement, unleash your potential, and make every day unforgettable!",
  },
  "/contact-us": {
    title: "Reach Out to AOA Park - Your Adventure Starts Here",
    description:
      "Get in touch with AOA Park for all your inquiries about all-inclusive accommodations and SXS excursions in Jay, Oklahoma. Contact us today to learn more.",
  },
  "/faq": {
    title: "Frequently Asked Questions for AOA Park Guests and Visitors",
    description:
      "Frequently asked questions: How to get to America's Outdoor Adventure Park, rates, excursions, family-friendly details, and more for your SXS getaway!",
  },
  "/fishing-experience": {
    title:
      "Paddlefish Fishing at Grand Lake | America's Outdoor Adventure Park",
    description:
      "Snag a prehistoric paddlefish on Grand Lake — home to the world's largest population. All-inclusive packages. Book your expedition at AOAPark.com.",
  },
  "/faqs": {
    title: "Frequently Asked Questions for AOA Park Guests and Visitors",
    description:
      "Frequently asked questions: How to get to America's Outdoor Adventure Park, rates, excursions, family-friendly details, and more for your SXS getaway!",
  },
  "/invest-in-aoap-survey": {
    title: "Join AOA Park Investor Survey for Exclusive Benefits",
    description:
      "Participate in the AOA Park investor survey to discover valuable opportunities for passive income, asset ownership, and tax perks. Get involved today!",
  },
  "/amenities/guided-night-rides": {
    title: "Guided Night UTV Offroad Adventures in Disney OK",
    description:
      "Ride after dark on Disney Oklahoma trails with guided UTV offroad adventures. A true off road experience built for enthusiasts seeking action near you.",
  },
  "/amenities/excursion-to-disney-oklahoma": {
    title: "Guided Off Road Trail Rides | Oklahoma Night UTV Tours",
    description:
      "Join guided off road trail rides in Oklahoma with expert led night tours. Ride Polaris RZR trails built for off road enthusiasts seeking a real experience.",
  },
};

export function getSeoMetadata(pathname: string): SeoEntry {
  return SEO_BY_PATH[pathname] ?? HOME_SEO;
}

export function getCanonicalUrl(pathname: string): string {
  const normalizedPath =
    pathname === "/" ? "/" : `/${pathname.replace(/^\/+/, "")}`;
  return `${getSiteBaseUrl()}${normalizedPath === "/" ? "" : normalizedPath}`;
}

const AMENITY_SEO_BY_SLUG: Record<string, SeoEntry> = {
  "rc-track": {
    title: "Experience the Best Outdoor RC Car Race Track at AOA Park",
    description:
      "Speed through sharp turns on one of the largest outdoor RC race tracks in Oklahoma at an all-inclusive resort with fast RC racing, activities and excursions.",
  },
  "exclusive-cabanas": {
    title: "Take a Break Between Thrills in Private Poolside Cabanas",
    description:
      "Amidst Oklahoma's lush Green Country, America's Outdoor Adventure Park redefines luxurious adventure travel with its private poolside cabanas.",
  },
  "atv-utv-trails": {
    title: "Off Road Trails at AOA Park for ATV and UTV Riders",
    description:
      "Explore off-road ATV and UTV trails at AOA Park. Enjoy safe, adventure-filled rides on scenic trails designed for all skill levels. Plan your ride today.",
  },
  washbay: {
    title: "ATV and UTV Wash Bays for Riders at AOA Park",
    description:
      "Clean your ATV or UTV at our resort wash bays. Rinse off dirt and mud after a trail ride to keep your vehicle spotless and ready for the next adventure.",
  },
  "cigar-and-vip-lounge": {
    title: "Cigar Lounge in Oklahoma City at AOA Park VIP Lounge",
    description:
      "Unwind at the AOA Park VIP cigar lounge near Oklahoma City. Enjoy a relaxed seating, and a quiet place to recharge during your outdoor adventure stay.",
  },
  store: {
    title: "General Store at AOA Park for Unique Souvenirs and Supplies",
    description:
      "Find snacks, drinks, camping supplies, branded gear, trail passes, event tickets, and rental help at our General Store to prepare for a smooth adventure day.",
  },
  restaurant: {
    title: "Main Lodge and Cozy Lounge at AOA Park Resort",
    description:
      "Relax in our cozy lounge with comfortable seating and space to recharge. Visit the Main Lodge for food, guest support, and helpful services during your stay.",
  },
  pavilion: {
    title: "Pavilion Venue and Gardens for Outdoor Events - AOA Park",
    description:
      "Host weddings and events in our pavilion venue and gardens with space for 300 guests. Enjoy open seating, easy rentals, and lodging options for groups.",
  },
  playground: {
    title: "Explore Kids Playground & Splash Pad at AOA Park",
    description:
      "Let kids enjoy endless outdoor fun at our playground and splash pad, with shaded seating nearby so families can relax while little ones play all summer.",
  },
  bathhouse: {
    title: "Public Bath House for Easy Clean Ups at AOA Park",
    description:
      "Freshen up at AOAPark's public bathhouse. Enjoy clean restrooms, hot showers, and modern amenities included with your stay or day pass during your visit.",
  },
  trails: {
    title: "Creek and Spring Trail Paths to Hidden Natural Spots",
    description:
      "Explore creek trail routes and spring trail paths that lead to clear water spots at AOA Park. Plan your visit today for a quiet nature break.",
  },
  "pool-side-bar": {
    title: "Poolside Bar Drinks and Sun Deck Views at AOA Park",
    description:
      "Sip cold drinks at the resort pool bar at AOA Park and enjoy light bites by the water. Take a calm break during your visit. Plan your stop now.",
  },
  "resort-pool": {
    title: "Enjoy Sun and Fun at AOA Park, a Luxury Resort with Pool",
    description:
      "Luxury resort pool access: swim, unwind, and enjoy modern amenities designed for comfort and relaxation. Book your stay today.",
  },
  laundromat: {
    title: "Free Washers and Dryers Available at Our AOA Park Laundromat",
    description:
      "24-hour laundromat at AOA Park: free washers and dryers for guests, with reliable access during your adventure stay. Plan your visit now.",
  },
};

const AMENITY_SLUG_ALIASES: Record<string, string> = {
  "atv-utv-wash-bay": "washbay",
  "cigar-vip-lounge": "cigar-and-vip-lounge",
  "general-store": "store",
  "main-lodge-and-lounge": "restaurant",
  "pavilion-venue-and-gardens": "pavilion",
  "public-bath-house": "bathhouse",
  "trail-accessible-creeks-and-springs": "trails",
  "coffee-shop": "store",
};

export function getAmenitySeoMetadata(slug: string): SeoEntry | null {
  const normalizedSlug = AMENITY_SLUG_ALIASES[slug] ?? slug;
  return AMENITY_SEO_BY_SLUG[normalizedSlug] ?? null;
}
