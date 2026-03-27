import { sitemapConfig } from "@/lib/sitemap-config";
import { sanitizeSlug } from "@/lib/sitemap-utils";
import { getSiteBaseUrl } from "@/lib/seo/site-url";
import { MetadataRoute } from "next";
import { readFile } from "fs/promises";
import path from "path";

// Type definitions based on actual API responses
interface Product {
  productId: number;
  productCode: string;
  name: string;
  updatedAt: string;
  isPublished: number;
  isActive: boolean;
}

interface ApiResponse<T> {
  success?: boolean;
  data: T[];
  total: number;
}

async function getStaticPagesFromXml(
  baseUrl: string
): Promise<MetadataRoute.Sitemap> {
  const sitemapPath = path.join(process.cwd(), "src/seo/sitemap.source.xml");
  const content = await readFile(sitemapPath, "utf8");

  const urlBlocks = content.match(/<url>[\s\S]*?<\/url>/gi) ?? [];

  const entries: MetadataRoute.Sitemap = [];

  for (const block of urlBlocks) {
    const locMatch = block.match(/<loc>([\s\S]*?)<\/loc>/i);
    if (!locMatch) continue;

    const lastModMatch = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i);
    const rawLoc = locMatch[1].trim();

    try {
      const parsedUrl = new URL(rawLoc);
      const normalizedPath = `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;
      const normalizedLoc = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;

      entries.push({
        url: normalizedLoc,
        ...(lastModMatch?.[1]
          ? { lastModified: new Date(lastModMatch[1].trim()) }
          : {}),
      });
    } catch {
      // Fallback: if XML has a relative URL for any reason.
      const normalizedPath = rawLoc.startsWith("/") ? rawLoc : `/${rawLoc}`;
      const normalizedLoc = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
      entries.push({
        url: normalizedLoc,
        ...(lastModMatch?.[1]
          ? { lastModified: new Date(lastModMatch[1].trim()) }
          : {}),
      });
    }
  }

  return entries;
}

/**
 * Fetch all published products from backend API with pagination
 */
async function getPublishedProducts(): Promise<Product[]> {
  const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9090/api";

  const allProducts: Product[] = [];
  const limit = sitemapConfig.api.batchSize;
  let offset = 0;
  let hasMore = true;

  try {
    while (hasMore) {
      const url = `${apiBaseUrl}/catalog/basic-info?limit=${limit}&offset=${offset}`;

      const response = await fetch(url, {
        next: { revalidate: sitemapConfig.api.revalidate },
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        console.error(`Failed to fetch products: ${response.status} - ${url}`);
        break;
      }

      const result: ApiResponse<Product> = await response.json();

      if (!result.data || result.data.length === 0) {
        hasMore = false;
        break;
      }

      const validProducts = result.data.filter(
        (product) => product.isPublished === 1 && product.isActive
      );

      allProducts.push(...validProducts);

      if (result.data.length < limit || allProducts.length >= result.total) {
        hasMore = false;
      } else {
        offset += limit;
      }
    }

    console.log(`Sitemap: Fetched ${allProducts.length} published products`);
    return allProducts;
  } catch (error) {
    console.error("Error fetching products for sitemap:", error);
    console.warn(
      `Sitemap will include ${allProducts.length} products (partial data)`
    );
    return allProducts;
  }
}

/**
 * Generate sitemap — aligned with SEO-provided sitemap.xml
 *
 * Format (valid XML only):
 * - urlset > url > loc, lastmod
 * - NO priority, NO changefreq (Google ignores; reduces invalid markup risk)
 *
 * Structure from SEO config:
 * 1. Static core pages
 * 2. Accommodations sub-pages (static)
 * 3. Cabin detail pages (from API)
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteBaseUrl();
  const env = process.env.NODE_ENV || "development";

  console.log(`Sitemap generation started - ENV: ${env}, Base URL: ${baseUrl}`);

  if (baseUrl.includes("localhost") && env === "production") {
    console.warn(
      "WARNING: NEXT_PUBLIC_BASE_URL not set correctly in production!"
    );
  }

  // 1. Static pages from source XML
  let staticPages: MetadataRoute.Sitemap = [];
  try {
    staticPages = await getStaticPagesFromXml(baseUrl);
  } catch (error) {
    console.warn(
      "Failed to parse src/seo/sitemap.source.xml, falling back to sitemapConfig routes.",
      error
    );
    staticPages = [
      ...sitemapConfig.staticRoutes,
      ...sitemapConfig.accommodationsSubRoutes,
      ...sitemapConfig.amenitiesSubRoutes,
    ].map((route) => ({
      url: `${baseUrl}${route === "/" ? "" : route}`,
      lastModified: new Date(),
    }));
  }

  // Always include configured core routes to avoid accidental omissions if source XML changes.
  const configuredPages: MetadataRoute.Sitemap = [
    ...sitemapConfig.staticRoutes,
    ...sitemapConfig.accommodationsSubRoutes,
    ...sitemapConfig.amenitiesSubRoutes,
  ].map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
    lastModified: new Date(),
  }));

  // 2. Cabin detail pages — from API
  const products = await getPublishedProducts();
  const productPages: MetadataRoute.Sitemap = products
    .map((product) => {
      const slug = sanitizeSlug(product.productCode);
      if (!slug) {
        console.warn(`Invalid product slug: ${product.productCode}`);
        return null;
      }

      return {
        url: `${baseUrl}/cabin-details/${slug}`,
        lastModified: new Date(product.updatedAt),
      };
    })
    .filter((page): page is NonNullable<typeof page> => page !== null);

  const combinedPages = [...configuredPages, ...staticPages, ...productPages];
  const uniquePages = Array.from(
    new Map(combinedPages.map((entry) => [entry.url, entry])).values()
  );
  const totalUrls = uniquePages.length;

  console.log(
    `Sitemap generated: ${configuredPages.length} configured, ${staticPages.length} static, ${productPages.length} cabin-details = ${totalUrls} total URLs`
  );

  return uniquePages;
}

export const revalidate = 3600;
