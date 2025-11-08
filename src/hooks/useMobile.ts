"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";

/**
 * Custom hook to detect mobile viewport
 * Returns true when viewport width is <= 768px (mobile breakpoint)
 */
export function useMobile() {
  const [hasMounted, setHasMounted] = useState(false);
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Only return true after component has mounted to avoid hydration mismatch
  return hasMounted && isMobile;
}

/**
 * Custom hook to detect tablet viewport
 * Returns true when viewport width is between 769px and 1024px
 */
export function useTablet() {
  const [hasMounted, setHasMounted] = useState(false);
  const isTablet = useMediaQuery({ 
    query: "(min-width: 769px) and (max-width: 1024px)" 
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

