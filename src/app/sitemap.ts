import { sitemapConfig } from "@/lib/sitemap-config";
import { sanitizeSlug } from "@/lib/sitemap-utils";
import { getSiteBaseUrl } from "@/lib/seo/site-url";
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

  // 1. Static core pages — from SEO sitemap.xml (loc + lastmod only)
  const staticPages: MetadataRoute.Sitemap = [
    ...sitemapConfig.staticRoutes,
    ...sitemapConfig.accommodationsSubRoutes,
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

  const totalUrls = staticPages.length + productPages.length;

  console.log(
    `Sitemap generated: ${staticPages.length} static, ${productPages.length} cabin-details = ${totalUrls} total URLs`
  );

  return [...staticPages, ...productPages];
}

export const revalidate = 3600;
