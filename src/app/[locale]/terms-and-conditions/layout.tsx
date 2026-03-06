import type { ReactNode } from "react";
import { getPageMetadata } from "@/lib/seo/metadata";

export const metadata = getPageMetadata("/terms-and-conditions");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
