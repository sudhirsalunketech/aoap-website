/**
 * Sitemap configuration
 *
 * Format: loc + lastmod only (no priority, no changefreq per Google spec)
 * Valid sitemap XML: urlset > url > loc, lastmod
 */

export const SITEMAP_REVALIDATE = 3600; // 1 hour

/**
 * Static pages — using actual app paths (no redirects needed).
 */
export const SEO_STATIC_ROUTES = [
  "/",
  "/about-us",
  "/amenities",
  "/map",
  "/accommodations",
  "/career-page",
  "/faqs",
  "/contact-us",
  "/privacy-policy",
  "/terms-and-conditions",
  "/rules-and-policies",
  "/hours-of-operation",
] as const;

/**
 * Accommodations sub-pages
 */
export const SEO_ACCOMMODATIONS_SUB_ROUTES = [
  "/accommodations/luxury-one-bedrooms",
  "/accommodations/pond-cabin",
  "/accommodations/family-cabins",
  "/accommodations/trackside-cabin",
  "/accommodations/standard-one-bedrooms",
] as const;

/**
 * Amenity detail pages
 */
export const SEO_AMENITIES_SUB_ROUTES = [
  "/amenities/racing-clinic",
  "/amenities/guided-trail-rides",
  "/amenities/guided-night-rides",
  "/amenities/excursion-to-disney-oklahoma",
  "/amenities/resort-pool",
  "/amenities/exclusive-cabanas",
  "/amenities/playground",
  "/amenities/rc-track",
  "/amenities/laundromat",
] as const;

export const sitemapConfig = {
  staticRoutes: SEO_STATIC_ROUTES,
  accommodationsSubRoutes: SEO_ACCOMMODATIONS_SUB_ROUTES,
  amenitiesSubRoutes: SEO_AMENITIES_SUB_ROUTES,

  // For discoverStaticPages (sitemap-utils) if used elsewhere
  excludedSegments: [
    "account",
    "login",
    "register",
    "checkout-page",
    "callback",
    "redux-demo",
    "admin",
  ] as const,

  api: {
    batchSize: 100,
    revalidate: SITEMAP_REVALIDATE,
  },
} as const;

export type SitemapConfig = typeof sitemapConfig;
