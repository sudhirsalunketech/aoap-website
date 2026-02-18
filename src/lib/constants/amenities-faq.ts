import { AMENITY_DATA } from "./amenities";

export interface FAQItem {
  question: string;
  answer: string;
}

/* ---------------- GLOBAL FALLBACK FAQs ---------------- */
export const amenitiesFaqItems: FAQItem[] = [
  {
    question: "Is this amenity included with my stay?",
    answer:
      "Yes, this amenity is included with your all-inclusive stay unless otherwise noted.",
  },
];

/* ---------------- SLUG-SPECIFIC FAQs ---------------- */
export const AMENITY_FAQS: Record<string, FAQItem[]> = {
  "resort-pool": [
    {
      question: "Are there separate areas for kids and adults?",
      answer:
        "Yes. The resort pool complex includes two adult pools and one dedicated kids' section with shallow depths and supervised play areas.",
    },
    {
      question: "Can non-staying visitors access the pool with a day pass?",
      answer:
        "No. Pool access is reserved exclusively for overnight guests at our resort with pool amenities.",
    },
    {
      question: "What amenities are available poolside?",
      answer:
        "Our resort pool area is designed for comfort and relaxation. Guests can enjoy lounge seating, shaded areas, poolside towels, and a welcoming atmosphere perfect for unwinding between adventures.",
    },
    {
      question: "Is the pool open year-round?",
      answer:
        "No. Our pool operates seasonally—we open in spring and close for winter.",
    },
    {
      question: "Can day-pass visitors use the pool?",
      answer:
        "We do not offer day passes. Pool access is exclusively available to registered overnight guests as part of their stay.",
    },
    {
      question: "Is food delivery available at the pool?",
      answer:
        "No, food delivery is not currently available poolside. We plan to introduce this option at a later date.",
    },
  ],

  "cigar-and-vip-lounge": [
    {
      question: "Is this lounge open to all guests?",
      answer:
        "Yes. The lounge is open to guests of all ages unless otherwise noted.",
    },
    {
      question: "What is offered in the lounge?",
      answer:
        "Guests can enjoy premium seating, drinks, cigars, and a relaxed upscale atmosphere.",
    },
  ],

  "exclusive-cabanas": [
    {
      question: "What amenities are included when you rent a poolside cabana?",
      answer:
        "Poolside cabanas provide a shaded, semi-private space designed for comfort and relaxation. Each cabana includes comfortable seating and a dedicated area to unwind while enjoying the pool atmosphere.",
    },
    {
      question: "How many guests can each cabana accommodate?",
      answer:
        "Cabanas comfortably fit small families or groups. Reach out for specifics based on your party size.",
    },

    {
      question: "Are food and beverages available for cabana guests?",
      answer:
        "Food and beverages are available at designated resort dining locations. Please note that glass bottles are not permitted in the pool area to ensure guest safety.",
    },
    {
      question:
        "Do the poolside cabanas offer privacy from the main pool area?",
      answer:
        "Yes. Cabanas are positioned to give you a more private, relaxed setting while still keeping you close to the pool and other park amenities.",
    },
    // {
    //   question: "Do the cabanas include cooling fans?",
    //   answer:
    //     "No, select cabanas include cooling fans to help keep guests comfortable during warmer weather. Availability may vary depending on the cabana type.",
    // },
  ],

  "pool-side-bar": [
    {
      question: "Do poolside cabanas offer privacy?",
      answer:
        "Yes. They provide a quieter, shaded retreat while staying close to the pool.",
    },
    {
      question: "Can food and drinks be delivered?",
      answer:
        "Yes. Food and beverages can be delivered directly to your cabana.",
    },
  ],

  playground: [
    {
      question: "What age group is the playground designed for?",
      answer:
        "The playground is designed for children of all ages, with supervision recommended for younger kids.",
    },
    {
      question: "Is the playground fenced?",
      answer: "Yes. The playground is mostly enclosed for enhanced safety.",
    },
  ],

  "atv-utv-trails": [
    {
      question: "Do I need prior riding experience?",
      answer:
        "No. Trails are designed for beginners and experienced riders alike.",
    },
    {
      question: "Is safety gear provided?",
      answer: "Yes. Required safety gear is provided for all riders.",
    },
  ],

  "food-truck-court": [
    {
      question: "What kind of food is available?",
      answer: "A rotating selection of food trucks offering multiple cuisines.",
    },
    {
      question: "Is seating available?",
      answer: "Yes. Outdoor seating is available near the food truck area.",
    },
  ],

  trails: [
    {
      question: "Are the trails suitable for families?",
      answer:
        "Yes. Trails are suitable for all ages and ideal for scenic walks.",
    },
  ],

  "race-tracks": [
    {
      question: "Are tracks available for beginners?",
      answer:
        "Yes. We offer tracks designed for both beginners and advanced riders.",
    },
  ],

  "drag-strip": [
    {
      question: "Is prior racing experience required?",
      answer: "Yes. Participants must meet experience and safety requirements.",
    },
  ],

  "rc-track": [
    {
      question: "Are RC cars provided?",
      answer: "Yes. RC car rentals are included for guests.",
    },
  ],

  washbay: [
    {
      question: "Can I wash my ATV or UTV here?",
      answer: "Yes. Fully equipped wash bays are available for guest use.",
    },
  ],

  bathhouse: [
    {
      question: "What facilities are available in the bathhouse?",
      answer:
        "The bathhouse includes clean restrooms, hot showers, and changing areas for guests to freshen up after a day of adventure.",
    },
    {
      question: "Is the bathhouse open all day?",
      answer:
        "Yes, the public bathhouse is open 24 hours a day for registered guests.",
    },
    {
      question: "Is the bathhouse included with my stay?",
      answer:
        "Yes, access to the bathhouse is included with your stay at the park.",
    },
    {
      question: "Is the bathhouse family-friendly?",
      answer:
        "Yes, the bathhouse is suitable for guests of all ages and includes separate areas designed for comfort and privacy.",
    },
  ],

  restaurant: [
    {
      question: "What type of food is served at the lodge restaurant?",
      answer:
        "Our lodge restaurant offers a variety of freshly prepared meals including comfort food favorites, seasonal specials, and kid-friendly options.",
    },
    {
      question: "Is the restaurant open to all guests?",
      answer:
        "Yes, the lodge restaurant and bar are open to all guests staying at the park.",
    },
    {
      question: "Does the restaurant have a bar?",
      answer:
        "Yes, the lodge features a full-service bar offering a selection of beers, wines, and cocktails.",
    },
    {
      question: "Are indoor seating options available?",
      answer:
        "Yes, the restaurant offers comfortable indoor seating in a cozy lodge-style atmosphere.",
    },
  ],

  pavilion: [
    {
      question: "What types of events can be hosted at the pavilion?",
      answer:
        "The pavilion is perfect for weddings, private parties, corporate events, family gatherings, and special celebrations.",
    },
    {
      question: "Is the pavilion available for booking year-round?",
      answer:
        "Yes, the pavilion is available by advance booking throughout the year, subject to availability.",
    },
    {
      question: "Does the pavilion include outdoor garden space?",
      answer:
        "Yes, the venue is surrounded by beautifully maintained gardens that provide a scenic backdrop for events and photos.",
    },
    {
      question: "Is the pavilion suitable for large groups?",
      answer:
        "Yes, the pavilion is designed to accommodate both small gatherings and larger group events comfortably.",
    },
  ],

  store: [
    {
      question: "What items are available at the general store?",
      answer:
        "The general store offers snacks, beverages, basic supplies, souvenirs, and essential gear items for your stay.",
    },
    {
      question: "Is coffee available at the store?",
      answer:
        "Yes, the store includes a coffee shop serving freshly brewed coffee and other hot beverages.",
    },
    {
      question: "Is the general store open to all guests?",
      answer:
        "Yes, the general store and coffee shop are open to all guests staying at the park.",
    },
    {
      question: "What are the operating hours of the store?",
      answer:
        "The store is typically open from 8 AM to 8 PM. Please check the Hours of Operations page for the most up-to-date information.",
    },
  ],
  laundromat: [
    {
      question: "Is the laundromat available to all guests?",
      answer:
        "Yes, the on-site laundromat is available for all guests staying at the park.",
    },
    {
      question: "What machines are available in the laundromat?",
      answer:
        "The laundromat includes washers and dryers that are easy to operate and convenient to use.",
    },
    {
      question: "Is the laundromat open 24 hours?",
      answer:
        "Operating hours may vary. Please check the Hours of Operations page for the most up-to-date information.",
    },
    {
      question: "Do I need to bring my own detergent?",
      answer:
        "Guests are encouraged to bring their own detergent. Availability may vary on-site.",
    },
  ],
  "lazy-river": [
    {
      question: "Is the lazy river suitable for young kids?",
      answer:
        "Yes. The lazy river is family-friendly and great for all ages. Children should be supervised by an adult at all times.",
    },
    {
      question: "Are tubes provided or do I need to bring my own?",
      answer: "Tubes are provided for guests. Just grab one and float.",
    },
    {
      question: "How long is the lazy river?",
      answer:
        "The river offers a continuous loop, so you can float as long as you'd like—one lap or ten.",
    },
    {
      question: "Is the lazy river connected to the main pool area?",
      answer:
        "Yes. It's part of the resort pool complex, so you can easily move between the lazy river, pools, and cabanas.",
    },
  ],
  "splash-pad": [
    {
      question: "What ages is the splash pad designed for?",
      answer:
        "The splash pad is ideal for toddlers and young children. Shallow depths and interactive water features make it a safe and fun space for little ones.",
    },
    {
      question: "Is there seating nearby for parents?",
      answer:
        "Yes. Lounge seating is available near the splash pad so parents can relax while keeping an eye on their kids. Cabanas are also nearby and are included with your stay, but should be reserved in advance.",
    },
    {
      question: "Are lifeguards on duty at the splash pad?",
      answer:
        "Yes. Trained lifeguards supervise the entire pool complex, including the splash pad, during all operating hours.",
    },
    {
      question: "Can older kids use the splash pad?",
      answer:
        "It's designed for younger children, but older siblings are welcome to join. For bigger thrills, check out the lazy river or main pools.",
    },
  ],
};

/* ---------------- AUTO-GENERATED SAFE MAP ---------------- */
export const GENERATED_AMENITY_FAQS: Record<string, FAQItem[]> = Object.values(
  AMENITY_DATA
).reduce(
  (acc, amenity) => {
    acc[amenity.slug] = AMENITY_FAQS[amenity.slug] ?? [];
    return acc;
  },
  {} as Record<string, FAQItem[]>
);
