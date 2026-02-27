import { sitemapConfig } from "@/lib/sitemap-config";
import {
  discoverStaticPages,
  getChangeFrequency,
  getRoutePriority,
  sanitizeSlug,
} from "@/lib/sitemap-utils";
import { MetadataRoute } from "next";

// Type definitions based on actual API responses
interface Product {
  productId: number;
  productCode: string;
  name: string;
  updatedAt: string;
  isPublished: number;
  isActive: boolean;
}

interface Event {
  eventId: string;
  eventCode: string;
  title: string;
  updatedAt: string;
  isPublished: number;
  isActive: boolean;
}

interface ApiResponse<T> {
  success?: boolean;
  data: T[];
  total: number;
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

      // Filter only published and active products
      const validProducts = result.data.filter(
        (product) => product.isPublished === 1 && product.isActive
      );

      allProducts.push(...validProducts);

      // Check if we've fetched all items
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
 * Fetch all published events from backend API with pagination
 */
async function getPublishedEvents(): Promise<Event[]> {
  const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9090/api";

  const allEvents: Event[] = [];
  const limit = sitemapConfig.api.batchSize;
  let offset = 0;
  let hasMore = true;

  try {
    while (hasMore) {
      const url = new URL(`${apiBaseUrl}/events`);
      url.searchParams.append("limit", limit.toString());
      if (offset > 0) {
        url.searchParams.append("offset", offset.toString());
      }

      const response = await fetch(url.toString(), {
        next: { revalidate: sitemapConfig.api.revalidate },
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        console.error(
          `Failed to fetch events: ${response.status} - ${url.toString()}`
        );
        break;
      }

      const result: ApiResponse<Event> = await response.json();

      if (!result.data || result.data.length === 0) {
        hasMore = false;
        break;
      }

      // Filter only published and active events
      const validEvents = result.data.filter(
        (event) => event.isPublished === 1 && event.isActive
      );

      allEvents.push(...validEvents);

      // Check if we've fetched all items
      if (result.data.length < limit || allEvents.length >= result.total) {
        hasMore = false;
      } else {
        offset += limit;
      }
    }

    console.log(`Sitemap: Fetched ${allEvents.length} published events`);
    return allEvents;
  } catch (error) {
    console.error("Error fetching events for sitemap:", error);
    console.warn(
      `Sitemap will include ${allEvents.length} events (partial data)`
    );
    return allEvents;
  }
}

/**
 * Generate sitemap with multi-language support
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const env = process.env.NODE_ENV || "development";

  console.log(`Sitemap generation started - ENV: ${env}, Base URL: ${baseUrl}`);

  if (baseUrl.includes("localhost") && env === "production") {
    console.warn(
      "WARNING: NEXT_PUBLIC_BASE_URL not set correctly in production!"
    );
  }

  const staticRoutes = discoverStaticPages();
  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: getChangeFrequency(route),
    priority: getRoutePriority(route),
  }));

  const [products, events] = await Promise.all([
    getPublishedProducts(),
    getPublishedEvents(),
  ]);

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
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    })
    .filter((page): page is NonNullable<typeof page> => page !== null);

  const eventPages: MetadataRoute.Sitemap = events.map((event) => ({
    url: `${baseUrl}/events/${event.eventCode ? sanitizeSlug(event.eventCode) : event.eventId}`,
    lastModified: new Date(event.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const totalUrls =
    staticPages.length + productPages.length + eventPages.length;

  console.log(
    `Sitemap generated: ${staticPages.length} static, ${productPages.length} products, ${eventPages.length} events = ${totalUrls} total URLs`
  );

  return [...staticPages, ...productPages, ...eventPages];
}

// ISR Configuration - regenerate sitemap every hour
// Note: This MUST be a literal value, Next.js cannot resolve imported constants
export const revalidate = 3600;
