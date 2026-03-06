import type { ReactNode } from "react";
import { getPageMetadata } from "@/lib/seo/metadata";

export const metadata = getPageMetadata("/invest-in-aoap-survey");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
