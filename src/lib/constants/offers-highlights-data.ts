export interface AmenityCardType {
  id: string;
  title: string;
  description?: string;
  list?: string[];
  image: string;
}

export interface LockInStepType {
  step: number;
  icon: string;
  heading: string;
  instruction: string;
  boldPhrase?: string;
}

export const AMENITY_CARDS: AmenityCardType[] = [
  {
    id: "daily-adventure",
    title: "Daily Adventure Sessions",
    // description:
    //   "Every day of your stay includes a seat in our elite adventures. This includes our Professional Racing Clinics, Guided Trail Rides through scenic creeks, and high-adrenaline Night Rides.",
    list: [
      "Every day of your stay includes a seat in our elite adventures.",
      "This includes our Professional Racing Clinics and Guided Trail Rides through scenic creeks.",
      "You’ll also experience our high-adrenaline Night Rides.",
    ],

    image: "/images/activities/racing-clinic.webp",
  },
  {
    id: "action-zone",
    title: "The Action Zone",
    description: "From 10 AM to 10 PM, you have unlimited access to:",
    list: [
      "High-speed Go-Karts and our custom RC Car Track.",
      "Axe Throwing and a professional Archery Course.",
      "Our modern Arcade and the exclusive Gaming Room.",
    ],
    image: "/images/activities/go-karts.webp",
  },
  {
    id: "recreation",
    title: "Recreation & Family Fun",
    list: [
      "Make a splash in our Resort Pool and Lazy River.",
      "Meet our baby Highland cows and mini donkeys at the Animal Encounter.",
      "Enjoy nightly bonfires with free s'mores under the stars.",
      "Explore our playground, splash pad, and disc golf course.",
    ],
    image: "/images/amenities/resort-pool.webp",
  },
  {
    id: "aoap-fleet",
    title: "The AOAP Fleet",
    description:
      "You don't need to own a machine to ride like a pro. Your stay includes the use of a Polaris RZR Side-by-Side during your scheduled adventures.",
    image: "/images/amenities-images/trails-car.webp",
  },
  {
    id: "chef-dining",
    title: "Chef-Prepared Dining",
    description:
      "Stop worrying about the bill. All your meals, snacks, and non-alcoholic drinks are included in your stay.",
    image: "/images/activities/food-and-dining.webp",
  },
];

export const LOCK_IN_STEPS: LockInStepType[] = [
  {
    step: 1,
    icon: "/icons/offer-icon/click-the-button-icon.png",
    heading: "Click the Button",
    instruction:
      'Hit any "Claim My Free Charter" button to go to our secure booking engine.',
  },
  {
    step: 2,
    icon: "/icons/offer-icon/choose-your-date-icon.png",
    heading: "Book 4+ Nights.",
    instruction:
      "Simply stay 4 nights or longer, and that’s it! Use promo code 'FISH' at checkout",
  },
  {
    step: 3,
    icon: "/icons/offer-icon/relax-icon.png",
    heading: "Relax",
    instruction:
      "Our dedicated Pre-Arrival Team will personally reach out to you to build your custom itinerary.\n\nWe will automatically apply your $1,000 Fishing Experience and schedule the best time for your group to hit the water.",
    boldPhrase: "Pre-Arrival Team",
  },
];
