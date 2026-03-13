export interface ItineraryCardData {
  id: string;
  title: string;
  imageSrc: string;
  bestFor: string;
  energyLevel: string;
  vibe: string;
  mission: string;
  buttonText: string;
}

export const itineraryCards: ItineraryCardData[] = [
  {
    id: "thrill-seekers",
    title: "For Thrill Seekers",
    imageSrc:
      "/images/all-inclusive-experience/racing-clinic/racing-clinic-10.webp",
    bestFor: "Racing Clinics + Technical Trail Missions",
    energyLevel: "🔥🔥🔥🔥🔥",
    vibe: "High-Speed & High-Octane",
    mission:
      "Master the dirt, conquer the tracks, and push the Polaris RZR to its limit.",
    buttonText: "VIEW THRILL ITINERARY",
  },
  {
    id: "family",
    title: "For Families",
    imageSrc: "/images/family-adventure-park.jpg",
    bestFor: "All-Ages Fun + Stress-Free Planning",
    energyLevel: "🔥🔥🔥",
    vibe: "Connection & Competition",
    mission:
      "Keep the kids engaged from sunrise to sunset so the parents can actually enjoy the luxury.",
    buttonText: "VIEW FAMILY ITINERARY",
  },
  {
    id: "couples",
    title: "For Couples",
    imageSrc: "/images/couple-ai-compact.png",
    bestFor: "Romantic Escapes + Shared Adventure",
    energyLevel: "🔥🔥",
    vibe: "Intimate & Immersive",
    mission:
      "Disconnect from the world and reconnect with each other through scenic trails and luxury comfort.",
    buttonText: "VIEW COUPLES ITINERARY",
  },
];
