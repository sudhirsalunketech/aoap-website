export type IsThisRightPoint = {
  text: string;
};

export const IS_THIS_RIGHT_COPY = {
  title: "Is This Right for You?",
  subtitle: "This is for you if...",
  notForYouSubtitle: "This is not for you if...",
} as const;

export const IS_THIS_RIGHT_POINTS: IsThisRightPoint[] = [
  { text: "You earn $1M+ in active income — W2, 1099, K-1, or self-employed" },
  { text: "Your tax bill is one of your biggest annual expenses" },
  { text: "You have $250K to deploy this year" },
  { text: "You’re an accredited investor" },
  { text: "You want a structure supported by tax attorneys." },
  { text: "You want results without taking on a second job" },
];

export const IS_THIS_RIGHT_NOT_FOR_YOU_POINTS: IsThisRightPoint[] = [
  { text: "You don't have a significant tax bill" },
  { text: "You want a passive REIT or syndication" },
  { text: "You're not accredited" },
  { text: "You expect guaranteed returns without advisor review" },
  { text: "You want a hands-on property you manage by yourself" },
];
