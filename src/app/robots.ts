import { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/lib/seo/site-url";

/**
 * Robots.txt configuration
 *
 * - Do NOT block /_next/ — Next.js needs it for JS/CSS; blocking breaks crawler rendering
 * - Allow AhrefsBot and SemrushBot — blocking them prevents SEO audits
 * - Use single * wildcard only (Google supports *, not **)
 * - No duplicate rules
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteBaseUrl();
  const env = process.env.NODE_ENV;

  // Warn if base URL is not set in production
  if (env === "production" && baseUrl.includes("localhost")) {
    console.warn(
      "⚠️ NEXT_PUBLIC_BASE_URL not set - using localhost for robots.txt sitemap"
    );
  }

  // In development, block all crawlers
  // if (env === "development") {
  //   return {
  //     rules: {
  //       userAgent: "*",
  //       disallow: "/",
  //     },
  //     sitemap: `${baseUrl}/sitemap.xml`,
  //   };
  // }

  // // In production: allow crawling with exclusions
  // Allow crawling with exclusions across environments.
  // This avoids accidental full-site blocking from a Disallow: / rule.
  // Use /* for locale-prefixed paths (e.g. /en/account, /es/account)
  // Google supports * but NOT ** — use single asterisk only
  const disallowPaths = [
    "/api/",
    "/account/",
    "/*account/",
    "/login/",
    "/*login/",
    "/register/",
    "/*register/",
    "/callback/",
    "/*callback/",
    "/checkout/",
    "/*checkout/",
    "/checkout-page/",
    "/*checkout-page/",
    "/admin/",
    "/redux-demo/",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowPaths,
      },
      // Block aggressive scrapers only — allow AhrefsBot/SemrushBot for SEO audits
      {
        userAgent: [
          "MJ12bot",
          "DotBot",
          "MauiBot",
          "AlphaBot",
          "SiteBot",
          "Barkrowler",
          "PetalBot",
          "BLEXBot",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
