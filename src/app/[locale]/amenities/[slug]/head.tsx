import { AmenityMetaHead } from "@/components/seo/PageMetaHead";

export default function Head({ params }: { params: { slug: string } }) {
  return <AmenityMetaHead slug={params.slug} />;
}
