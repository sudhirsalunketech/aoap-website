import type { ReactNode } from "react";
import { getPageMetadata } from "@/lib/seo/metadata";

export const metadata = getPageMetadata("/amenities/guided-night-rides");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
