import {
  getAmenitySeoMetadata,
  getCanonicalUrl,
  getSeoMetadata,
} from "@/lib/seo/page-metadata";

type PageMetaHeadProps = {
  pathname: string;
};

type AmenityMetaHeadProps = {
  slug: string;
};

export function PageMetaHead({ pathname }: PageMetaHeadProps) {
  const seo = getSeoMetadata(pathname);
  const canonical = getCanonicalUrl(pathname);

  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={canonical} />
    </>
  );
}

export function AmenityMetaHead({ slug }: AmenityMetaHeadProps) {
  const pathname = `/amenities/${slug}`;
  const seo = getAmenitySeoMetadata(slug) ?? getSeoMetadata("/amenities");
  const canonical = getCanonicalUrl(pathname);

  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={canonical} />
    </>
  );
}
