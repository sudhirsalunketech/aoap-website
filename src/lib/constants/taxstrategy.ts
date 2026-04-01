export type StrategyCard = {
  id: string;
  title: string;
  description: string;
  icon: string;
  isHighlighted?: boolean;
};

export type ValuePoint = {
  id: string;
  title: string;
  description: string;
  isHighlighted?: boolean;
};

export const textStyles = {
  title: "font-syne text-2xl font-semibold text-center text-foreground",
  highlight:
    "font-poppins text-base italic leading-6 text-center text-[var(--brand-orange)]",
  body: "font-poppins text-sm leading-tight text-very-light-gray",
  label: "font-poppins text-sm font-medium leading-5 text-foreground",
  bodyMuted:
    "text-sm font-normal leading-tight tracking-normal text-[var(--gray-200)]",
  cardTitle: "text-xl md:text-lg font-semibold leading-tight text-foreground",
  cardBody:
    "mt-3 text-sm md:leading-snug leading-relaxed text-[var(--gray-200)]",
  panelTitle:
    "mx-auto max-w-sm md:max-w-none whitespace-pre-line text-center text-sm md:text-xl font-semibold leading-tight text-white",
  pointTitle:
    "mt-1 md:mt-2 text-sm md:text-sm font-semibold leading-5 md:leading-snug text-white/90",
  pointBody:
    "mt-1 md:mt-1 text-sm md:text-xs leading-5 md:leading-tight text-white/90",
} as const;

export const sectionContent = {
  title:
    "Your Tax Bill Is Your Biggest Expense. Nothing You've Tried Checks All The Boxes.",
  highlight:
    "You earn $1M or more. You keep about half. The rest goes to the IRS - 37 to 50 cents of every dollar, gone.",
  intro:
    "Maybe you haven't tried to fix it yet. Maybe you've tried a few things. Either way, it isn't giving you the results you want.",
  noStrategyTitle: "If you haven't had a tax strategy:",
  noStrategyBody:
    "The basic playbook was built for a much smaller problem. Those tools have a ceiling. Your income passed it a long time ago.",
  triedStrategyTitle: "If you've tried strategies:",
  triedStrategyBody:
    "Most solve one thing but break on another. No strategy gives you all four at once.",
} as const;

export const strategyCards: StrategyCard[] = [
  {
    id: "cost-seg-strs",
    title: "Cost Seg & STRs",
    description:
      'Requires "material participation." You essentially buy yourself a second full-time job managing guests and maintenance to qualify for the write-off.',
    icon: "/icons/cost-seg.svg",
  },
  {
    id: "oil-and-gas",
    title: "Oil & Gas",
    description:
      "High risk and depleting assets. While the write-off is decent, the long-term cash flow is unpredictable and eventually disappears.",
    icon: "/icons/oil-and-gas.svg",
    isHighlighted: false,
  },
  {
    id: "syndications",
    title: "Syndications",
    description:
      "Most real estate syndications only offset passive income. If you have a W2 or active business income, these do nothing to lower your primary tax bill.",
    icon: "/icons/syndications.svg",
  },
  {
    id: "equipment-leasing",
    title: "Equipment Leasing",
    description:
      "Aggressive structures often face heavy IRS scrutiny. Finding a program with institutional-grade legal backing is extremely rare.",
    icon: "/icons/equipment-leasing.svg",
  },
  {
    id: "charitable-giving",
    title: "Charitable Giving",
    description:
      "You can generate deductions, but cash flow is often weak or delayed. It usually misses the consistency most operators need.",
    icon: "/icons/charitable-giving.svg",
  },
  {
    id: "land-easements",
    title: "Land Easements",
    description:
      "Significant IRS listing transaction risks. Many promoters have been shut down, leaving investors with massive audits and penalties.",
    icon: "/icons/land-easements.svg",
  },
];

export const valuePanelContent = {
  title:
    "The pattern is simple.\nNo strategy you've had access to does\nall four of these at once",
} as const;

export const valuePoints: ValuePoint[] = [
  {
    id: "leveraged-write-off",
    title: "4:1 Leveraged Write-off",
    description: "Year-one deduction at 400% of what you deploy.",
  },
  {
    id: "defensible-structure",
    title: "Defensible Structure",
    description: "Tax attorneys. Opinion letters. CPA-confirmed.",
    isHighlighted: true,
  },
  {
    id: "contractual-cash-flow",
    title: "Contractual Cash Flow",
    description: "Monthly. After debt service. In your agreement.",
  },
  {
    id: "zero-headaches",
    title: "Zero Headaches",
    description: "No maintenance. No second job. No headaches.",
  },
];
