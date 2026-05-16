export type ShootingAdventureCard = {
  step: number;
  icon: string;
  heading: string;
  instruction: string;
};

export const shootingCardsData: ShootingAdventureCard[] = [
  {
    step: 1,
    icon: "/icons/planning-call.svg",
    heading: "The Planning Call",
    instruction:
      "Your 3-Gun Experience will be scheduled during check-in at the resort, where our team will confirm your group size, experience levels, and preferred day and time for the experience.",
  },
  {
    step: 2,
    icon: "/icons/free-ride.svg",
    heading: "The Gear Setup",
    instruction:
      "No need to bring anything. When you arrive at the range, every firearm, round of ammunition, and piece of safety equipment is already staged and ready for your group. Just show up.",
  },
  {
    step: 3,
    icon: "/icons/foods-drinks.svg",
    heading: "The Safety Briefing",
    instruction:
      "Your certified instructor walks every shooter through a full safety briefing before anyone touches a firearm. Whether it's your first time or your hundredth, we run the same professional protocol every session.",
  },
  {
    step: 4,
    icon: "/icons/hunt.svg",
    heading: "The Experience Itself",
    instruction:
      "Meet your instructor at the range, move through pistol, shotgun, and rifle platforms across live targets, and find out who in your group has what it takes to take home the GOAT Trophy.",
  },
];
