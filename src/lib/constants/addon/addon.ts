import type { AddonDetailsPageRoute } from "@/types/addon";

/**
 * Add-on landing pages that have a dedicated `page.tsx` under `app/[locale]`.
 * Add an entry here when a new add-on detail page is created.
 */
export const ADDON_DETAILS_PAGE_ROUTES: readonly AddonDetailsPageRoute[] = [
  {
    path: "/fishing-experience",
    nameIncludes: [
      "fishing charter",
      "fishing excursion",
      "bowfishing",
      "gigging",
    ],
  },
  {
    path: "/shooting-experience",
    nameIncludes: ["shooting experience", "gun-shooting", "gun shooting"],
  },
] as const;
