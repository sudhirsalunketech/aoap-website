import AoapHomepageCompressed from "@/components/ui/AoapHomepageV2";
import { getPageMetadata } from "@/lib/seo/metadata";

export const metadata = getPageMetadata("/");

export default function HomePage() {
  return <AoapHomepageCompressed />;
}
