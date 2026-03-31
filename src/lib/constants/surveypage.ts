export type SurveyBenefit = {
  title: string;
  body: string;
};

export const SURVEY_PAGE_COPY = {
  heading: "What Your $250K Gets You.",
  subheading: "$250K in. $1M asset. Here's what you receive:",
  ctaTextMobile: "See How It Works — Book Your Call",
  ctaTextDesktop: "See How It Works – Book Your Call",
  disclaimer: "Accredited investors only · $250K minimum",
} as const;

export const SURVEY_BENEFITS: SurveyBenefit[] = [
  {
    title: "$1M Luxury Cabin",
    body: "Direct title to a single-asset cabin in a Class-A resort.",
  },
  {
    title: "$1M Year-One Write-Off",
    body: "Apply up to $600k as bonus-basis to reduce income immediately.",
  },
  {
    title: "Significant Tax Savings",
    body: "Keep over $120k+ in payroll taxes this year.",
  },
  {
    title: "7% Contractual Cash Flow",
    body: "Competitive quarterly cash flow paid from the very start.",
  },
  {
    title: "23.8%+ Targeted IRR",
    body: "Institutional-grade projections for long-term growth.",
  },
  {
    title: "Direct Asset Ownership",
    body: "Ownership through a dedicated entity (not a fund pool).",
  },
  {
    title: "Full Management",
    body: "No midnight calls, no maintenance, no marketing.",
  },
  {
    title: "One Free Week Annually",
    body: "Enjoy the resort lifestyle in your own cabin every year.",
  },
];

export const SURVEY_GREEN_CARDS = [
  {
    iconSrc: "/images/invest-with-us-images/wrong.svg",
    title: "What you don’t have to do.",
    bullets: [
      "Manage guest bookings or complaints",
      "Handle property maintenance or repairs",
      "Manage housekeeping or landscaping",
      "Worry about occupancy rates (Contracted Yield)",
    ],
  },
  {
    iconSrc: "/images/invest-with-us-images/right-frame.svg",
    title: "Defensible Structure",
    bullets: [
      "Designed by specialized tax attorneys",
      "10+ opinion letters (strong review)",
      "Achieves a 100% bonus depreciation",
      "Adherence to IRS Section 179(b)",
    ],
  },
] as const;
