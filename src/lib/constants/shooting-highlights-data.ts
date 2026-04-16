export interface LockInStepType {
  step: number;
  icon: string;
  heading: string;
  instruction: string;
  boldPhrase?: string;
}

export const LOCK_IN_STEPS: LockInStepType[] = [
  {
    step: 1,
    icon: "/icons/offer-icon/click-the-button-icon.png",
    heading: "Click the Button",
    instruction:
      "Hit any “Claim My $1,000 Free Range Experience” button to go to our secure booking engine.",
  },
  {
    step: 2,
    icon: "/icons/offer-icon/choose-your-date-icon.png",
    heading: "Book 4+ Nights.",
    instruction:
      "Simply stay 4 nights or longer, and that's it! Use promo code 'BANG' at checkout.",
  },
  {
    step: 3,
    icon: "/icons/offer-icon/relax-icon.png",
    heading: "Relax",
    instruction:
      "Our dedicated Pre-Arrival Team will personally reach out to you to build your custom itinerary.\n\nWe will automatically apply your $1,000 Shooting Range Experience and schedule the best time for your group to hit the range.",
    boldPhrase: "Pre-Arrival Team",
  },
];
