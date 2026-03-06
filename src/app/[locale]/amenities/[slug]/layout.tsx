import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getAmenityPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getAmenityPageMetadata(slug);
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
