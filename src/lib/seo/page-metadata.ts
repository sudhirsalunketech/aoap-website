type SeoEntry = {
  title: string;
  description: string;
};

const HOME_SEO: SeoEntry = {
  title: "Ultimate All-Inclusive Outdoor Adventure Resort in Jay, OK",
  description:
    "Have fun with outdoor adventure and an all inclusive resort experience. Plan your visit today for excitement, relaxation, and unforgettable moments!",
};

const SEO_BY_PATH: Record<string, SeoEntry> = {
  "/": HOME_SEO,
  "/about-us": {
    title: "Your Ultimate Outdoor Adventure Park in Oklahoma City",
    description:
      "Explore our outdoor adventure park for all ages. Don't miss the top adventure park Oklahoma City has to offer. Reserve your spot today for thrills and fun.",
  },
  "/accommodations": {
    title: "Best All Inclusive Resort Accommodations at AOA Park",
    description:
      "Spend your getaway in all inclusive resort accommodations at AOA Park. Comfortable cabins and resorts offer adventure and memories that last. Book now!",
  },
  "/amenities": {
    title: "Experience Best Resort Facilities and Amenities at AOA Park",
    description:
      "Enjoy the thrill of an adventure park with cabins at AOA Park. Enjoy resort-style amenities like pools, dining, and more. Book your adventure today!",
  },
  "/lodge-restaurant-and-bar": {
    title: "Family-Friendly Lodge, Restaurant & Bar at AOA Park",
    description:
      "Visit AOA Park's lodge restaurant and bar for delicious meals. Dine at a bar and restaurant with live music for an unforgettable night. Reserve your table now!",
  },
  "/map": {
    title: "Explore Our Adventure Resort Map for Thrills & Amenities",
    description:
      "Easily navigate our adventure resort with the detailed map. Find attractions, dining, and more to enhance your outdoor experience. Download the map now!",
  },
  "/privacy-policy": {
    title: "AOA Park Privacy Policy | Your Safety and Privacy First",
    description:
      "Protecting visitor information is a priority at AOA Park. Review our privacy policy for transparency, security, and safe handling of personal data.",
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
      "Need help or info about AOA Park? Contact us today - plan your visit, customize your adventure, ask questions, and get ready for endless fun and excitement!",
  },
  "/faq": {
    title: "Frequently Asked Questions for AOA Park Guests and Visitors",
    description:
      "Discover frequently asked questions on extended stay discounts, family adventure park tickets, special offers, membership benefits, day pass rules, and more.",
  },
  "/faqs": {
    title: "Frequently Asked Questions for AOA Park Guests and Visitors",
    description:
      "Discover frequently asked questions on extended stay discounts, family adventure park tickets, special offers, membership benefits, day pass rules, and more.",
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

function getBaseUrl(): string {
  const envBaseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (envBaseUrl) {
    return envBaseUrl.replace(/\/$/, "");
  }
  return "https://aoapark.com";
}

export function getCanonicalUrl(pathname: string): string {
  const normalizedPath =
    pathname === "/" ? "/" : `/${pathname.replace(/^\/+/, "")}`;
  return `${getBaseUrl()}${normalizedPath === "/" ? "" : normalizedPath}`;
}

const AMENITY_SEO_BY_SLUG: Record<string, SeoEntry> = {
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
