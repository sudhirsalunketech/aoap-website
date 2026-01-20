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
        "Yes. The resort pool complex includes adult pools, a kids’ splash zone, and a lazy river.",
    },
    {
      question: "Are lifeguards on duty?",
      answer:
        "Yes. Certified lifeguards are on duty during all operating hours.",
    },
    {
      question: "Is the pool open year-round?",
      answer:
        "The pool operates seasonally. Please check the Hours of Operation page for current availability.",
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
      question: "How are cabanas assigned?",
      answer:
        "Cabanas are available on a first-come, first-serve basis and included with your stay.",
    },
    {
      question: "What is included with a cabana?",
      answer:
        "Private shaded seating, comfort features, and food & beverage delivery service.",
    },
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
