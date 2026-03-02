import fs from "fs";
import path from "path";
import { sitemapConfig } from "./sitemap-config";

/**
 * Automatically discovers all static pages from the file system
 * This eliminates the need to manually maintain a page list
 */
export function discoverStaticPages(): string[] {
  const appDir = path.join(process.cwd(), "src/app/[locale]");
  const pages: string[] = [];

  // Pages to exclude from sitemap (private/utility pages)
  const excludedSegments = new Set<string>(sitemapConfig.excludedSegments);

  function scanDirectory(dir: string, basePath: string = "") {
    if (!fs.existsSync(dir)) return;

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const routePath = basePath ? `${basePath}/${entry.name}` : entry.name;

      // Skip excluded paths - check each segment exactly
      const segments = routePath.split("/");
      if (segments.some((segment) => excludedSegments.has(segment))) {
        continue;
      }

      if (entry.isDirectory()) {
        // Skip dynamic route segments (e.g., [slug], [id], [adventure])
        if (entry.name.startsWith("[") && entry.name.endsWith("]")) {
          continue;
        }

        // Recursively scan subdirectories
        scanDirectory(fullPath, routePath);
      } else if (entry.name === "page.tsx") {
        // Found a page! Add its route
        pages.push(basePath ? `/${basePath}` : "/");
      }
    }
  }

  scanDirectory(appDir);

  // Remove duplicates and sort for consistency
  return Array.from(new Set(pages)).sort();
}

/**
 * Check if a route is a dynamic route (contains [param])
 */
export function isDynamicRoute(route: string): boolean {
  return route.includes("[") && route.includes("]");
}

/**
 * Sanitize string to URL-friendly slug
 * Handles special characters, spaces, and edge cases
 */
export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove special chars except word chars, spaces, hyphens
    .replace(/[\s_]+/g, "-") // Replace spaces and underscores with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens
}
