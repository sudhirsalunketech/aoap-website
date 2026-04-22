export type HowItWorkCardData = {
  step: number;
  icon: string;
  heading: string;
  instruction: string;
};

export const howItWorkCardsData: HowItWorkCardData[] = [
  {
    step: 1,
    icon: "/icons/base-camp.svg",
    heading: "Secure Your Basecamp",
    instruction:
      "Click 'Book Now' and claim your dates before they're gone. Choose from five distinct cabin styles built for the way you adventure — from the adrenaline-ready Trackside Units steps from the course to the secluded Pond Cabin for those who want to unwind as hard as they compete. Spots move fast — this is the kind of trip people plan their year around.",
  },
  {
    step: 2,
    icon: "/icons/thrills.svg",
    heading: "Curate Your Thrills",
    instruction:
      "At check in, our team builds your custom itinerary from the ground up. Lock in your Racing Clinic sessions, guided expeditions, and every experience in between — all dialed in before your first morning on the property. And if you haven't heard about our Night Rides yet, ask. They're the highest-rated experience on the property for a reason.",
  },
  {
    step: 3,
    icon: "/icons/unleash.svg",
    heading: "Arrive & Unleash",
    instruction:
      "Check-in starts at 3 PM — and we don't waste a minute. You'll barely have your bags down before you're seated for your first 3-course dinner, fueling up for everything ahead. From that moment on, your gear is staged, your meals are handled, and the track is waiting. No wallets, no logistics, no stress — just wide-open Oklahoma terrain and pure, unfiltered adventure.",
  },
];
