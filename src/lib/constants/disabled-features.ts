/**
 * Temporarily disabled features.
 * These were commented out from source files to keep them clean.
 * Restore when the corresponding features are ready.
 */

// ─────────────────────────────────────────────────────────────
// GROUP BOOKINGS DROPDOWN (navbar)
// Restore when other landing pages (bachelor parties, etc.) are ready.
// Replace the current "Corporate Events" direct link with this dropdown.
// Used in: MainNavbarV2.tsx, MainNavBar.tsx, MobileSidebar.tsx
// ─────────────────────────────────────────────────────────────

export const GROUP_BOOKINGS_NAV_ITEM = {
  label: "Group Bookings",
  activeRoutePrefixes: ["group-booking"],
  cards: [
    {
      title: "Corporate Events",
      image:
        "/images/dropdown-section-images/group-bookings/corporate-events.png",
      href: "/group-booking",
    },
    {
      title: "Business Retreats",
      image:
        "/images/dropdown-section-images/group-bookings/business-retreats.png",
      href: "/contact-us",
    },
    {
      title: "Friends & Family\nGatherings",
      image:
        "/images/dropdown-section-images/group-bookings/family-retreats.png",
      href: "/contact-us",
    },
    {
      title: "Bro and Couple Groups",
      image: "/images/dropdown-section-images/group-bookings/bro-group.png",
      href: "/contact-us",
    },
    {
      title: "Batchelor Parties",
      image:
        "/images/dropdown-section-images/group-bookings/bachelor-party.png",
      href: "/contact-us",
    },
  ],
  linksColumn: [
    { label: "FAQs", href: "/faqs" },
    { label: "Maps and Directions", href: "/maps-and-directions" },
  ],
  contact: {
    question: "Need to contact us but don't know who to call?",
    phone: "+1 (888) 660-4620",
  },
};

// Mobile sidebar version (uses /en/ prefix)
export const GROUP_BOOKINGS_MOBILE_CARDS = [
  {
    title: "Corporate Events",
    image:
      "/images/dropdown-section-images/group-bookings/corporate-events.png",
    href: "/en/group-booking",
  },
  {
    title: "Business Retreats",
    image:
      "/images/dropdown-section-images/group-bookings/business-retreats.png",
    href: "/en/contact-us",
  },
  {
    title: "Friends & Family\nGatherings",
    image: "/images/dropdown-section-images/group-bookings/family-retreats.png",
    href: "/en/contact-us",
  },
  {
    title: "Bro and Couple Groups",
    image: "/images/dropdown-section-images/group-bookings/bro-group.png",
    href: "/en/contact-us",
  },
  {
    title: "Batchelor Parties",
    image: "/images/dropdown-section-images/group-bookings/bachelor-party.png",
    href: "/en/contact-us",
  },
];
