export type Media = {
  src: string;
  alt: string;
};

export const INTRO_CALL_MEDIA: Media[] = [
  {
    src: "/images/invest-with-us-images/modular-cabin.png",
    alt: "Park view",
  },
  {
    src: "/images/invest-with-us-images/modular-cabin.png",
    alt: "Investment resort view",
  },
  {
    src: "/images/invest-with-us-images/modular-cabin.png",
    alt: "Resort landscape",
  },
];

export const INTRO_CALL_STAR_ICON = "/icons/star-invest-page.svg";
export const INTRO_CALL_STAR_COUNT = 5;

export type IntroStat = {
  value: string;
  label: string;
};

// Text and stats used in the IntroCall hero
export const INTRO_CALL_REVIEW_BADGE_TEXT =
  "Direct asset ownership in an operating resort.";

export const INTRO_CALL_STATS: IntroStat[] = [
  { value: "$1M", label: "Year-one offset" },
  { value: "23.96%", label: "Target IRR" },
  { value: "7%", label: "Cash-on-cash" },
  { value: "4:1", label: "Tax leverage" },
];
