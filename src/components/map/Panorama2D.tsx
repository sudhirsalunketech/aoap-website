"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Pin2D from "./Pin2D";
import styles from "./Pin2D.module.scss";
import { PARK_MAP_PINS } from "@/lib/constants/parkMapPins";

export default function Panorama2D() {
  const [zoom, setZoom] = useState<number>(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile and setup auto-scroll animation
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Center map on mobile on initial load and prevent scrolling beyond edges
  useEffect(() => {
    if (!isMobile || !scrollContainerRef.current) return;

    const container = scrollContainerRef.current;

    // Wait for layout to settle, then center the map
    const centerMap = () => {
      const mapElement = container.querySelector(
        "[data-map-content]"
      ) as HTMLElement;
      if (mapElement) {
        const mapWidth = mapElement.offsetWidth;
        const containerWidth = container.clientWidth;
        // Center the map: scroll to show the middle of the map
        const scrollPosition = (mapWidth - containerWidth) / 2;
        container.scrollLeft = scrollPosition;
      }
    };

    // Constrain scroll to prevent showing empty space - stop immediately at image boundaries
    const constrainScroll = (e?: Event) => {
      const mapElement = container.querySelector(
        "[data-map-content]"
      ) as HTMLElement;
      if (!mapElement) return;

      // Use exact 1400px - don't rely on offsetWidth which might vary
      const mapWidth = 1400;
      const containerWidth = container.clientWidth;

      // Calculate max scroll - this is where image ends (exactly)
      const maxScroll = Math.max(0, mapWidth - containerWidth);

      // Get current scroll position
      const currentScroll = container.scrollLeft;

      // Immediately clamp to boundaries - no white space allowed
      if (currentScroll < 0) {
        container.scrollLeft = 0;
        return;
      }

      if (currentScroll > maxScroll) {
        container.scrollLeft = maxScroll;
        return;
      }

      // Also check if scrollWidth is larger than mapWidth - if so, force it
      if (container.scrollWidth > mapWidth) {
        // There's extra space - prevent scrolling beyond mapWidth
        const actualMaxScroll = mapWidth - containerWidth;
        if (currentScroll > actualMaxScroll) {
          container.scrollLeft = actualMaxScroll;
        }
      }
    };

    // Ensure container scrollWidth matches content exactly - prevent any extra scrollable space
    const enforceWidth = () => {
      const mapElement = container.querySelector(
        "[data-map-content]"
      ) as HTMLElement;
      if (mapElement) {
        const mapWidth = 1400; // Exact width we want

        // Remove ALL padding and margin from container
        container.style.padding = "0";
        container.style.margin = "0";
        container.style.paddingLeft = "0";
        container.style.paddingRight = "0";
        container.style.marginLeft = "0";
        container.style.marginRight = "0";

        // Ensure map element has exact width with no extra space
        mapElement.style.width = `${mapWidth}px`;
        mapElement.style.maxWidth = `${mapWidth}px`;
        mapElement.style.minWidth = `${mapWidth}px`;
        mapElement.style.margin = "0";
        mapElement.style.padding = "0";
        mapElement.style.boxSizing = "border-box";

        // Force container to not allow scroll beyond content
        // Set container's max-width to prevent extra scrollable area
        if (container.scrollWidth > mapWidth) {
          // There's extra space - force it to match
          const extraSpace = container.scrollWidth - mapWidth;
          if (extraSpace > 0) {
            // Try to reduce by setting negative margin or adjusting
            mapElement.style.width = `${mapWidth - extraSpace}px`;
            // Actually, let's use a different approach - wrap in a div with exact width
          }
        }
      }
    };

    // Center after a short delay to ensure layout is complete
    const timeoutId = setTimeout(() => {
      centerMap();
      enforceWidth();
    }, 100);

    // Constrain scroll on scroll event and touch events - use non-passive for touchmove to prevent default
    container.addEventListener("scroll", constrainScroll, { passive: true });
    const handleTouchMove = (e: TouchEvent) => {
      constrainScroll(e);
    };
    container.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });
    container.addEventListener("touchend", constrainScroll, { passive: true });

    // Also center and constrain on resize
    const handleResize = () => {
      centerMap();
      constrainScroll();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      container.removeEventListener("scroll", constrainScroll);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", constrainScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);
  const [showDragHint, setShowDragHint] = useState(true);
  const hideAndReshowHint = () => {
    setShowDragHint(false);

    // Re-show after 3 seconds
    setTimeout(() => {
      setShowDragHint(true);
    }, 3000);
  };

  return (
    <section
      className="relative"
      style={{ backgroundColor: "transparent", overflow: "hidden" }}
    >
      <h3 className="text-center z-10 text-[var(--brand-black)] absolute md:top-15 left-1/2 -translate-x-1/2">
        Explore our Park!
      </h3>
      {/* 🔴 FIX HERE: overflow-visible */}
      <div
        ref={scrollContainerRef}
        onTouchStart={hideAndReshowHint} // Musk
        onMouseDown={hideAndReshowHint} // Musk
        onScroll={hideAndReshowHint} // Musk
        className={`mt-8 relative w-full ${
          isMobile
            ? "overflow-x-auto overflow-y-hidden map-scroll-container"
            : "flex justify-center overflow-visible"
        } ${styles.mapScrollContainerBehavior}`}
      >
        {isMobile ? (
          // Mobile: Single map, scrollable left/right - exact width, no extra space
          // <div
          //   data-map-content
          //   style={{
          //     width: "1400px",
          //     minWidth: "1400px",
          //     maxWidth: "1400px",
          //     position: "relative",
          //     flexShrink: 0,
          //     margin: "0",
          //     padding: "0",
          //     boxSizing: "border-box",
          //     display: "block",
          //     overflow: "hidden",
          //   }}
          //   className="relative"
          // >
          <div data-map-content className="relative w-[87.5rem] flex-shrink-0">
            {/* Drag Hint (Mobile – Centered on Map) */}
            {showDragHint && (
              <div className="pointer-events-none absolute -bottom-180 inset-0 z-[40] flex items-center justify-center sm:hidden">
                <div className="flex flex-col items-center gap-1">
                  <Image
                    src="/images/drag.gif"
                    alt="Drag to explore"
                    width={200}
                    height={200}
                  />
                  <span className="text-white text-sm font-medium tracking-wide drop-shadow">
                    Drag to Explore
                  </span>
                </div>
              </div>
            )}

            {/* <Image
              src="/images/map/park-map.jpg"
              width={2000}
              height={900}
              alt="AOA Park Map 3D Walkthrough"
              className="pointer-events-none object-contain relative"
              style={{
                objectFit: "contain",
                width: "1400px",
                height: "auto",
                aspectRatio: "2000/900",
                display: "block",
                margin: "0",
                padding: "0",
                }}
                /> */}

            <Image
              src="/images/map/park-map.jpg"
              alt="AOA Park Map 3D Walkthrough"
              width={1400}
              height={630}
              sizes="100vw"
              className={`pointer-events-none ${styles.parkMapImageMobile}`}
            />

            {/* PINS */}
            {PARK_MAP_PINS.map((p) => (
              <Pin2D key={p.label} {...p} allPins={PARK_MAP_PINS} />
            ))}

            {/* ALL SPOTS BUTTON - Centered in map */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20">
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("OPEN_ALL_SPOTS"));
                }}
                className="flex items-center gap-2 md:gap-3 bg-white px-2 py-1 sm:px-4 sm:py-2 rounded-t-lg"
              >
                {/* ICON */}
                <div className="relative w-4 h-4 sm:w-5 sm:h-5">
                  <Image
                    src="/icons/all-category.svg"
                    alt="All Spots"
                    fill
                    className="object-contain"
                  />
                </div>

                <span className="text-sm font-medium">All Spots</span>
              </button>
            </div>
          </div>
        ) : (
          // Desktop: Original structure unchanged
          <div
            style={{
              transform: `scale(${zoom})`,
            }}
            className={`relative lg:w-[100%] ${styles.mapDesktopZoomLayer}`}
          >
            <Image
              src="/images/map/park-map.jpg"
              width={2000}
              height={900}
              alt="AOA Park Map 3D Walkthrough"
              sizes="(max-width: 1023px) 100vw, min(100vw, 2000px)"
              className="pointer-events-none object-contain relative w-full md:w-screen h-[25rem] md:h-auto"
            />

            {/* PINS */}
            {PARK_MAP_PINS.map((p) => (
              <Pin2D key={p.label} {...p} allPins={PARK_MAP_PINS} />
            ))}

            {/* ALL SPOTS BUTTON - Centered in map */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20">
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("OPEN_ALL_SPOTS"));
                }}
                className="flex items-center gap-2 md:gap-3 bg-white px-2 py-1 sm:px-4 sm:py-2 rounded-t-lg"
              >
                {/* ICON */}
                <div className="relative w-4 h-4 sm:w-5 sm:h-5">
                  <Image
                    src="/icons/all-category.svg"
                    alt="All Spots"
                    fill
                    className="object-contain"
                  />
                </div>

                <span className="text-sm font-medium">All Spots</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
