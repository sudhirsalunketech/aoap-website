import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";

const nextConfig: NextConfig = {
  // Inline imported CSS into HTML in production (App Router) so first paint is
  // not blocked on multiple render-blocking <link rel="stylesheet"> round trips.
  // Tradeoff: larger HTML; improves FCP/LCP on slow networks in Lighthouse.
  experimental: {
    inlineCss: true,
    optimizeCss: true,
  },
  // Standalone output: Next.js traces only the files actually needed at runtime
  // and bundles them into .next/standalone — no full node_modules copy required.
  // This cuts Docker image size significantly and speeds up cold starts.
  output: "standalone",
  // Set the tracing root to the monorepo root to avoid incorrect root inference
  devIndicators: false,
  outputFileTracingRoot: path.resolve(__dirname, ".."),
  images: {
    // Auto-serve AVIF (best compression) with WebP fallback.
    // Next.js negotiates via Accept header — no code changes needed per image.
    formats: ["image/avif", "image/webp"],
    // Aggressive caching: revalidate optimized images every 30 days
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "*.amazonaws.com",
      },
    ],
  },
};
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
