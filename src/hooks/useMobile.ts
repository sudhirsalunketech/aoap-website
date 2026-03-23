"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";

/**
 * Mobile breakpoint + whether client layout has been resolved.
 * Until `isLayoutReady` is true, `isMobile` stays false (SSR / first paint),
 * which can briefly show the wrong branch — use `isLayoutReady` to gate UI.
 */
export function useMobileLayoutState() {
  const [hasMounted, setHasMounted] = useState(false);
  const isMobileQuery = useMediaQuery({ query: "(max-width: 768px)" });

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return {
    isMobile: hasMounted && isMobileQuery,
    isLayoutReady: hasMounted,
  };
}

/**
 * Custom hook to detect mobile viewport
 * Returns true when viewport width is <= 768px (mobile breakpoint)
 */
export function useMobile() {
  const { isMobile } = useMobileLayoutState();
  return isMobile;
}

/**
 * Custom hook to detect tablet viewport
 * Returns true when viewport width is between 769px and 1024px
 */
export function useTablet() {
  const [hasMounted, setHasMounted] = useState(false);
  const isTablet = useMediaQuery({
    query: "(min-width: 769px) and (max-width: 1024px)",
  });

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return hasMounted && isTablet;
}

/**
 * Custom hook to detect desktop viewport
 * Returns true when viewport width is > 1024px
 */
export function useDesktop() {
  const [hasMounted, setHasMounted] = useState(false);
  const isDesktop = useMediaQuery({ query: "(min-width: 1025px)" });

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return hasMounted && isDesktop;
}
