import { sitemapConfig } from "@/lib/sitemap-config";
import {
  discoverStaticPages,
  getChangeFrequency,
  getRoutePriority,
  sanitizeSlug,
} from "@/lib/sitemap-utils";
import { MetadataRoute } from "next";

// Your supported locales from config
const locales = [...sitemapConfig.locales];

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
      const response = await fetch(
        `${apiBaseUrl}/catalog/basic-info?limit=${limit}&offset=${offset}`,
        {
          next: { revalidate: sitemapConfig.api.revalidate },
        }
      );

      if (!response.ok) {
        console.error(
          `Failed to fetch products (offset ${offset}):`,
          response.statusText
        );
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

    return allProducts;
  } catch (error) {
    console.error("Error fetching products for sitemap:", error);
    return allProducts; // Return what we have so far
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
      });

      if (!response.ok) {
        console.error(
          `Failed to fetch events (offset ${offset}):`,
          response.statusText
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

    return allEvents;
  } catch (error) {
    console.error("Error fetching events for sitemap:", error);
    return allEvents; // Return what we have so far
  }
}

/**
 * Generate sitemap with multi-language support
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  // 1. AUTO-DISCOVER static pages from file system
  const staticRoutes = discoverStaticPages();

  console.log(
    `📄 Sitemap: Discovered ${staticRoutes.length} static pages automatically`
  );

  // 2. Generate URLs for static pages (all locales)
  const staticPages: MetadataRoute.Sitemap = staticRoutes.flatMap((route) =>
    locales.map((locale) => {
      const url = `${baseUrl}/${locale}${route === "/" ? "" : route}`;

      return {
        url,
        lastModified: new Date(),
        changeFrequency: getChangeFrequency(route),
        priority: getRoutePriority(route),
        alternates: {
          languages: Object.fromEntries(
            locales.map((loc) => [
              loc,
              `${baseUrl}/${loc}${route === "/" ? "" : route}`,
            ])
          ),
        },
      };
    })
  );

  // 3. Fetch dynamic data from backend
  const [products, events] = await Promise.all([
    getPublishedProducts(),
    getPublishedEvents(),
  ]);

  console.log(`📦 Sitemap: Found ${products.length} published products`);
  console.log(`📅 Sitemap: Found ${events.length} published events`);

  // 4. Generate dynamic product pages
  const productPages: MetadataRoute.Sitemap = products
    .flatMap((product) =>
      locales.map((locale) => {
        // Convert productCode to URL-friendly slug using sanitizeSlug
        const slug = sanitizeSlug(product.productCode);

        // Validate slug is not empty
        if (!slug) {
          console.warn(
            `Invalid product slug for productCode: ${product.productCode}`
          );
          return null;
        }

        return {
          url: `${baseUrl}/${locale}/stays/${slug}`,
          lastModified: new Date(product.updatedAt),
          changeFrequency: "weekly" as const,
          priority: 0.8,
          alternates: {
            languages: Object.fromEntries(
              locales.map((loc) => [loc, `${baseUrl}/${loc}/stays/${slug}`])
            ),
          },
        };
      })
    )
    .filter((page): page is NonNullable<typeof page> => page !== null);

  // 5. Generate dynamic event pages
  const eventPages: MetadataRoute.Sitemap = events.flatMap((event) =>
    locales.map((locale) => {
      // Use eventCode as slug for consistency with products, fallback to eventId
      const slug = event.eventCode
        ? sanitizeSlug(event.eventCode)
        : event.eventId;

      return {
        url: `${baseUrl}/${locale}/events/${slug}`,
        lastModified: new Date(event.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((loc) => [loc, `${baseUrl}/${loc}/events/${slug}`])
          ),
        },
      };
    })
  );

  const totalUrls =
    staticPages.length + productPages.length + eventPages.length;

  console.log(`
    ✅ Sitemap Generation Complete:
    - Static pages: ${staticPages.length}
    - Product pages: ${productPages.length}
    - Event pages: ${eventPages.length}
    - Total URLs: ${totalUrls}
  `);

  // 6. Combine all pages
  return [...staticPages, ...productPages, ...eventPages];
}

// ISR Configuration - regenerate sitemap every hour
// Note: This MUST be a literal value, Next.js cannot resolve imported constants
export const revalidate = 3600;
