export type StackupOption = {
  title: string;
  value: string;
  highlight?: boolean;
};

export type StackupSection = {
  title: string;
  options: StackupOption[];
};

export type HowItWorksStep = {
  number: number;
  numberIcon: string;
  icon: string;
  title: string;
  bullets: string[];
  disclaimer?: string;
};

export const STACKUP_COPY = {
  ctaTextMobile: "See How It Works — Book Your Call",
  disclaimer: "Accredited investors only · $250K minimum",
} as const;

export const STACKUP_SECTIONS: StackupSection[] = [
  {
    title: "Year-one write-off",
    options: [
      { title: "AOAP Cabins", value: "• Up to 100%", highlight: true },
      { title: "STR + Cost Seg", value: "~30%" },
      { title: "Oil & Gas", value: "60–80%" },
      { title: "Syndication", value: "Passive only" },
      { title: "Charitable / Easement", value: "Limited" },
    ],
  },
  {
    title: "4:1 tax leverage",
    options: [
      { title: "AOAP Cabins", value: "✓ Yes", highlight: true },
      { title: "STR + Cost Seg", value: "✕ No" },
      { title: "Oil & Gas", value: "✕ No" },
      { title: "Syndication", value: "✕ No" },
      { title: "Charitable / Easement", value: "Maybe" },
    ],
  },
  {
    title: "Operational burden",
    options: [
      { title: "AOAP Cabins", value: "Zero", highlight: true },
      { title: "STR + Cost Seg", value: "High" },
      { title: "Oil & Gas", value: "None" },
      { title: "Syndication", value: "None" },
      { title: "Charitable / Easement", value: "None" },
    ],
  },
  {
    title: "Cash flow",
    options: [
      { title: "AOAP Cabins", value: "Contractual", highlight: true },
      { title: "STR + Cost Seg", value: "Variable" },
      { title: "Oil & Gas", value: "Commodity risk" },
      { title: "Syndication", value: "None" },
      { title: "Charitable / Easement", value: "None" },
    ],
  },
  {
    title: "Direct asset ownership",
    options: [
      { title: "AOAP Cabins", value: "✓ Yes", highlight: true },
      { title: "STR + Cost Seg", value: "✓ Yes" },
      { title: "Oil & Gas", value: "✕ No" },
      { title: "Syndication", value: "✕ No" },
      { title: "Charitable / Easement", value: "N/A" },
    ],
  },
  {
    title: "Defensible structure",
    options: [
      { title: "AOAP Cabins", value: "Opinion + CPA", highlight: true },
      { title: "STR + Cost Seg", value: "Varies" },
      { title: "Oil & Gas", value: "Established" },
      { title: "Syndication", value: "N/A" },
      { title: "Charitable / Easement", value: "High risk" },
    ],
  },
  {
    title: "Exit simplicity",
    options: [
      { title: "AOAP Cabins", value: "3 paths, yr 5", highlight: true },
      { title: "STR + Cost Seg", value: "Market-dependent" },
      { title: "Oil & Gas", value: "Depletion cycle" },
      { title: "Syndication", value: "GP-controlled" },
      { title: "Charitable / Easement", value: "N/A" },
    ],
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: 1,
    numberIcon: "/images/invest-with-us-images/one-icon.png",
    icon: "/icons/one-call.svg",
    title: "One call",
    bullets: [
      "30-45 minutes. We walk you through everything — the investment, the structure, the numbers, the tax mechanics, and how you're protected. You ask every question. If it's not a fit, you'll know.",
    ],
  },
  {
    number: 2,
    numberIcon: "/images/invest-with-us-images/two-icon.png",
    icon: "/icons/cpa.svg",
    title: "A CPA confirms it",
    bullets: [
      "We connect you with a strategic CPA from our network, or work with yours, or both. You don’t invest until a CPA confirms the treatment for your situation.",
    ],
  },
  {
    number: 3,
    numberIcon: "/images/invest-with-us-images/three-icon.png",
    icon: "/icons/setup.svg",
    title: "Set up and sign",
    bullets: [
      "You’ll sign the docs, wire funds, and we’ll handle everything else. We get you set up correctly so it’s clean, defensible, and turnkey.",
    ],
  },
  {
    number: 4,
    numberIcon: "/images/invest-with-us-images/four-icon.png",
    icon: "/images/invest-with-us-images/four-icon.png",
    title: "Fund. We operate. You get paid.",
    bullets: [
      "$250K in. Your cabin goes live inside the resort. The resort handles everything from day one. You own the asset. You get the write-off. You get the cash flow.",
    ],
  },
];
