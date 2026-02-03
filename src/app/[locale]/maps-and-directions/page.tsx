"use client";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
//import Link from "next/link";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { useState, useRef, useEffect } from "react";
import MapInfoCard from "@/components/common/MapInfoCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";

type Pin = {
  label: string;
  left: string;
  top: string;
  slug: string;
  image: string;
  category: string;
  amenities?: string[];
};

const pins: Pin[] = [
  {
    label: "Go Carts",
    category: "Go Carts",
    left: "26%",
    top: "17%",
    slug: "go-carts",
    image: "/images/dropdown-section-images/stay/dry-cabin.png",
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
    image: "/images/invest-with-us-images/atv-utv-trails.png",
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
    image: "/images/invest-with-us-images/custom-rc-tracks.png",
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
    slug: "short-course",
    image: "/images/invest-with-us-images/all-race-tracks.png",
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
    slug: "pool-complex",
    image: "/images/amenities/resort-pool.png",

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
    image: "/images/dropdown-section-images/stay/dry-cabin.png",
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
    slug: "figure-8-course",
    image: "/images/invest-with-us-images/all-race-tracks.png",
    amenities: [
      "Figure-8 Racing Track",
      "High Adrenaline Turns",
      "Professional Layout",
      "Safety Marshals",
    ],
  },
  {
    label: "Orion’s Belt",
    category: "Orion’s Belt",
    left: "58%",
    top: "64%",
    slug: "orions-belt",
    image: "/images/career-page-images/off-road-racing-buggy.png",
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
    top: "75%",
    slug: "boulder-alley",
    image: "/images/invest-with-us-images/drag-strip.png",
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
    left: "65%",
    top: "88%",
    slug: "drag-strip",
    image: "/images/invest-with-us-images/drag-strip.png",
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
    image: "/images/invest-with-us-images/pavillion-and-garden.png",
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
    left: "20%",
    top: "85%",
    slug: "lodge",
    image: "/images/invest-with-us-images/lodge-restaurant.png",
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
    left: "82%",
    top: "80%",
    slug: "lake-house",
    image: "/images/invest-with-us-images/creeks-and-springs.png",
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
    left: "13%",
    top: "93%",
    slug: "entrance",
    image: "/images/map/entrance.jpg",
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
  "Go Carts": "#2F4FA8",
  Trails: "#6B8E4E",
  "RC Track": "#B23A2E",
  "Short Course": "#000000",
  "Pool Complex": "#2E86C1",
  "Cabin Area": "#F1C40F",
  "Figure 8 Course": "#000000",
  "Orion’s Belt": "#000000",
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
  const accordionFaqItems = FAQS.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  }));

  const filters = [
    { label: "All", icon: "/images/svg/grid-view.svg" },
    {
      label: "Go Carts",
      icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
    },
    {
      label: "Trails",
      icon: "/images/maps-and-directions-images/trails-icon.png",
    },
    {
      label: "RC Track",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Short Course",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Pool Complex",
      icon: "/images/maps-and-directions-images/pool-icon.png",
    },
    {
      label: "Cabin Area",
      icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
    },
    {
      label: "Figure 8 Course",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Orion’s Belt",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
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
      label: "Pavilion",
      icon: "/images/maps-and-directions-images/pavillion-icon.png",
    },
    {
      label: "The Lodge",
      icon: "/images/maps-and-directions-images/lakehouse-icon.png",
    },
    {
      label: "The Lake House",
      icon: "/images/maps-and-directions-images/lakehouse-icon.png",
    },
    {
      label: "Entrance",
      icon: "/images/maps-and-directions-images/park-icon.png",
    },
  ];
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [showDragHint, setShowDragHint] = useState(true);

  return (
    <main>
      <HeroHeaderV2
        bgImage="/images/maps-and-directions-images/hero-bg.png"
        vectorText="Maps & Directions"
        heading="Navigate Your Adventure with Ease!"
        description="Get a glimpse of everything our resort has to offer with our detailed map. Discover nearby attractions, dining spots, and key amenities to plan your perfect adventure. Whether you’re finding your way or picking the ideal spot to stay, we’ve got you covered!"
      />

      <section
        className="relative w-full pt-[100px] md:pt-[120px] pb-[50px] -mt-[120px] overflow-hidden px-6 md:px-10 lg:px-16"
        style={{
          backgroundImage:
            "url('/images/maps-and-directions-images/main-bg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "600px",
          backgroundPosition: "center",
        }}
      >
        <div className="relative max-w-[1300px] mx-auto sm:px-4 md:px-6">
          {/* Title */}
          <h2 className="text-center text-3xl md:text-4xl font-semibold text-[#2A2A2A] mb-10">
            Explore the Park, One Path at a Time
          </h2>

          <div className="relative flex flex-col lg:flex-row gap-6 bg-transparent">
            {/* LEFT FILTER PANEL */}
            <div className="w-full lg:w-[260px] flex lg:block gap-3 lg:space-y-3  overflow-x-auto lg:overflow-visible whitespace-nowrappb-2">
              <p className="hidden lg:block font-semibold text-sm text-[#111827] mb-3">
                Filters
              </p>

              {filters.map(({ label, icon }) => {
                const active = activeFilter === label;

                return (
                  <button
                    key={label}
                    onClick={() => setActiveFilter(label)}
                    className={`flex-shrink-0 lg:w-full flex items-center gap-2 px-3 py-[5px] rounded-[8px] text-xs border transition
            ${
              active
                ? "bg-[#2D7FF9] border-[#2D7FF9] text-white shadow-sm"
                : "bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]"
            }
          `}
                  >
                    <span
                      className={`w-5 h-5 flex items-center justify-center rounded-[5px] ${
                        active ? "bg-white/20" : "bg-[#F3F4F6]"
                      }`}
                    >
                      <Image src={icon} alt={label} width={14} height={14} />
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>

            {/* MAP AREA */}
            <div className="relative flex-1 -mx-4 sm:mx-0">
              <div className="relative flex-1 overflow-visible ">
                {/* <div
                  ref={mapRef}
                  className="relative w-full h-[800px] overflow-hidden bg-transparent"
                > */}
                <div
                  ref={mapRef}
                  onTouchStart={() => setShowDragHint(false)}
                  onMouseDown={() => setShowDragHint(false)}
                  onScroll={() => setShowDragHint(false)}
                  className="relative w-full h-[800px] overflow-x-auto overflow-y-hidden bg-transparent touch-pan-x overscroll-x-contain [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                  {/* Drag Hint Overlay (Mobile – Bottom) */}
                  {showDragHint && (
                    <div className="pointer-events-none absolute bottom-30 left-1/2 -translate-x-1/2 z-[50] sm:hidden">
                      <div className="flex flex-col items-center gap-1">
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

                  {/* CENTER INFO CARD – SAFE */}
                  {activePin && (
                    <div className="absolute inset-0 flex items-center justify-center z-[9999]">
                      <MapInfoCard
                        title={activePin.label}
                        image={activePin.image}
                        amenities={activePin.amenities || []}
                        slug={activePin.slug}
                        onClose={() => setActivePin(null)}
                      />
                    </div>
                  )}

                  <Image
                    src="/images/maps-and-directions-images/bottom-map-border.png"
                    alt=""
                    width={1400}
                    height={120}
                    className="absolute top-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                  />

                  {/* Background Map */}
                  <div className="relative min-w-[1200px] h-full">
                    <Image
                      src="/images/maps-and-directions-images/Final-map.png"
                      alt="AOAP Resort Map"
                      fill
                      className="object-cover"
                      priority
                    />

                    <Image
                      src="/images/maps-and-directions-images/top-map-border.png"
                      alt=""
                      width={1400}
                      height={20}
                      className="absolute bottom-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                    />

                    {/* Map Pins */}
                    {pins
                      .filter(
                        (pin) =>
                          activeFilter === "All" ||
                          pin.category === activeFilter
                      )
                      .map((pin, i) => {
                        const isBottom = parseFloat(pin.top) > 60;
                        const isActive = activePin?.label === pin.label;
                        const color = CATEGORY_COLORS[pin.category] || "#000";
                        const isRight = parseFloat(pin.left) > 70; // 70% = near right side

                        return (
                          <div
                            key={i}
                            className={`absolute ${isActive ? "z-[9999]" : "z-10"}`}
                            style={{
                              left: pin.left,
                              top: pin.top,
                              transform: "translate(-50%, -100%)",
                            }}
                          >
                            <div className="relative flex flex-col items-center">
                              {/* Pin */}
                              <div
                                className="hidden sm:block relative w-10 h-10 flex items-center justify-center cursor-pointer"
                                onClick={() =>
                                  setActivePin(isActive ? null : pin)
                                }
                              >
                                <div
                                  className="absolute w-12 h-12 rounded-full blur-2xl"
                                  style={{ backgroundColor: `${color}66` }}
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
                                  if (isActive) {
                                    setActivePin(null);
                                    setActiveFilter("All"); // optional
                                  } else {
                                    setActivePin(pin);
                                    setActiveFilter(pin.category);
                                  }
                                }}
                                className={`mt-1 text-white text-sm font-medium px-4 py-1.5 rounded-full cursor-pointer transition
    ${isActive ? "opacity-0" : "opacity-100"}`}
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="map" className="mt-[90px] mb-[40px] text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#2d403d] mb-[28px]">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[1100px] rounded-xl overflow-hidden border border-[#E7E6E2] shadow">
            <iframe
              title="America’s Outdoor Adventure Park location map"
              src="https://www.google.com/maps?ll=36.4393338,-94.8074205&z=15&output=embed"
              className="w-full h-[300px] sm:h-[380px] md:h-[480px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="hidden sm:block bg-white text-center py-5 border-t border-[#E5E7EB]">
              {/* <a
                href="https://www.google.com/maps/dir/?api=1&destination=36.4393338,-94.8074205"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D7FF9] text-white text-sm font-semibold hover:bg-[#1f65cc] transition"
              >
                <span>Get Directions</span>
                <Image
                  src="/icons/location.svg"
                  alt="Directions"
                  width={16}
                  height={16}
                  className="brightness-0 invert"
                />
              </a> */}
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
      <section id="faq" className="max-w-[1140px] mx-auto mt-[120px] px-6">
        <div className="text-center mb-[48px]">
          <h2 className="text-[36px] font-semibold text-[#2A2A2A]">
            Frequently Asked Questions
          </h2>
          <p className="text-[14px] text-[#6B7280] mt-1">
            We’ve got all your answers
          </p>
        </div>

        <AccordionFAQ items={accordionFaqItems} />
      </section>

      <ScenicFooterBlock />
    </main>
  );
}
