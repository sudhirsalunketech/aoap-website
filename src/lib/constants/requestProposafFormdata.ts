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
    imageUrl: "/images/adventure-food-images/adventrue-food-group-image.bmp",
  },
  {
    id: 2,
    title: "Built-In Team-Building",
    description:
      "Adventure experiences that naturally create connection, energy, and teamwork.",
    imageUrl: "/images/team-building.webp",
  },
  {
    id: 3,
    title: "Flexible Spaces & Experiences",
    description:
      "From casual gatherings to structured retreats — we design it around your goals.",
    imageUrl: "/images/all-inclusive-experience/guided-trail-rides-2.webp",
  },
  {
    id: 4,
    title: "Concierge-Level Planning Support",
    description:
      "Our team helps organize every detail from arrival to farewell.",
    imageUrl: "/images/full-concierge.webp",
  },
  {
    id: 5,
    title: "A Destination that Wows",
    description:
      "Your team won't just attend — they'll remember it and cherish it.",
    imageUrl: "/images/pool-new.webp",
  },
  {
    id: 6,
    title: "On-Site Stays (Cabins Included)",
    description:
      "Premium cabins on-site — so your team can stay, recharge, and keep the momentum going.",
    imageUrl: "/images/amenities-images/lakehouse.webp",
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
    image: "/images/invest-with-us-images/leader-icon.webp",
    lastModified: "22-01-2026",
  },
  {
    id: "leadership-summits",
    title: "Leadership Summits",
    icon: "chart-line",
    image: "/images/invest-with-us-images/growth-icon.webp",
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
    image: "/images/invest-with-us-images/low-management-icon.webp",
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
      "Yes! We offer fully customizable all-inclusive corporate packages designed for team-building retreats, leadership summits, client appreciation events, and company celebrations. Packages can include lodging, guided excursions, meals, meeting space, and curated group activities tailored to your organization’s goals.",
  },
  {
    question: "How far in advance should we book?",
    answer:
      "We recommend booking 2–4 months in advance for corporate groups to ensure preferred lodging, activity availability, and private meeting space. Larger groups or peak-season bookings may require additional lead time. However, we can occasionally accommodate shorter timelines based on availability.",
  },
  {
    question: "Can we customize the itinerary?",
    answer:
      "Yes — customization is one of our specialties. Corporate groups can tailor their itinerary to include specific excursions, racing clinics, culinary experiences, mixology classes, guided SxS adventures, team-building challenges, or relaxation time. Our team works directly with you to design a schedule that fits your objectives and preferred pace.",
  },
  {
    question: "What happens if weather affects activities?",
    answer:
      "Guest safety is our top priority. In the event of inclement weather, certain outdoor activities may be adjusted, rescheduled, or replaced with alternative experiences. We maintain backup plans and indoor options to ensure your group still enjoys a full and engaging experience.",
  },
  {
    question: "Do you offer private spaces for meetings?",
    answer:
      "Yes. We offer dedicated private meeting spaces suitable for presentations, workshops, breakout sessions, and executive meetings. Spaces can be configured to fit your group size and can include AV support, catering, and customized setups.",
  },
];

export interface DropDownOption {
  id: string;
  label: string;
  value: string;
}

export const activityData: DropDownOption[] = [
  { id: "racing-clinic", label: "Racing Clinic", value: "racing-clinic" },
  {
    id: "guided-trail-rides",
    label: "Guided Trail Rides",
    value: "guided-trail-rides",
  },
  {
    id: "guided-night-rides",
    label: "Guided Night Rides",
    value: "guided-night-rides",
  },
  {
    id: "excursion-disney",
    label: "Excursion to Disney, Oklahoma",
    value: "excursion-to-disney",
  },
  { id: "archery-course", label: "Archery Course", value: "archery-course" },
  { id: "disc-golf", label: "Disc Golf", value: "disc-golf" },
  { id: "pond-fishing", label: "Pond Fishing", value: "pond-fishing" },
  { id: "resort-pool", label: "Resort Pool", value: "resort-pool" },
  { id: "go-karts", label: "Go Karts", value: "go-karts" },
  {
    id: "bonfire-smores",
    label: "Bonfire and S'more's",
    value: "bonfire-and-smores",
  },
  {
    id: "animal-encounter",
    label: "Animal Encounter",
    value: "animal-encounter",
  },
  {
    id: "outdoor-movie",
    label: "Outdoor Movie Nights",
    value: "outdoor-movie-nights",
  },
];

export const eventTypeData: DropDownOption[] = [
  {
    id: "corp-retreat",
    label: "Corporate Retreats & Celebrations",
    value: "corporate-retreats",
  },
  {
    id: "team-building",
    label: "Team-Building Experiences",
    value: "team-building",
  },
  {
    id: "leadership-summits",
    label: "Leadership Summits",
    value: "leadership-summits",
  },
  {
    id: "client-appreciation",
    label: "Client Appreciation / VIP Days",
    value: "client-appreciation",
  },
  { id: "incentive-trips", label: "Incentive Trips", value: "incentive-trips" },
];
