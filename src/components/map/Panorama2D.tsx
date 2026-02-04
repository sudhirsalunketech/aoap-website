"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import Pin2D from "./Pin2D";

interface Pin {
  label: string;
  left: string;
  top: string;
  images: string[];
}

export default function Panorama2D() {
  const [zoom, setZoom] = useState<number>(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const pins: Pin[] = [
    {
      label: "ENTRANCE",
      left: "73%",
      top: "87%",
      images: ["/images/map/entrance.jpg"],
    },
    {
      label: "LODGE",
      left: "44%",
      top: "64%",
      images: [
        "/images/map/common-area.jpg",
        "/images/map/lodge-2.jpg",
        "/images/map/lodge-3.jpg",
        "/images/map/lodge-4.jpg",
        "/images/map/lodge-5.jpg",
      ],
    },
    {
      label: "Go-Karts",
      left: "15%",
      top: "25%",
      images: ["/images/activities/go-karts.png"],
    },
    {
      label: "CABINS",
      left: "27%",
      top: "39%",
      images: [
        "/images/map/cabins.png",
        "/images/stays/trackside-cabin-3.png",
        "/images/map/cabin-7.jpg",
        "/images/map/cabin-5.jpg",
        "/images/map/cabin-4.jpg",
        "/images/map/cabin-1.jpg",
        "/images/stays/trackside-cabin-5.jpg",
      ],
    },
    {
      label: "RC TRACK",
      left: "35%",
      top: "27%",
      images: [
        "/images/map/rc-track.png",
        "/images/map/rc-track-1.jpg",
        "/images/map/rc-track-2.jpg",
        "/images/stays/trackside-cabin-3.png",
      ],
    },
    {
      label: "POOL",
      left: "45%",
      top: "35%",
      images: [
        "/images/map/pool.jpg",
        "/images/map/pool-1.jpg",
        "/images/map/pool-2.jpg",
        // "/images/map/pool-3.jpg",
        // "/images/map/pool-4.jpg",
        // "/images/map/pool-5.jpg",
        // "/images/map/pool-6.jpg",
        // "/images/map/pool-7.jpg",
        // "/images/map/pool-8.jpg",
      ],
    },
    {
      label: "SHORT COURSE",
      left: "44%",
      top: "22%",
      images: [
        "/images/map/track.jpg",
        "images/map/short-course-1.jpg",
        "images/map/short-course-2.jpg",
        "images/map/short-course-3.jpg",
        "images/map/short-course-4.jpg",
      ],
    },
    {
      label: "PAVILION",
      left: "50%",
      top: "42%",
      images: [
        "/images/map/pavillion.jpeg",
        "/images/map/pavilion-1.jpg",
        "/images/map/pavilion-2.jpg",
        "/images/map/pavilion-3.jpg",
        "/images/map/pavilion-5.jpg",
      ],
    },
    {
      label: "FIGURE 8 COURSE",
      left: "55%",
      top: "30%",
      images: [
        "/images/map/figure-8-course-1.jpg",
        "/images/map/figure-8-course-2.png",
      ],
    },
    {
      label: "ORION'S BELT",
      left: "64%",
      top: "23%",
      images: ["/images/map/orion-belt.jpg", "/images/map/orions-belt.png"],
    },
    {
      label: "DRAG STRIP",
      left: "80%",
      top: "20%",
      images: ["/images/map/drag-strip-1.jpg", "/images/map/drag-strip-2.jpg"],
    },
    // {
    //   label: "TRAILS",
    //   left: "80%",
    //   top: "36%",
    //   images: ["/images/map/trails.jpeg"],
    // },
  ];

  useEffect(() => {
    pins.forEach((pin) =>
      pin.images.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      })
    );
  }, []);

  // Check if mobile and setup auto-scroll animation
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Add style to hide scrollbars and prevent extra scrollable space
    const style = document.createElement("style");
    style.textContent = `
      .map-scroll-container::-webkit-scrollbar {
        display: none;
      }
      .map-scroll-container {
        max-width: 100vw !important;
      }
      .map-scroll-container [data-map-content] {
        width: 1400px !important;
        max-width: 1400px !important;
        min-width: 1400px !important;
        flex-shrink: 0 !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("resize", checkMobile);
      document.head.removeChild(style);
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

    // Also continuously check scroll position to prevent any drift
    let rafId: number;
    const continuousCheck = () => {
      constrainScroll();
      rafId = requestAnimationFrame(continuousCheck);
    };
    rafId = requestAnimationFrame(continuousCheck);

    // Also center and constrain on resize
    const handleResize = () => {
      centerMap();
      constrainScroll();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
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
      <h3 className="text-center z-10 text-[var(--brand-black)] absolute top-15 left-1/2 -translate-x-1/2">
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
        }`}
        style={{
          scrollBehavior: "auto",
          WebkitOverflowScrolling: isMobile ? "touch" : "auto",
          ...(isMobile && {
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            overscrollBehaviorX: "none",
            overscrollBehavior: "none",
            padding: "0 !important",
            margin: "0",
            boxSizing: "border-box",
            touchAction: "pan-x",
            backgroundColor: "transparent",
            maxWidth: "100%",
          }),
        }}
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
          <div data-map-content className="relative w-[1400px] flex-shrink-0">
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
              priority
              className="pointer-events-none block"
              style={{
                width: "1400px",
                height: "auto",
                display: "block",
              }}
            />

            {/* PINS */}
            {pins.map((p, i) => (
              <Pin2D key={i} {...p} allPins={pins} />
            ))}

            {/* ALL SPOTS BUTTON - Centered in map */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20"
              style={{
                position: "absolute",
                bottom: "0",
              }}
            >
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("OPEN_ALL_SPOTS"));
                }}
                className="flex items-center gap-2 md:gap-3 bg-white/90 px-2 py-1 sm:px-4 sm:py-2 rounded-t-lg"
              >
                {/* ICON */}
                <div className="relative w-[16px] h-[16px] sm:w-[20px] sm:h-[20px]">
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
              transformOrigin: "center center",
              transition: "transform 0.15s ease-out",
            }}
            className="relative lg:w-[100%]"
          >
            <Image
              src="/images/map/park-map.jpg"
              width={2000}
              height={900}
              alt="AOA Park Map 3D Walkthrough"
              className="pointer-events-none object-contain relative w-full h-[400px] md:h-auto"
              style={{
                objectFit: "contain",
              }}
            />

            {/* PINS */}
            {pins.map((p, i) => (
              <Pin2D key={i} {...p} allPins={pins} />
            ))}

            {/* ALL SPOTS BUTTON - Centered in map */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20"
              style={{
                position: "absolute",
                bottom: "0",
              }}
            >
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("OPEN_ALL_SPOTS"));
                }}
                className="flex items-center gap-2 md:gap-3 bg-white/90 px-2 py-1 sm:px-4 sm:py-2 rounded-t-lg"
              >
                {/* ICON */}
                <div className="relative w-[16px] h-[16px] sm:w-[20px] sm:h-[20px]">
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
