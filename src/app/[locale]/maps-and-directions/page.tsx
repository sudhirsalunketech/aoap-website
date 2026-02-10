"use client";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { useState, useRef, useEffect } from "react";
import MapInfoCard from "@/components/common/MapInfoCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { AMENITY_DATA } from "@/lib/constants/amenities";
import { activitiesSections } from "@/lib/constants/activitiesData";
import { MAP_PIN_IMAGES } from "@/constants/mapPinImages";

type Pin = {
  label: string;
  left: string;
  top: string;
  slug: string;
  images: string[];
  category: string;
  amenities?: string[];
  path?: string;
};

const AMENITY_SLUG_SET = new Set(
  Object.values(AMENITY_DATA).map((a) => a.slug)
);

const getAmenityPath = (slug?: string) => {
  if (!slug) return undefined;
  return AMENITY_SLUG_SET.has(slug) ? `/amenities/${slug}` : undefined;
};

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

const pins: Pin[] = [
  {
    label: "Go-Karts",
    category: "Go-Karts",
    left: "26%",
    top: "23%",
    slug: "go-carts",
    images: MAP_PIN_IMAGES["GO-KARTS"],
    amenities: [
      "Professional Go-Kart Track",
      "Safety Gear Provided",
      "Timed Racing Sessions",
      "Spectator Viewing Area",
    ],
  },
  {
    label: "Trails",
    category: "Trails",
    left: "19%",
    top: "36%",
    slug: "trails",
    images: [
      "/images/map/trails.jpeg",
      "/images/all-inclusive-experience/guided-trail-rides-3.png",
      "/images/all-inclusive-experience/guided-trail-rides-4.jpeg",
    ],
    path: "/en/all-inclusive-experience/trails",
    amenities: [
      "ATV / UTV Trails",
      "Beginner to Advanced Routes",
      "Guided Trail Options",
      "Scenic Nature Views",
    ],
  },
  {
    label: "RC Track",
    category: "RC Track",
    left: "35%",
    top: "50%",
    slug: "rc-track",
    images: MAP_PIN_IMAGES["RC TRACK"],
    path: "/en/all-inclusive-experience/rc-track",
    amenities: [
      "Custom RC Racing Track",
      "Electric & Nitro Friendly",
      "Practice Sessions Available",
      "Event Hosting Area",
    ],
  },
  {
    label: "Short Course",
    category: "Short Course",
    left: "50%",
    top: "40%",
    slug: "race-tracks",
    images: MAP_PIN_IMAGES["SHORT COURSE"],
    amenities: [
      "Short Track Racing",
      "High-Speed Corners",
      "Practice & Events",
      "Spectator Zones",
    ],
  },
  {
    label: "Pool Complex",
    category: "Pool Complex",
    left: "29%",
    top: "61%",
    slug: "resort-pool",
    images: MAP_PIN_IMAGES["POOL"],
    path: "/en/all-inclusive-experience/resort-pool",
    amenities: [
      "Private Pool Cabanas",
      "Poolside Bar",
      "Family / Toddler Pool",
      "Lazy River Access",
    ],
  },
  {
    label: "Cabin Area",
    category: "Cabin Area",
    left: "17%",
    top: "70%",
    slug: "cabin-area",
    images: MAP_PIN_IMAGES["CABINS"],
    path: "/en/stays",
    amenities: [
      "Private Cabins",
      "Air-Conditioned Rooms",
      "Parking Near Cabins",
      "Peaceful Nature Stay",
    ],
  },
  {
    label: "Figure 8 Course",
    category: "Figure 8 Course",
    left: "38%",
    top: "70%",
    slug: "race-tracks",
    images: MAP_PIN_IMAGES["FIGURE 8 COURSE"],
    amenities: [
      "Figure-8 Racing Track",
      "High Adrenaline Turns",
      "Professional Layout",
      "Safety Marshals",
    ],
  },
  {
    label: "Orion's Belt",
    category: "Orion's Belt",
    left: "53%",
    top: "64%",
    slug: "atv-utv-trails",
    images: MAP_PIN_IMAGES["ORION'S BELT"],
    amenities: [
      "Off-Road Adventure Track",
      "Technical Terrain",
      "Training Sessions",
      "Event Ready Course",
    ],
  },
  {
    label: "Boulder Alley",
    category: "Boulder Alley",
    left: "70%",
    top: "70%",
    slug: "race-tracks",
    images: MAP_PIN_IMAGES["DRAG STRIP"],
    amenities: [
      "Rock & Obstacle Course",
      "Technical Driving Zone",
      "Adventure Challenges",
      "Photography Spots",
    ],
  },
  {
    label: "Drag Strip",
    category: "Drag Strip",
    left: "60%",
    top: "85%",
    slug: "drag-strip",
    images: MAP_PIN_IMAGES["DRAG STRIP"],
    path: "/en/all-inclusive-experience/drag-strip",
    amenities: [
      "Straight Line Drag Racing",
      "Speed Testing Zone",
      "Safety Crew Available",
      "Event Racing Days",
    ],
  },
  {
    label: "Pavilion",
    category: "Pavilion",
    left: "30%",
    top: "78%",
    slug: "pavilion",
    images: MAP_PIN_IMAGES["PAVILION"],
    path: "/en/all-inclusive-experience/pavilion",
    amenities: [
      "Event Pavilion",
      "Group Gatherings",
      "Shaded Seating Area",
      "Celebration Friendly Space",
    ],
  },
  {
    label: "The Lodge",
    category: "The Lodge",
    left: "13%",
    top: "87%",
    slug: "restaurant",
    images: MAP_PIN_IMAGES["LODGE"],
    path: "/en/all-inclusive-experience/restaurant",
    amenities: [
      "Restaurant & Dining",
      "Indoor Seating",
      "Relaxation Lounge",
      "Central Park Access",
    ],
  },
  {
    label: "The Lake House",
    category: "The Lake House",
    left: "85%",
    top: "80%",
    slug: "trails",
    images: MAP_PIN_IMAGES["LAKE HOUSE"],
    path: getAmenityPath("trails"),
    amenities: [
      "Lake View Stay",
      "Peaceful Surroundings",
      "Photography Spots",
      "Relaxation Area",
    ],
  },
  {
    label: "Entrance",
    category: "Entrance",
    left: "8%",
    top: "93%",
    slug: "entrance",
    images: MAP_PIN_IMAGES["ENTRANCE"],
    amenities: [
      "Main Park Entrance",
      "Parking Area",
      "Information Desk",
      "Easy Access Point",
    ],
  },
];

