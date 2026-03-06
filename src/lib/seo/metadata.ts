import type { Metadata } from "next";
import {
  getAmenitySeoMetadata,
  getCanonicalUrl,
  getSeoMetadata,
} from "@/lib/seo/page-metadata";

export function getPageMetadata(pathname: string): Metadata {
  const seo = getSeoMetadata(pathname);
  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: getCanonicalUrl(pathname),
    },
  };
}

export function getAmenityPageMetadata(slug: string): Metadata {
  const pathname = `/amenities/${slug}`;
  const seo = getAmenitySeoMetadata(slug) ?? getSeoMetadata("/amenities");

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: getCanonicalUrl(pathname),
    },
  };
}
