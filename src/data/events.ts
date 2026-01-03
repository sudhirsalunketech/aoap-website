// Shared events data for listing and detail pages
export type Bullet = { text: string; icon: string };
export type EventData = {
  id: string;
  slug: string;
  month: string;
  days: string;
  title: string;
  poster: string;
  bullets: Bullet[];
  description: string;
};

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const eventsList: EventData[] = [
  {
    id: "e1",
    slug: generateSlug("Battle of The Bouncers 2025"),
    month: "Oct",
    days: "24-25",
    title: "Battle of The Bouncers 2025",
    poster: "/images/battle-of-boundry.png",
    bullets: [
      { text: "All Weekend", icon: "/icons/clock.svg" },
      {
        text: "42162 OK-127, Jay, OK 74346, United States",
        icon: "/icons/home-location.svg",
      },
      { text: "Promoter: Robbie Bryant", icon: "/icons/profile.svg" },
      { text: "Tickets: Starting at $20", icon: "/icons/tickets.svg" },
    ],
    description:
      "Battle of the Bouncers hits America's Outdoor Adventure Park Oct 24–25 in Jay, OK. Watch UTVs, rock bouncers, and even Barbie Jeep downhill racers face off head-to-head for $30,000 in prize money. Two vehicles, one course, chaos guaranteed.",
  },
  {
    id: "e2",
    slug: generateSlug("Traction"),
    month: "Dec",
    days: "4-7",
    title: "Traction",
    poster: "/images/battle-of-boundry.png",
    bullets: [
      { text: "All Weekend", icon: "/icons/clock.svg" },
      {
        text: "42162 OK-127, Jay, OK 74346, United States",
        icon: "/icons/home-location.svg",
      },
      { text: "Promoter: Robbie Bryant", icon: "/icons/profile.svg" },
      { text: "Tickets: Starting at $20", icon: "/icons/tickets.svg" },
    ],
    description:
      "Traction is the season finale, December 4-7 at America's Outdoor Adventure Park in Jay, Oklahoma, combining the NORES 'World's Toughest 12-Hour' endurance race.",
  },
  {
    id: "e3",
    slug: generateSlug("Battle of The Bouncers 2025") + "-2",
    month: "Oct",
    days: "24-25",
    title: "Battle of The Bouncers 2025",
    poster: "/images/battle-of-boundry.png",
    bullets: [
      { text: "All Weekend", icon: "/icons/clock.svg" },
      {
        text: "42162 OK-127, Jay, OK 74346, United States",
        icon: "/icons/home-location.svg",
      },
      { text: "Promoter: Robbie Bryant", icon: "/icons/profile.svg" },
      { text: "Tickets: Starting at $20", icon: "/icons/tickets.svg" },
    ],
    description:
      "Battle of the Bouncers hits America's Outdoor Adventure Park Oct 24–25 in Jay, OK. Watch UTVs, rock bouncers, and even Barbie Jeep downhill racers face off head-to-head for $30,000 in prize money.",
  },
];

// Helper function to get event by slug
export function getEventBySlug(slug: string): EventData | undefined {
  return eventsList.find((event) => event.slug === slug);
}

// Helper function to get event by ID (for backward compatibility)
export function getEventById(id: string): EventData | undefined {
  return eventsList.find((event) => event.id === id);
}
