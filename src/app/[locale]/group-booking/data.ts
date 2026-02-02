export interface FeatureCard {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export const featureData: FeatureCard[] = [
  {
    id: 1,
    title: "All-Inclusive Dining",
    description:
      "Breakfast, to-go lunches, and sit-down dinners included — no coordinating vendors.",
    imageUrl: "/images/food-and-baverages.png",
  },
  {
    id: 2,
    title: "Built-In Team-Building",
    description:
      "Adventure experiences that naturally create connection, energy, and teamwork.",
    imageUrl: "/images/contactus-page-images/race-in-bg.png",
  },
  {
    id: 3,
    title: "Flexible Spaces & Experiences",
    description:
      "From casual gatherings to structured retreats — we design it around your goals.",
    imageUrl: "/images/amenities/resort-pool.png",
  },
  {
    id: 4,
    title: "Concierge-Level Planning Support",
    description:
      "Our team helps organize every detail from arrival to farewell.",
    imageUrl: "/images/24-hrs-support.png",
  },
  {
    id: 5,
    title: "A Destination that Wows",
    description:
      "Your team won't just attend — they'll remember it and cherish it.",
    imageUrl: "/images/adventure-planner.png",
  },
  {
    id: 6,
    title: "On-Site Stays (Cabins Included)",
    description:
      "Premium cabins on-site — so your team can stay, recharge, and keep the momentum going.",
    imageUrl: "/images/amenities/resort-pool.png",
  },
];
/* ---------------- Categories  ---------------- */

export interface CategoryTypes {
  id: string;
  title: string;
  icon: string;
  image: string;
  lastModified: string;
}

export const categories: CategoryTypes[] = [
  {
    id: "corporate-retreats",
    title: "Corporate Retreats & Celebrations",
    icon: "users",
    image: "/icons/corporate-retreate.svg",
    lastModified: "22-01-2026",
  },
  {
    id: "team-building",
    title: "Team-Building Experiences",
    icon: "handshake-star",
    image: "/images/invest-with-us-images/leader-icon.png",
    lastModified: "22-01-2026",
  },
  {
    id: "leadership-summits",
    title: "Leadership Summits",
    icon: "chart-line",
    image: "/images/invest-with-us-images/growth-icon.png",
    lastModified: "22-01-2026",
  },
  {
    id: "client-appreciation",
    title: "Client Appreciation / VIP Days",
    icon: "crown-hand",
    image: "/icons/client-appreciation.svg",
    lastModified: "22-01-2026",
  },
  {
    id: "incentive-trips",
    title: "Incentive Trips",
    icon: "mountains",
    image: "/images/invest-with-us-images/low-management-icon.png",
    lastModified: "22-01-2026",
  },
];

/* ---------------- Stat Item ---------------- */

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export const provenAtScaleData: StatItem[] = [
  {
    id: "group-events",
    value: "50+",
    label: "Group Events Hosted",
  },
  {
    id: "experience-rating",
    value: "4.9★",
    label: "Guest Experience Rating",
  },
  {
    id: "itineraries",
    value: "100%",
    label: "Custom-Built Itineraries",
  },
  {
    id: "group-size",
    value: "10-200+",
    label: "Group Size Flexibility",
  },
];

/* ---------------- FAQ ---------------- */
export interface FAQItem {
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    question: "Do you offer all-inclusive corporate packages?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "How far in advance should we book?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "Can you accommodate dietary restrictions?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "Can we customize the itinerary?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "What happens if weather affects activities?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "Do you offer private spaces for meetings?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];
