"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

export default function GTMRouteChangeTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!pathname) return;

    // Initial full page load is handled by GTM / GA4 on first paint.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    // GA4 and Tag Assistant treat `page_view` hits (with page_location / page_path /
    // page_title) as page transitions. A custom name like `virtual_pageview` only
    // updates the container if GTM has tags/triggers wired to it — it does not
    // update Tag Assistant’s “current page” by itself.
    const pushPageView = () => {
      sendGTMEvent({
        event: "page_view",
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
      });
    };

    // Defer so App Router layouts can run `generateMetadata` / title updates first.
    const id = window.setTimeout(pushPageView, 0);
    return () => window.clearTimeout(id);
  }, [pathname, searchParams]);

  return null;
}
