export interface ShootingHeroCard {
  image: string;
  imageAlt: string;
  label: string;
  title: string;
  description: string;
}

export interface ShootingAdvantageItem {
  icon: string;
  iconAlt: string;
  heading: string;
  headingColor: string;
  text: string;
}

export const shootingHeroCards: ShootingHeroCard[] = [
  {
    image: "/images/offers/the-arsenal.webp",
    imageAlt: "THE ARSENAL",
    label: "TTHE ARSENAL",
    title: "The 3-Gun Experience",
    description:
      "The 3-Gun Experience is the gold standard of range days. Pistol, shotgun, and rifle — three completely different firearms, three different target platforms, and one certified instructor pushing you to your limit across all of them. Most people have never shot all three in a single session. At AOAP, that&apos;s just how we do it.",
  },
  {
    image: "/images/offers/the-instructors.webp",
    imageAlt: "THE INSTRUCTORS",
    label: "THE INSTRUCTORS",
    title: "Certified. Experienced. All Yours.",
    description:
      "Every session comes with at least one certified shooting instructor from Roo Tactical dedicated entirely to your group. They adapt in real time — slowing down for first-timers, pushing experienced shooters harder, and making sure every person on the range walks away with a skill they didn&apos;t have when they arrived.",
  },
];

export const shootingAdvantageItems: ShootingAdvantageItem[] = [
  {
    icon: "/images/megaphone.gif",
    iconAlt: "Megaphone animation",
    heading: "The AOAP Advantage:",
    headingColor: "text-gray-800",
    text: "Our range is right here on the property. From your cabin to the firing line, you're minutes away. No driving to a public range, no waiting for a lane, no hauling your own gear. You're already here — the experience is waiting for you.",
  },
  {
    icon: "/images/marker-lines.gif",
    iconAlt: "Map marker animation",
    heading: "Fun fact",
    headingColor: "",
    text: "Shooting three different firearms back-to-back isn't as easy as it looks. Every gun handles differently — and that's exactly what makes the 3-Gun Experience so addictive. Most guests are already asking to go again before the session ends.",
  },
];
