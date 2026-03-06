# AOAP Webportal - SEO & GTM Developer Guide

This document explains exactly how SEO metadata and GTM are implemented in this app, and how to add/update them safely for new pages.

Use this guide when you need to:

- add or update title/description tags
- add/update canonical URLs
- add metadata for dynamic routes
- verify metadata in local/dev/stage/prod
- find where GTM is integrated

---

## 1) SEO Architecture (Current Setup)

The app uses **Next.js App Router metadata APIs** (`metadata` / `generateMetadata`) and a centralized SEO map.

### Core files

- `src/lib/seo/page-metadata.ts`
  - Main SEO source of truth for title/description.
  - Contains:
    - `SEO_BY_PATH` for static routes (example: `/about-us`)
    - `AMENITY_SEO_BY_SLUG` for dynamic amenity pages (example: `/amenities/[slug]`)
    - `getCanonicalUrl(pathname)` for canonical generation
- `src/lib/seo/metadata.ts`
  - Converts SEO entries to Next `Metadata`.
  - `getPageMetadata(pathname)`
  - `getAmenityPageMetadata(slug)`
- `src/lib/seo/site-url.ts`
  - Central base URL resolver used by canonical + metadata base.
- `src/app/[locale]/layout.tsx`
  - Sets `metadataBase` from `getSiteBaseUrl()`.
- Route-level `layout.tsx` files
  - Attach page metadata per route segment.

---

## 2) GTM Location (Current Setup)

GTM is in:

- `src/app/layout.tsx`

Current integration:

- `GoogleTagManager` from `@next/third-parties/google`
- Current container id: `GTM-PNWWP56D`

Current line pattern:

- `<GoogleTagManager gtmId="GTM-PNWWP56D" />`

---

## 3) Environment Configuration for Canonicals

Canonical and `metadataBase` depend on `NEXT_PUBLIC_BASE_URL`.

Set this per environment:

- local: `http://localhost:3000`
- dev: `https://dev.aoap.me`
- stage: `https://stage.aoap.me`
- prod: `https://aoapark.com`

Reference template:

- `sample.env`

Base URL fallback order (in `getSiteBaseUrl()`):

1. `NEXT_PUBLIC_BASE_URL`
2. `SITE_URL`
3. `VERCEL_URL`
4. `http://localhost:3000` in development
5. `https://aoapark.com` fallback

---

## 4) Add SEO for a New Static Route

Example: add SEO for `/offers`.

### Step A: Add copy in central map

Update `src/lib/seo/page-metadata.ts`:

```ts
const SEO_BY_PATH: Record<string, SeoEntry> = {
  // ...existing entries
  "/offers": {
    title: "Your Title Here",
    description: "Your description here.",
  },
};
```

### Step B: Add route metadata layout

Create `src/app/[locale]/offers/layout.tsx`:

```ts
import type { ReactNode } from "react";
import { getPageMetadata } from "@/lib/seo/metadata";

export const metadata = getPageMetadata("/offers");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
```

That is enough to render title/description/canonical for that route.

---

## 5) Add SEO for a Dynamic Amenity Route (`/amenities/[slug]`)

Dynamic amenities are handled by:

- `src/app/[locale]/amenities/[slug]/layout.tsx`
- `getAmenityPageMetadata(slug)`

So for a new amenity slug, add entry in:

- `AMENITY_SEO_BY_SLUG` in `src/lib/seo/page-metadata.ts`

Example:

```ts
const AMENITY_SEO_BY_SLUG: Record<string, SeoEntry> = {
  laundromat: {
    title: "Free Washers and Dryers Available at Our AOA Park Laundromat",
    description:
      "24-hour laundromat at AOA Park: free washers and dryers for guests, with reliable access during your adventure stay. Plan your visit now.",
  },
};
```

If CMS/product slug is different, add alias in:

- `AMENITY_SLUG_ALIASES`

Example:

```ts
const AMENITY_SLUG_ALIASES: Record<string, string> = {
  "some-external-slug": "laundromat",
};
```

---

## 6) Canonical Tags - How They Are Generated

Canonicals are generated automatically by:

- `getCanonicalUrl(pathname)` in `src/lib/seo/page-metadata.ts`

It uses base URL from `getSiteBaseUrl()` and appends the normalized path.

You should not manually hardcode canonical links in components/pages.

---

## 7) Route Coverage Pattern

For a route to have custom metadata, it must have:

1. entry in the appropriate SEO map, and
2. route-level metadata binding (`metadata` export or `generateMetadata`).

If either is missing, route may fall back to root metadata (`AOAP`).

---

## 8) Verification Checklist (Local/Dev/Stage/Prod)

After changes and deployment, verify each updated page:

1. Open page in browser.
2. Use View Source (not just Elements tab).
3. Confirm:
   - `<title>` is correct
   - `<meta name="description">` is correct
   - `<link rel="canonical">` is correct
4. Verify GTM:
   - search source for GTM id (`GTM-PNWWP56D`)
   - in Network tab, confirm request to `googletagmanager.com/gtm.js?id=...`

Recommended URLs to test every release:

- `/`
- `/about-us`
- `/accommodations`
- `/amenities`
- one dynamic amenity route (example: `/amenities/guided-night-rides`)

---

## 9) Important i18n Note

Locale routing is configured in:

- `src/i18n/routing.ts`

Current value:

- `localePrefix: "as-needed"`

Do not change this casually; metadata behavior can be affected with rewrite-based locale modes.

---

## 10) Common Mistakes to Avoid

- Adding SEO copy in `SEO_BY_PATH` for a dynamic route that actually uses slug map.
- Forgetting to create the route-level `layout.tsx` metadata binding.
- Setting wrong `NEXT_PUBLIC_BASE_URL` for environment, causing wrong canonicals.
- Verifying metadata only in Elements panel (which can include hydrated changes). Always check view source.
