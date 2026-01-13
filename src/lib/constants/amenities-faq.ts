export interface FAQItem {
  question: string;
  answer: string;
}

/* ---------------- GLOBAL (default) FAQs ---------------- */
export const amenitiesFaqItems: FAQItem[] = [
  {
    question: "Is pool access included with my stay?",
    answer:
      "Yes, pool access is included for all overnight guests staying at the resort.",
  },
  {
    question: "Can day-pass visitors use the pool?",
    answer:
      "Yes, day-pass visitors are welcome to use the pool during operating hours.",
  },
  {
    question: "Are towels provided at the pool?",
    answer:
      "Yes, complimentary towels are available for all guests at the pool area.",
  },
  {
    question: "Is the pool suitable for children?",
    answer:
      "Yes, the pool area includes a family pool and toddler-friendly sections.",
  },
];

/* ---------------- SLUG-SPECIFIC FAQs ---------------- */
export const AMENITY_FAQS: Record<string, FAQItem[]> = {
  "resort-pool": [
    {
      question: "Are there separate areas for kids and adults?",
      answer:
        "Yes. The resort pool complex includes two adult pools and one dedicated kids’ section with shallow depths and supervised play areas.",
    },
    {
      question: "Can non-staying visitors access the pool?",
      answer:
        "No. Pool access is reserved exclusively for overnight guests at our resort.",
    },
    {
      question: "What amenities are available poolside?",
      answer:
        "We have a full poolside bar, snacks, lounge chairs, and private cabanas. Food delivery is available at the cabanas.",
    },
    {
      question: "Is the pool open year-round?",
      answer:
        "No. Our pool operates seasonally — open in spring and closed for winter.",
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
        "The river offers a continuous loop, so you can float as long as you'd like — one lap or ten.",
    },
    {
      question: "Is the lazy river connected to the main pool area?",
      answer:
        "Yes. It's part of the resort pool complex, so you can easily move between the lazy river, pools, and cabanas.",
    },
  ],

  "poolside-cabanas": [
    {
      question: "What amenities are included when you rent a poolside cabana?",
      answer:
        "Each cabana includes shaded seating, cooling fans, towel service, and a storage area for your belongings. Food and beverage delivery is also available.",
    },
    {
      question: "How many guests can each cabana accommodate?",
      answer:
        "Cabanas comfortably fit small families or groups. Reach out for specifics based on your party size.",
    },
    {
      question: "Are food and beverages available for cabana guests?",
      answer:
        "Yes. You can bring whatever you want to the pool to drink or eat. Snacks are available at the pool house.",
    },
    {
      question:
        "Do the poolside cabanas offer privacy from the main pool area?",
      answer:
        "Yes. Cabanas are positioned to give you a more private, relaxed setting while still keeping you close to the pool and other park amenities.",
    },
  ],
};
