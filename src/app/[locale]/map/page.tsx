"use client";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { useState, useRef, useEffect, useCallback } from "react";
import MapInfoCard from "@/components/common/MapInfoCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { activitiesSections, mapFaqs } from "@/lib/constants/activitiesData";
import styles from "./MapsPage.module.scss";
import {
  MAP_PINS,
  MAP_FILTERS,
  CATEGORY_COLORS,
  Pin,
} from "@/lib/constants/mapPageData";

const normalize = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, "");

const getPathFromActivities = (label: string) => {
  const nLabel = normalize(label);

  for (const section of activitiesSections) {
    for (const card of section.cards) {
      if (!card.href) continue;

      const nTitle = normalize(card.title);

      if (nTitle.includes(nLabel) || nLabel.includes(nTitle)) {
        return card.href;
      }
    }
  }

  return undefined;
};

export default function MapsPage() {
  const [pinsMounted, setPinsMounted] = useState(false);
  const [activePin, setActivePin] = useState<Pin | null>(null);
  const [hoveredPinKey, setHoveredPinKey] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [scrollLeft, setScrollLeft] = useState(0);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const scrollStopTimer = useRef<NodeJS.Timeout | null>(null);

  const [showDragHint, setShowDragHint] = useState(true);
  const [allLabelsFlying, setAllLabelsFlying] = useState<{
    animating: boolean;
  } | null>(null);

  const mapCentered = useRef(false);
  useEffect(() => {
    const el = mapRef.current;
    if (!el || mapCentered.current) return;

    const centerMap = () => {
      if (el.scrollWidth <= el.clientWidth) return;
      const centerX = (el.scrollWidth - el.clientWidth) / 2;
      el.scrollLeft = centerX;
      setScrollLeft(centerX);
      mapCentered.current = true;
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(centerMap);
    });
  });
  useEffect(() => {
    const hash = window.location.hash;

    // Only run flying animation if fresh visit (no active state)
    if (!hash) {
      setAllLabelsFlying({ animating: false });
    } else {
      // If coming back with hash → skip flying
      setPinsMounted(true);
    }
  }, []);
  useEffect(() => {
    if (!allLabelsFlying) return;
    if (!allLabelsFlying.animating) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAllLabelsFlying({ animating: true });
        });
      });
      return () => cancelAnimationFrame(id);
    }
    const timer = setTimeout(() => {
      setAllLabelsFlying(null);

      // Mount pins hidden
      setPinsMounted(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, [allLabelsFlying]);

  const accordionFaqItems = mapFaqs.map((faq) => ({
    question: faq.q,
    answer: <p>{faq.a}</p>,
  }));
  const enrichedPins: Pin[] = MAP_PINS.map((pin) => ({
    ...pin,
    path: pin.path ?? getPathFromActivities(pin.label),
  }));

  /* ── Sync active pin with URL hash so back-button restores the card ── */
  const selectPin = useCallback((pin: Pin | null) => {
    setActivePin(pin);
    if (pin) {
      setActiveFilter(pin.category);
      window.history.replaceState(
        null,
        "",
        `#${encodeURIComponent(pin.label)}`
      );
    } else {
      setActiveFilter("All");
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  // Restore active pin from URL hash on mount (e.g. after browser back)
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (!hash) return;
    const matchedPin = enrichedPins.find((p) => p.label === hash);
    if (matchedPin) {
      setActivePin(matchedPin);
      setActiveFilter(matchedPin.category);
      if (mapRef.current) {
        setScrollLeft(mapRef.current.scrollLeft);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isSpotlightActive = activeFilter !== "All" || !!activePin;
  const labelBaseClass =
    "w-24 h-6 flex items-center justify-center text-white text-xs font-semibold rounded-sm uppercase leading-none";

  const handleMapScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const currentScrollLeft = e.currentTarget.scrollLeft;

    setShowDragHint(false);
    setScrollLeft(currentScrollLeft);

    if (scrollStopTimer.current) {
      clearTimeout(scrollStopTimer.current);
    }

    scrollStopTimer.current = setTimeout(() => {
      setShowDragHint(true);
    }, 150);
  };

  return (
    <main className={styles.mainBg}>
      <HeroHeaderV2
        bgImage="/images/maps-and-directions-images/hero-bg.png"
        vectorText="Maps & Directions"
        heading="Navigate Your Adventure with Ease!"
        description="Get a glimpse of everything our resort has to offer with our detailed map. Discover nearby attractions, dining spots, and key amenities to plan your perfect adventure. Whether you're finding your way or picking the ideal spot to stay, we've got you covered!"
      />

      <section className="relative w-full pt-16 sm:pt-24 md:pt-28 pb-8 sm:pb-12 -mt-20 sm:-mt-28 overflow-hidden lg:overflow-visible px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="relative max-w-7xl mx-auto sm:px-4 md:px-6">
          <h2 className="text-center text-2xl lg:pl-24 sm:text-3xl md:text-4xl font-semibold text-[#2A2A2A] mb-4 sm:mb-10">
            Explore the Park, One <br className="block sm:hidden" />
            Path at a Time
          </h2>

          <div className="relative flex flex-col justify-between lg:flex-row lg:items-start gap-3 sm:gap-16 px-0  bg-transparent">
            <div
              className="w-full lg:w-52
            self-start lg:h-auto flex lg:flex-col gap-2 lg:gap-2 lg:justify-start
            overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 pr-1 lg:pr-0 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none] sm:mt-4"
            >
              <p className="hidden lg:block font-semibold text-base text-[var(--brand-black)] mb-0">
                Filters
              </p>

              {MAP_FILTERS.map(({ label, icon }) => {
                const active = activeFilter === label;
                const filterColor = CATEGORY_COLORS[label] || "#2D7FF9";

                return (
                  <button
                    key={label}
                    onClick={() => {
                      if (activeFilter === label) {
                        setAllLabelsFlying({ animating: false });
                        selectPin(null);
                        return;
                      }

                      setAllLabelsFlying(null);

                      const matchedPin = enrichedPins.find(
                        (pin) => pin.category === label && pin.amenities?.length
                      );

                      if (matchedPin) {
                        if (mapRef.current) {
                          setScrollLeft(mapRef.current.scrollLeft);
                        }
                        selectPin(matchedPin);
                      } else {
                        setActiveFilter(label);
                        setActivePin(null);
                      }
                    }}
                    className={`flex-shrink-0 lg:w-full flex items-center gap-2 px-3 py-1.5 rounded-sm text-sm! whitespace-nowrap border transition-all duration-200 ${
                      active
                        ? "font-semibold shadow-[0_2px_6px_#E2E2E2]"
                        : "bg-white border-[#E5E7EB] font-normal hover:bg-[#F9FAFB]"
                    } ${active ? styles.filterTextActive : styles.filterTextInactive}`}
                    style={
                      active
                        ? {
                            backgroundColor: filterColor,
                            borderColor: filterColor,
                          }
                        : undefined
                    }
                  >
                    <span
                      className={`w-5 h-5 flex items-center justify-center rounded ${
                        active ? "bg-white/20" : "bg-[#F3F4F6]"
                      }`}
                    >
                      <Image
                        src={icon}
                        alt={label}
                        width={14}
                        height={14}
                        className={active ? "brightness-0 invert" : ""}
                      />
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 -mx-4 sm:mx-0 lg:sticky lg:top-24 lg:self-start">
              <div className="relative flex-1 overflow-visible">
                <div
                  ref={mapRef}
                  onTouchStart={() => setShowDragHint(false)}
                  onMouseDown={() => setShowDragHint(false)}
                  onScroll={handleMapScroll}
                  style={{ WebkitOverflowScrolling: "touch" }}
                  className={styles.mapScroller}
                >
                  {showDragHint && (
                    <div
                      className={`pointer-events-none absolute z-[50] sm:hidden ${styles.dragHint}`}
                      style={{ left: scrollLeft }}
                    >
                      <div className="flex flex-col items-center gap-1 mx-auto w-fit">
                        <Image
                          src="/images/drag.gif"
                          alt="Drag to explore"
                          width={150}
                          height={150}
                        />
                        <span className="text-white text-sm font-medium tracking-wide drop-shadow">
                          Drag to Explore
                        </span>
                      </div>
                    </div>
                  )}

                  {activePin &&
                    (() => {
                      const pinPct = parseFloat(activePin.left);
                      const distFromCenter = pinPct - 50;
                      const cardShift =
                        Math.abs(distFromCenter) < 22
                          ? distFromCenter <= 0
                            ? 240
                            : -240
                          : 0;
                      return (
                        <div
                          className={`hidden sm:flex absolute top-28 left-0 right-0 bottom-0 items-start justify-center z-[40] ${styles.spotlightFadeIn}`}
                        >
                          <div
                            className="pointer-events-auto transition-transform duration-300 ease-out"
                            style={{ transform: `translateX(${cardShift}px)` }}
                          >
                            <MapInfoCard
                              title={activePin.label}
                              images={activePin.images}
                              amenities={activePin.amenities || []}
                              path={activePin.path}
                              onClose={() => {
                                setAllLabelsFlying({ animating: false });
                                selectPin(null);
                              }}
                            />
                          </div>
                        </div>
                      );
                    })()}
                  <div className="relative inline-block w-[87.5rem] sm:w-[75rem] lg:w-full lg:max-w-[68.75rem]">
                    {/* TOP BORDER */}
                    <Image
                      src="/images/maps-and-directions-images/top-map-border.png"
                      alt="Top Border"
                      width={1400}
                      height={40}
                      className="absolute top-0 left-0 w-full h-auto z-30 pointer-events-none"
                      style={{ transform: "scaleY(-1)" }}
                    />

                    {/* MAP CONTAINER */}
                    <div className="relative w-full h-[62.5rem] sm:h-[43.75rem] border border-gray-300 rounded-md bg-white overflow-hidden">
                      <Image
                        src="/images/maps-and-directions-images/map-final.png"
                        alt="AOAP Resort Map"
                        fill
                        className="object-cover"
                        priority
                      />

                      <div
                        onClick={() => {
                          if (activePin) {
                            setAllLabelsFlying({ animating: false });
                            selectPin(null);
                          }
                        }}
                        className={`absolute inset-0 rounded-md bg-white/20 transition-opacity duration-300 ease-out z-[8] ${
                          isSpotlightActive ? "opacity-100" : "opacity-0"
                        } ${activePin ? "cursor-pointer" : "pointer-events-none"}`}
                      />

                      {activePin && (
                        <div
                          className={`sm:hidden absolute top-0 bottom-0 flex items-center justify-center z-[40] pointer-events-none ${styles.mobileCardViewport} ${styles.spotlightFadeIn}`}
                          style={{ left: scrollLeft }}
                        >
                          <div className="pointer-events-auto">
                            <MapInfoCard
                              title={activePin.label}
                              images={activePin.images}
                              amenities={activePin.amenities || []}
                              path={activePin.path}
                              onClose={() => {
                                setAllLabelsFlying({ animating: false });
                                selectPin(null);
                              }}
                            />
                          </div>
                        </div>
                      )}

                      <Image
                        src="/images/maps-and-directions-images/top-map-border.png"
                        alt=""
                        width={1400}
                        height={40}
                        className="absolute bottom-0 left-0 w-full h-auto z-30 pointer-events-none"
                      />
                    </div>
                    {!allLabelsFlying &&
                      pinsMounted &&
                      enrichedPins.map((pin, i) => {
                        const color = CATEGORY_COLORS[pin.category] || "#000";
                        const pinHoverKey = `${pin.slug}-${i}`;

                        const isPinFocused =
                          isSpotlightActive && pin.category === activeFilter;

                        const isPinDimmed =
                          isSpotlightActive && pin.category !== activeFilter;

                        return (
                          <div
                            key={i}
                            className={`absolute transition-opacity duration-300 ease-out ${styles.pinAnchor}
                                 ${
                                   isPinFocused
                                     ? "z-20 opacity-100"
                                     : isPinDimmed
                                       ? "z-10 opacity-[0.3] pointer-events-none"
                                       : "z-10 opacity-100"
                                 }`}
                            style={{
                              left: pin.left,
                              top: pin.top,
                            }}
                            onMouseEnter={() => setHoveredPinKey(pinHoverKey)}
                            onMouseLeave={() => setHoveredPinKey(null)}
                          >
                            <div
                              className={`relative flex items-center justify-center ${
                                isPinFocused
                                  ? "scale-105"
                                  : isPinDimmed
                                    ? "scale-100 blur-sm"
                                    : "scale-100"
                              }`}
                            >
                              {/* Circle Image */}
                              <div
                                className="relative w-10 h-10 cursor-pointer"
                                onClick={() => {
                                  if (mapRef.current) {
                                    setScrollLeft(mapRef.current.scrollLeft);
                                  }
                                  selectPin(pin);
                                }}
                              >
                                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md">
                                  <Image
                                    src={
                                      pin.images[0] ||
                                      "/images/default-booking.webp"
                                    }
                                    alt={pin.label}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                              </div>
                              <div className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 h-3 w-px bg-white/80" />
                              {/* Label */}
                              {hoveredPinKey === pinHoverKey && (
                                <div
                                  onClick={() => selectPin(pin)}
                                  className={`${labelBaseClass} cursor-pointer absolute z-20 ${
                                    pin.labelPosition === "right"
                                      ? styles.pinLabelRight
                                      : pin.labelPosition === "top"
                                        ? styles.pinLabelTop
                                        : styles.pinLabelBelow
                                  }`}
                                  style={{ backgroundColor: color }}
                                >
                                  {pin.label}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}

                    {allLabelsFlying &&
                      enrichedPins.map((pin, i) => {
                        const c = CATEGORY_COLORS[pin.category] || "#000";
                        const pinLeft = parseFloat(pin.left);
                        const pinTop = parseFloat(pin.top);
                        const offsetLeft = pinLeft - 10;
                        const offsetTop = pinTop - 10;
                        return (
                          <div
                            key={`fly-${i}`}
                            className={`absolute z-[50] pointer-events-none ${
                              allLabelsFlying.animating
                                ? styles.flyEnd
                                : styles.flyStart
                            }`}
                            style={{
                              left: allLabelsFlying.animating
                                ? pin.left
                                : `${offsetLeft}%`,
                              top: allLabelsFlying.animating
                                ? pin.top
                                : `${offsetTop}%`,
                            }}
                          >
                            <div className="flex flex-col items-center">
                              <div className="hidden sm:block relative w-10 h-10 items-center justify-center">
                                <div className="absolute w-10 h-10 rounded-full border-2 border-[#2EE6A6]/60 animate-ping" />
                              </div>
                              <div
                                className={labelBaseClass}
                                style={{ backgroundColor: c }}
                              >
                                {pin.label}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="map" className="mt-10 sm:mt-24 mb-6 sm:mb-10 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#2d403d] mb-4 sm:mb-7">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[68.75rem] rounded-xl overflow-hidden border border-[#E7E6E2] shadow">
            <iframe
              title="America's Outdoor Adventure Park location map"
              src="https://www.google.com/maps?ll=36.4393338,-94.8074205&z=15&output=embed"
              className="w-full h-72 sm:h-96 md:h-[30rem] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="hidden sm:block bg-white text-center py-5 border-t border-[#E5E7EB]">
              <CTAButtonV2
                text="Get Directions"
                variant="orange"
                iconSrc="/icons/location.svg"
                onClick={() =>
                  window.open(
                    "https://www.google.com/maps/dir/?api=1&destination=36.4393338,-94.8074205",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="max-w-[71.25rem] mx-auto mt-12 sm:mt-28 px-4 sm:px-6"
      >
        <div className="text-center mb-6 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#2A2A2A]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            We&apos;ve got all your answers
          </p>
        </div>

        <AccordionFAQ items={accordionFaqItems} />
      </section>

      <ScenicFooterBlock />
    </main>
  );
}
