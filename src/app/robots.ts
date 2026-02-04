import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const env = process.env.NODE_ENV;

  // Warn if base URL is not set in production
  if (env === "production" && baseUrl.includes("localhost")) {
    console.warn(
      "⚠️ NEXT_PUBLIC_BASE_URL not set - using localhost for robots.txt sitemap"
    );
  }

  // In development, block all crawlers
  if (env === "development") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  // In production, allow crawling with exclusions
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // API routes
          "/api/",
          "/_next/",

          // Private user pages (all locales)
          "/account/",
          "/**/account/",
          "/login/",
          "/**/login/",
          "/register/",
          "/**/register/",
          "/callback/",
          "/**/callback/",

          // Checkout flows (all locales)
          "/checkout/",
          "/checkout-page/",
          "/**/checkout/",
          "/**/checkout-page/",

          // Admin areas
          "/admin/",

          // Utility/demo pages
          "/redux-demo/",
        ],
      },
      // Block aggressive crawlers and scrapers
      {
        userAgent: [
          "AhrefsBot",
          "SemrushBot",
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
      // Allow good bots explicitly (SEO, social media)
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Googlebot-Video",
          "Bingbot",
          "Slurp", // Yahoo
          "DuckDuckBot",
          "Baiduspider",
          "YandexBot",
          "facebookexternalhit",
          "Twitterbot",
          "LinkedInBot",
        ],
        allow: "/",
        disallow: [
          "/api/",
          "/account/",
          "/**/account/",
          "/checkout/",
          "/**/checkout/",
          "/checkout-page/",
          "/**/checkout-page/",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
