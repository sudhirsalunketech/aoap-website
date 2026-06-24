import { ADDON_DETAILS_PAGE_ROUTES } from "@/lib/constants/addon";

import type { AddonItem } from "@/types/addon";

function getAddonDisplayName(addon: AddonItem): string {
  return (addon.product?.name ?? addon.name ?? "").trim().toLowerCase();
}

export function getAddonKnowMorePath(
  addon: AddonItem | null | undefined
): string | null {
  if (!addon) return null;

  const name = getAddonDisplayName(addon);
  if (!name) return null;

  for (const route of ADDON_DETAILS_PAGE_ROUTES) {
    if (
      route.nameIncludes.some((fragment) =>
        name.includes(fragment.toLowerCase())
      )
    ) {
      return route.path;
    }
  }

  return null;
}
