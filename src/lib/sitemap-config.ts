/**
 * Centralized configuration for sitemap and SEO
 * This makes it easy to maintain and update settings without touching core logic
 */

// Revalidation interval in seconds
// NOTE: Next.js route segment configs cannot use imported values, so this is defined
// here for reference but the actual sitemap.ts must use the literal value (3600)
export const SITEMAP_REVALIDATE = 3600; // 1 hour

export const sitemapConfig = {
  // Locales supported by the application
  locales: ["en", "es"] as const,

  // Pages/routes to exclude from sitemap
  // Use exact segment names, not paths
  excludedSegments: [
    "account",
    "login",
    "register",
    "checkout-page",
    "callback",
    "redux-demo",
    "admin",
  ] as const,

  // API configuration
  api: {
    // Fetch batch size for pagination
    batchSize: 100,
    // How often to revalidate sitemap (in seconds)
    revalidate: SITEMAP_REVALIDATE,
  },

  // Route-based priority mapping
  priorities: {
    home: 1.0,
    highPriority: 0.9, // stays, campgrounds, activities, events
    medium: 0.8, // about, contact, amenities
    low: 0.7, // default
    veryLow: 0.5, // privacy, terms
  },

  // High priority route patterns
  highPriorityPatterns: [
    "stays",
    "campgrounds",
    "activities",
    "events",
    "all-inclusive-experience",
  ],

  // Medium priority route patterns
  mediumPriorityPatterns: ["about", "contact", "amenities", "faqs"],

  // Low priority route patterns
  lowPriorityPatterns: ["privacy", "terms", "rules-and-policies"],
} as const;

export type SitemapConfig = typeof sitemapConfig;
export type SupportedLocale = (typeof sitemapConfig.locales)[number];
