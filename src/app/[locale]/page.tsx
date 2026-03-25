import AoapHomepageCompressed from "@/components/ui/AoapHomepageV2";
import { getPageMetadata } from "@/lib/seo/metadata";

export const metadata = getPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        href="/images/hero-poster-mobile.webp"
        as="image"
        media="(max-width: 767px)"
      />
      <link
        rel="preload"
        href="/images/hero-poster.webp"
        as="image"
        media="(min-width: 768px)"
      />
      <AoapHomepageCompressed />
    </>
  );
}
