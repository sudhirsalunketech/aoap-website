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
