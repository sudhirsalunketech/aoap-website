import { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/lib/seo/site-url";
import { readFile } from "fs/promises";
import path from "path";

/**
 * Robots.txt configuration
 *
 * - Do NOT block /_next/ — Next.js needs it for JS/CSS; blocking breaks crawler rendering
 * - Allow AhrefsBot and SemrushBot — blocking them prevents SEO audits
 * - Use single * wildcard only (Google supports *, not **)
 * - No duplicate rules
 */
const BLOCKED_BOTS = [
  "MJ12bot",
  "DotBot",
  "MauiBot",
  "AlphaBot",
  "SiteBot",
  "Barkrowler",
  "PetalBot",
  "BLEXBot",
] as const;

async function parseRobotsTxt(): Promise<{
  disallowPaths: string[];
  allowPaths: string[];
}> {
  const robotsPath = path.join(process.cwd(), "src/seo/robots.source.txt");
  const content = await readFile(robotsPath, "utf8");
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));

  let inWildcardSection = false;
  const disallowPaths: string[] = [];
  const allowPaths: string[] = [];

  for (const line of lines) {
    const [rawKey, ...rest] = line.split(":");
    if (!rawKey || rest.length === 0) continue;

    const key = rawKey.trim().toLowerCase();
    const value = rest.join(":").trim();

    if (key === "user-agent") {
      inWildcardSection = value === "*";
      continue;
    }

    if (!inWildcardSection) continue;

    if (key === "allow") {
      allowPaths.push(value);
    }
    if (key === "disallow") {
      disallowPaths.push(value);
    }
  }

  return { disallowPaths, allowPaths };
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const baseUrl = getSiteBaseUrl();
  const env = process.env.NODE_ENV;

  // Warn if base URL is not set in production
  if (env === "production" && baseUrl.includes("localhost")) {
    console.warn(
      "⚠️ NEXT_PUBLIC_BASE_URL not set - using localhost for robots.txt sitemap"
    );
  }

  const fallbackDisallowPaths = [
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
    "/cdn-cgi/l/email-protection",
    "/es/",
    "/es",
  ];

  let disallowPaths = fallbackDisallowPaths;
  let allowPaths = ["/"];

  try {
    const parsed = await parseRobotsTxt();
    if (parsed.disallowPaths.length > 0) {
      disallowPaths = parsed.disallowPaths;
    }
    if (parsed.allowPaths.length > 0) {
      allowPaths = parsed.allowPaths;
    }
  } catch (error) {
    console.warn(
      "Failed to parse src/seo/robots.source.txt, using fallback robots config.",
      error
    );
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowPaths,
        disallow: disallowPaths,
      },
      // Block aggressive scrapers only — allow AhrefsBot/SemrushBot for SEO audits
      {
        userAgent: [...BLOCKED_BOTS],
        disallow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
