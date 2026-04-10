import { useEffect } from "react";

/**
 * Locks document body scroll while a mobile full-screen overlay is open (e.g. `MobileSidebar`).
 * Unlocks when the menu closes, when the viewport is not mobile, or on unmount.
 */
export function useMobileBodyScroll(
  isMenuOpen: boolean,
  isMobile: boolean
): void {
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMenuOpen, isMobile]);
}