type FAQ = { q: string; a: string };
const FAQS: FAQ[] = [
  {
    q: "Where can I get a map of the resort and trail systems?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
  {
    q: "Are the trails marked and rated for difficulty?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
  {
    q: "How far is the pool complex from the Main Lodge?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
  {
    q: "How is the WiFi and cell service at the resort?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "Go-Karts": "#2F4FA8",
  Trails: "#6B8E4E",
  "RC Track": "#B23A2E",
  "Short Course": "#000000",
  "Pool Complex": "#2E86C1",
  "Cabin Area": "#F1C40F",
  "Figure 8 Course": "#000000",
  "Orion's Belt": "#000000",
  "Boulder Alley": "#000000",
  "Drag Strip": "#000000",
  Pavilion: "#5B3FA3",
  "The Lodge": "#C0392B",
  "The Lake House": "#6BB7E8",
  Entrance: "#2E7D32",
};

export default function MapsPage() {
  const [activePin, setActivePin] = useState<Pin | null>(null);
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
    if (!allLabelsFlying) return;
    if (!allLabelsFlying.animating) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAllLabelsFlying({ animating: true });
        });
      });
      return () => cancelAnimationFrame(id);
    }
    const timer = setTimeout(() => setAllLabelsFlying(null), 700);
    return () => clearTimeout(timer);
  }, [allLabelsFlying]);

  const accordionFaqItems = FAQS.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  }));

  const enrichedPins: Pin[] = pins.map((pin) => ({
    ...pin,
    path: pin.path ?? getPathFromActivities(pin.label),
  }));

  const isSpotlightActive = activeFilter !== "All" || !!activePin;

  const filters = [
    {
      label: "Pool Complex",
      icon: "/images/maps-and-directions-images/pool-icon.png",
    },
    {
      label: "Cabin Area",
      icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
    },
    {
      label: "The Lake House",
      icon: "/images/maps-and-directions-images/lakehouse-icon.png",
    },
    {
      label: "Pavilion",
      icon: "/images/maps-and-directions-images/pavillion-icon.png",
    },
    {
      label: "The Lodge",
      icon: "/images/maps-and-directions-images/lakehouse-icon.png",
    },
    {
      label: "Figure 8 Course",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Orion's Belt",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Short Course",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
      path: "/en/all-inclusive-experience/race-tracks",
    },
    {
      label: "Boulder Alley",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Drag Strip",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "RC Track",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Go-Karts",
      icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
    },
    {
      label: "Entrance",
      icon: "/images/maps-and-directions-images/park-icon.png",
    },
    {
      label: "Trails",
      icon: "/images/maps-and-directions-images/trails-icon.png",
    },
  ];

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
    <main
      style={{
        backgroundImage:
          "url('/images/maps-and-directions-images/main-bg.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "2100px",
        backgroundPosition: "center",
      }}
    >
      <style>{`
        @keyframes spotlightFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <HeroHeaderV2
        bgImage="/images/maps-and-directions-images/hero-bg.png"
        vectorText="Maps & Directions"
        heading="Navigate Your Adventure with Ease!"
        description="Get a glimpse of everything our resort has to offer with our detailed map. Discover nearby attractions, dining spots, and key amenities to plan your perfect adventure. Whether you're finding your way or picking the ideal spot to stay, we've got you covered!"
      />

      <section className="relative w-full pt-[60px] sm:pt-[100px] md:pt-[120px] pb-[30px] sm:pb-[50px] -mt-[80px] sm:-mt-[120px] overflow-hidden px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="relative max-w-[1300px] mx-auto sm:px-4 md:px-6">
          <h2 className="text-center text-2xl lg:pl-24 sm:text-3xl md:text-4xl font-semibold text-[#2A2A2A] mb-4 sm:mb-10">
            Explore the Park, One Path at a Time
          </h2>

          <div className="relative flex flex-col lg:flex-row gap-3 sm:gap-6 bg-transparent">
            <div className="w-full lg:w-[260px] flex lg:flex-col gap-3 lg:gap-[14px] overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 lg:sticky lg:top-[120px] pr-1 [&::-webkit-scrollbar]:h-[4px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#9a6b43] [&::-webkit-scrollbar-track]:bg-transparent [scrollbar-width:thin] [scrollbar-color:#9a6b43_transparent] lg:[&::-webkit-scrollbar]:hidden lg:[scrollbar-width:none] lg:[-ms-overflow-style:none]">
              <p className="hidden lg:block font-semibold text-lg text-[#111827] mb-2">
                Filters
              </p>

              {filters.map(({ label, icon }) => {
                const active = activeFilter === label;

                return (
                  <button
                    key={label}
                    onClick={() => {
                      if (activeFilter === label) {
                        setAllLabelsFlying({ animating: false });
                        setActiveFilter("All");
                        setActivePin(null);
                        return;
                      }

                      setAllLabelsFlying(null);
                      setActiveFilter(label);

                      const matchedPin = enrichedPins.find(
                        (pin) => pin.category === label && pin.amenities?.length
                      );

                      if (matchedPin) {
                        if (mapRef.current) {
                          setScrollLeft(mapRef.current.scrollLeft);
                        }
                        setActivePin(matchedPin);
                      } else {
                        setActivePin(null);
                      }
                    }}
                    className={`flex-shrink-0 lg:w-full flex items-center gap-2 px-3 py-[5px] rounded-[8px] text-[18px] border transition-all duration-200 ${
                      active
                        ? "bg-[#2D7FF9] border-[#2D7FF9] font-semibold shadow-sm"
                        : "bg-white border-[#E5E7EB] font-normal hover:bg-[#F9FAFB]"
                    }`}
                    style={{ color: active ? "#ffffff" : "#000000" }}
                  >
                    <span
                      className={`w-5 h-5 flex items-center justify-center rounded-[5px] ${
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

            <div className="relative flex-1 -mx-4 sm:mx-0">
              <div className="relative flex-1 overflow-visible">
                <div
                  ref={mapRef}
                  onTouchStart={() => setShowDragHint(false)}
                  onMouseDown={() => setShowDragHint(false)}
                  onScroll={handleMapScroll}
                  className={`relative w-full h-[700px] overflow-y-hidden bg-transparent overscroll-x-contain [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
                    activePin
                      ? "overflow-x-hidden touch-none sm:overflow-x-auto sm:touch-pan-x"
                      : "overflow-x-auto touch-pan-x"
                  }`}
                >
                  {showDragHint && (
                    <div
                      className="pointer-events-none absolute z-[50] sm:hidden"
                      style={{
                        left: scrollLeft,
                        width: "100vw",
                        top: "75%",
                        transform: "translateY(-50%)",
                      }}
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
                          className="hidden sm:flex absolute top-[120px] left-0 right-0 bottom-0 items-start justify-center z-[40]"
                          style={{
                            animation: "spotlightFadeIn 300ms ease-out",
                          }}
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
                                setActivePin(null);
                                setActiveFilter("All");
                              }}
                            />
                          </div>
                        </div>
                      );
                    })()}

                  <Image
                    src="/images/maps-and-directions-images/bottom-map-border.png"
                    alt=""
                    width={1400}
                    height={120}
                    className="absolute top-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                  />

                  <div className="relative w-[1400px] sm:w-[1200px] lg:w-full lg:max-w-[1100px] lg:mx-auto h-[700px] border border-gray-300 rounded-md bg-white overflow-hidden">
                    <Image
                      src="/images/maps-and-directions-images/Final-map.png"
                      alt="AOAP Resort Map"
                      fill
                      className={`object-cover transition-transform duration-500 ease-out ${
                        isSpotlightActive ? "scale-[1.3]" : "scale-100"
                      }`}
                      priority
                    />

                    <div
                      className={`absolute inset-0 rounded-md bg-black/30 pointer-events-none transition-opacity duration-300 ease-out z-[8] ${
                        isSpotlightActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {activePin && (
                      <div
                        className="sm:hidden absolute top-0 bottom-0 flex items-center justify-center z-[40] pointer-events-none"
                        style={{
                          left: scrollLeft,
                          width: "100vw",
                          animation: "spotlightFadeIn 300ms ease-out",
                        }}
                      >
                        <div className="pointer-events-auto">
                          <MapInfoCard
                            title={activePin.label}
                            images={activePin.images}
                            amenities={activePin.amenities || []}
                            path={activePin.path}
                            onClose={() => {
                              setAllLabelsFlying({ animating: false });
                              setActivePin(null);
                              setActiveFilter("All");
                            }}
                          />
                        </div>
                      </div>
                    )}

                    <Image
                      src="/images/maps-and-directions-images/top-map-border.png"
                      alt=""
                      width={1400}
                      height={20}
                      className="absolute bottom-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                    />

                    {enrichedPins.map((pin, i) => {
                      const color = CATEGORY_COLORS[pin.category] || "#000";
                      const isPinFocused =
                        isSpotlightActive && pin.category === activeFilter;
                      const isPinDimmed =
                        isSpotlightActive && pin.category !== activeFilter;

                      return (
                        <div
                          key={i}
                          className={`absolute transition-opacity duration-300 ease-out ${
                            isPinFocused
                              ? "z-20 opacity-100"
                              : isPinDimmed
                                ? "z-10 opacity-[0.3] pointer-events-none"
                                : "z-10 opacity-100"
                          }`}
                          style={{
                            left: pin.left,
                            top: pin.top,
                            transform: "translate(-50%, -100%)",
                            visibility: allLabelsFlying ? "hidden" : "visible",
                          }}
                        >
                          <div
                            className={`relative flex flex-col items-center transition-[transform,filter] duration-300 ease-out ${
                              isPinFocused
                                ? "scale-105"
                                : isPinDimmed
                                  ? "scale-100 blur-sm"
                                  : "scale-100"
                            }`}
                          >
                            <div
                              className="hidden sm:block relative w-10 h-10 flex items-center justify-center cursor-pointer"
                              onClick={() => setActivePin(pin)}
                            >
                              <div
                                className="absolute w-12 h-12 rounded-full blur-2xl"
                                style={{
                                  backgroundColor: `${color}66`,
                                }}
                              />

                              <div className="absolute w-10 h-10 rounded-full border-2 border-[#2EE6A6]/60 animate-ping" />
                              <Image
                                src="/icons/location.svg"
                                alt={pin.label}
                                width={26}
                                height={26}
                                className="relative z-10 brightness-0 invert drop-shadow-[0_0_12px_#2EE6A6]"
                              />
                            </div>

                            <div
                              onClick={() => {
                                if (mapRef.current) {
                                  setScrollLeft(mapRef.current.scrollLeft);
                                }
                                setActivePin(pin);
                                setActiveFilter(pin.category);
                              }}
                              className="mt-1 text-white text-sm font-medium px-4 py-1.5 rounded-full cursor-pointer transition uppercase"
                              style={{
                                backgroundColor: color,
                                boxShadow: `0 10px 25px ${color}55`,
                              }}
                            >
                              {pin.label}
                            </div>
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
                            className="absolute z-[50] pointer-events-none"
                            style={{
                              left: allLabelsFlying.animating
                                ? pin.left
                                : `${offsetLeft}%`,
                              top: allLabelsFlying.animating
                                ? pin.top
                                : `${offsetTop}%`,
                              opacity: allLabelsFlying.animating ? 1 : 0,
                              transform: `translate(-50%, -100%) scale(${
                                allLabelsFlying.animating ? 1 : 0.85
                              })`,
                              transition: allLabelsFlying.animating
                                ? "left 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94), top 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 500ms ease-out"
                                : "none",
                            }}
                          >
                            <div className="flex flex-col items-center">
                              <div className="hidden sm:block relative w-10 h-10 items-center justify-center">
                                <div
                                  className="absolute w-12 h-12 rounded-full blur-2xl"
                                  style={{
                                    backgroundColor: `${c}66`,
                                  }}
                                />
                                <div className="absolute w-10 h-10 rounded-full border-2 border-[#2EE6A6]/60 animate-ping" />
                                <Image
                                  src="/icons/location.svg"
                                  alt={pin.label}
                                  width={26}
                                  height={26}
                                  className="relative z-10 brightness-0 invert drop-shadow-[0_0_12px_#2EE6A6]"
                                />
                              </div>

                              <div
                                className="mt-1 text-white text-sm font-medium px-4 py-1.5 rounded-full uppercase whitespace-nowrap"
                                style={{
                                  backgroundColor: c,
                                  boxShadow: `0 10px 25px ${c}55`,
                                }}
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

      <section
        id="map"
        className="mt-[40px] sm:mt-[90px] mb-[24px] sm:mb-[40px] text-center"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#2d403d] mb-[16px] sm:mb-[28px]">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[1100px] rounded-xl overflow-hidden border border-[#E7E6E2] shadow">
            <iframe
              title="America's Outdoor Adventure Park location map"
              src="https://www.google.com/maps?ll=36.4393338,-94.8074205&z=15&output=embed"
              className="w-full h-[300px] sm:h-[380px] md:h-[480px] border-0"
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
        className="max-w-[1140px] mx-auto mt-[50px] sm:mt-[120px] px-4 sm:px-6"
      >
        <div className="text-center mb-[24px] sm:mb-[48px]">
          <h2 className="text-[24px] sm:text-[36px] font-semibold text-[#2A2A2A]">
            Frequently Asked Questions
          </h2>
          <p className="text-[14px] text-[#6B7280] mt-1">
            We&apos;ve got all your answers
          </p>
        </div>

        <AccordionFAQ items={accordionFaqItems} />
      </section>

      <ScenicFooterBlock />
    </main>
  );
}
