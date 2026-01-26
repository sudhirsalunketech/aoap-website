"use client";
import { ChevronRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import styles from "./styles/GearheadExperience.module.scss";
import { useRouter } from "next/navigation";
import { useMobile } from "@/hooks/useMobile";
import CTAButtonV2 from "../common/CTAButtonV2";
import { COLORS } from "@/constants/colors";

type Feature = {
  title: string;
  desc: string;
  icon: React.ReactNode;
  active?: boolean;
  imageUrl?: string;
};

const FEATURES: Feature[] = [
  {
    title: "Food & Dining",
    desc: "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
    active: true,
    imageUrl: "/images/gearhead-section-images/foods.jpg",
    icon: (
      <Image
        src="/images/gearhead-section-images/food-icon.png"
        alt="Dining"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Custom Cabins",
    desc: "Relax and recharge in comfort while staying close to all the adventure with all the amenities.",
    imageUrl: "/images/gearhead-section-images/cabin-gearhead.png",
    icon: (
      <Image
        src="/images/svg/camping-tent-1.svg"
        alt="Cabins"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "An Adventure of Your Choice",
    desc: "From adrenaline-packed thrills to scenic explorations we’ve got this and more.",
    imageUrl: "/images/gearhead-section-images/water-atv-gearhead.png",
    icon: (
      <Image
        src="/images/svg/beach-cabana-1.svg"
        alt="Adventure"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Activities",
    desc: "Access a wide range of included activities designed for fun, exploration, and all energy levels.",
    imageUrl: "/images/gearhead-section-images/activities.png",
    icon: (
      <Image
        src="/images/gearhead-section-images/mountain-bike.png"
        alt="Activities"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Amenities",
    desc: "Top-notch amenities in the resort make every moment feel effortless and comfortable.",
    imageUrl: "/images/gearhead-section-images/amenities.png",
    icon: (
      <Image
        src="/images/gearhead-section-images/amenities-track.png"
        alt="Amenities"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Add ons",
    desc: "Enhance your getaway with optional premium experiences and unforgettable upgrade opportunities.",
    imageUrl: "/images/gearhead-section-images/drink-gearhead.png",
    icon: (
      <Image
        src="/images/gearhead-section-images/add-ons.png"
        alt="Add ons"
        width={20}
        height={20}
      />
    ),
  },
  {
    title: "Speakeasy",
    desc: "A VIP lounge offering premium cigars and top-shelf drinks in an elegant, private setting.",
    imageUrl: "/images/gearhead-section-images/cigar-and-drinks.png",

    icon: (
      <Image
        src="/images/svg/Mask-group.svg"
        alt="Speakeasy"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Pool Complex",
    desc: "Relax and recharge at our scenic pool complex, perfect for mid-day breaks and sunsets.",
    imageUrl: "/images/amenities/resort-pool.png",

    icon: (
      <Image
        src="/images/gearhead-section-images/pool-complex.png"
        alt="Pool"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Full Concierge Service",
    desc: "From booking to bonfire, every detail handled — effortlessly.",
    imageUrl: "/images/gearhead-section-images/accordion-9.png",
    icon: (
      <Image
        src="/images/svg/employee-1.svg"
        alt="Concierge"
        width={24}
        height={24}
      />
    ),
  },
];

const HERO_BG_URL = "/images/gearhead-bg.jpeg";
const DEFAULT_FEATURE_IMAGE_URL =
  "/images/gearhead-section-images/accordion-1.png";

export default function GearheadExperience() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isImageExpanded, setIsImageExpanded] = useState<boolean>(false);
  const router = useRouter();
  const isMobile = useMobile();

  return (
    <div
      className={`${isMobile ? "" : "pl-90"} relative text-white overflow-hidden min-h-[600px] lg:min-h-[420px] overflow-x-hidden w-full max-w-full`}
    >
      {/* background via CSS class to avoid inline styles */}
      <div className="absolute inset-0 z-0 hero-bg" aria-hidden />

      {/* TOPO OVERLAY — FIGMA STYLE */}
      <div className="absolute inset-0 z-[1] bg-[url('/images/lines.png')] bg-repeat bg-[length:20px_auto] opacity-100 pointer-events-none " />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 pt-4 pb-16 lg:py-4 overflow-x-visible w-full">
        <div className="text-center mb-4 flex flex-col items-center">
          <h1 className="text-2xl lg:text-4xl font-bold text-white mb-3">
            The Ultimate All-Inclusive Adventure Getaway
          </h1>
          <p className="text-[11px] text-white/90 max-w-[520px] mt-3 mx-auto text-center md:translate-x-[15px]">
            Hit the trails, splash in the water, unwind by the fire, and do it
            all again tomorrow.
            <br />
            AOAP is your go to escape, whether it&apos;s for a day or a weekend.
          </p>
          <div className="md:hidden">
            <CTAButtonV2
              text="Book Your Ultimate Experience"
              variant="dark"
              iconSrc="/images/svg/book-your-section-image/arrow_forward.svg"
              className="mt-3 mobile-cta-orange-icon"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.open(
                    "https://www.campspot.com/book/americas-outdoor-adventure-park",
                    "_blank",
                    "noopener,noreferrer"
                  );
                }
              }}
            />
          </div>
        </div>

        {/* LEFT SHIFT PRESERVED */}
        <div className="flex flex-col lg:flex-row items-start relative overflow-visible gap-6 lg:gap-0">
          {/* Left column with higher z-index to overlap */}
          <div className="w-full lg:w-auto lg:shrink-0 flex relative z-30 lg:px-6 lg:translate-x-16">
            <div className="w-full max-w-full lg:max-w-[380px] flex flex-col md:items-start">
              {/* Feature Section Heading - aligned to left edge of the card */}
              <h2 className="text-white text-[18px] font-semibold leading-tight mb-8 text-center lg:text-left">
                What&apos;s Included During
                <br />
                Your Stay:
              </h2>

              {/* Card + items - fixed width so everything lines up */}
              <div
                className={`backdrop-blur-sm rounded-3xl mt-2 shadow-2xl overflow-hidden text-gray-800 p-2 relative z-40 w-full lg:mr-0 min-w-0 ${styles.cardWithTexture}`}
              >
                <div className={`space-y-0.5 ${styles.cardContent}`}>
                  {FEATURES.map((f, i) => {
                    const isSelected = i === selectedIndex;
                    return (
                      <React.Fragment key={f.title}>
                        {isMobile ? (
                          <div
                            className={`rounded-xl overflow-hidden transition-all duration-500 ease-in-out ${
                              isSelected && isImageExpanded
                                ? ""
                                : isSelected
                                  ? ""
                                  : "bg-white"
                            }`}
                            style={
                              isSelected && isImageExpanded
                                ? { backgroundColor: COLORS.accentGreen }
                                : {}
                            }
                          >
                            <button
                              type="button"
                              onClick={() => {
                                if (isSelected && isImageExpanded) {
                                  // If clicking the same selected item and image is open, close it
                                  setIsImageExpanded(false);
                                  setSelectedIndex(null);
                                } else {
                                  // Select new item and open image
                                  setSelectedIndex(i);
                                  setIsImageExpanded(true);
                                }
                              }}
                              className={`group w-full flex items-center gap-2 py-1 px-2 transition-all focus:outline-none ${
                                isSelected && isImageExpanded
                                  ? "text-white"
                                  : isSelected
                                    ? "text-white"
                                    : "text-gray-700"
                              }`}
                              style={
                                isSelected && isImageExpanded
                                  ? {}
                                  : isSelected
                                    ? { backgroundColor: COLORS.accentGreen }
                                    : {}
                              }
                            >
                              <div
                                className={`shrink-0 flex items-center ${
                                  isSelected && isImageExpanded
                                    ? "brightness-0 invert"
                                    : isSelected
                                      ? "brightness-0 invert"
                                      : "text-gray-500"
                                }`}
                              >
                                {f.icon}
                              </div>
                              <div className="flex-1 text-left min-w-0">
                                <span
                                  className={`font-semibold text-[9px] leading-[9px] ${
                                    isSelected && isImageExpanded
                                      ? "text-white"
                                      : isSelected
                                        ? "text-white"
                                        : "text-gray-700"
                                  }`}
                                >
                                  {f.title}
                                </span>
                                <span
                                  className={`text-[11px] ml-1 leading-[14px] ${
                                    isSelected && isImageExpanded
                                      ? "text-white"
                                      : isSelected
                                        ? "text-white"
                                        : "text-gray-600"
                                  }`}
                                >
                                  {f.desc}
                                </span>
                              </div>
                              <ChevronDown
                                size={16}
                                className={`shrink-0 transition-transform duration-300 ${
                                  isSelected && isImageExpanded
                                    ? "text-white rotate-180"
                                    : isSelected
                                      ? "text-white"
                                      : "text-gray-400"
                                }`}
                              />
                            </button>

                            {/* Mobile Image Section - Appears directly below selected item with shared background */}
                            {isSelected && (
                              <div
                                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                                  isImageExpanded
                                    ? "max-h-[1000px] opacity-100"
                                    : "max-h-0 opacity-0"
                                }`}
                              >
                                <div className="px-2 pb-2">
                                  <div className="relative rounded-lg overflow-hidden min-h-[300px] w-full">
                                    <Image
                                      src={
                                        f.imageUrl || DEFAULT_FEATURE_IMAGE_URL
                                      }
                                      alt={f.title || "Feature image"}
                                      fill
                                      sizes="100vw"
                                      className="object-cover object-center"
                                      unoptimized
                                    />
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedIndex(i);
                            }}
                            className={`group w-full flex items-center gap-2 py-1 px-2 rounded-lg transition-all focus:outline-none ${
                              isSelected
                                ? "bg-[#2D4937] text-white"
                                : "hover:bg-[#2D4937] hover:text-white"
                            }`}
                          >
                            <div
                              className={`shrink-0 flex items-center ${
                                isSelected
                                  ? "brightness-0 invert"
                                  : "text-gray-500 group-hover:brightness-0 group-hover:invert"
                              }`}
                            >
                              {f.icon}
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <span
                                className={`font-semibold text-[9px]  ${isSelected ? "text-white" : "text-gray-700 group-hover:text-white"} leading-[9px]`}
                              >
                                {f.title}
                              </span>
                              <span
                                className={`text-[11px] ml-1 leading-[14px] ${isSelected ? "text-white" : "text-gray-600 group-hover:text-white"}`}
                              >
                                {f.desc}
                              </span>
                            </div>
                            <ChevronRight
                              size={16}
                              className={`shrink-0 ${isSelected ? "text-white" : "text-gray-400 group-hover:text-white"}`}
                            />
                          </button>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* View Details sign */}
              <div className="mt-4 w-full flex lg:block">
                <button
                  type="button"
                  className="relative group cursor-pointer mx-auto lg:mx-2"
                  aria-label="View Details"
                  onClick={() => router.push("/en/all-inclusive-experience")}
                >
                  {/* Wooden Post */}
                  <div className="absolute -bottom-9 left-8 lg:left-4 z-0 w-full lg:w-[600px] h-[60px]">
                    <Image
                      src="/images/svg/viewdetails-image/Group-1.svg"
                      alt="Wooden post"
                      width={250}
                      height={30}
                      className="h-full w-auto"
                      unoptimized
                    />
                  </div>

                  {/* Wooden Sign Container */}
                  <div className="relative z-10 group-hover:rotate-[-3deg] group-hover:scale-105 transition-transform duration-300 w-[155px] h-[45px]">
                    <Image
                      src="/images/svg/viewdetails-image/Group.svg"
                      unoptimized
                      alt="Wooden sign"
                      width={175}
                      height={45}
                      className="w-full h-full object-contain"
                    />

                    <div className="absolute inset-0 flex items-center justify-between pl-5 pr-6">
                      <span className="text-white text-[13px] font-semibold whitespace-nowrap">
                        View Details
                      </span>

                      <div className="relative flex items-center justify-center w-[22px] h-[22px] -translate-x-[1px]">
                        <Image
                          src="/images/svg/viewdetails-image/Ellipse-6310.svg"
                          alt="Orange circle"
                          width={22}
                          height={22}
                          className="w-full h-full"
                          unoptimized
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Image
                            src="/images/svg/viewdetails-image/57b4f55f812ddc9a42e80d87e6c21bf06a050179.gif"
                            alt="Arrow animation"
                            width={14}
                            height={14}
                            unoptimized
                            className="w-3.5 h-3.5"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right column: framed feature image (UNCHANGED) */}
          <div className="hidden lg:block w-full lg:w-[59%] lg:shrink-0 relative z-10 lg:-ml-[15px] lg:pr-6">
            <div
              className={`relative rounded-[24px] overflow-hidden shadow-2xl pl-0 pr-6 pb-6 pt-6 ${styles.featureBgTexture}`}
            >
              <div className="relative rounded-xl overflow-hidden min-h-[600px] w-full z-10">
                <Image
                  src={
                    selectedIndex !== null && FEATURES[selectedIndex]
                      ? FEATURES[selectedIndex].imageUrl ||
                        DEFAULT_FEATURE_IMAGE_URL
                      : DEFAULT_FEATURE_IMAGE_URL
                  }
                  alt={
                    selectedIndex !== null && FEATURES[selectedIndex]
                      ? FEATURES[selectedIndex].title || "Feature image"
                      : "Feature image"
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 62vw, 868px"
                  className="object-cover object-center"
                  unoptimized
                />
              </div>
            </div>

            <button
              type="button"
              className="absolute top-[50%] -translate-y-1/2 hidden lg:flex lg:right-0 xl:-right-6 z-20 w-[120px] h-[120px] flex-col items-center justify-center cursor-pointer group overflow-visible"
              aria-label="Book Your Ultimate Experience"
              onClick={() => {
                window.open(
                  "https://www.campspot.com/book/americas-outdoor-adventure-park",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
            >
              {/* Glow SVG */}
              <div className="absolute pointer-events-none z-0 w-[160px] h-[160px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <Image
                  src="/images/gearhead-section-images/glow.svg"
                  alt="Glow effect"
                  width={180}
                  height={180}
                  className="opacity-100 group-hover:opacity-0 transition-opacity duration-300"
                  unoptimized
                />
              </div>

              {/* Orange circle background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="pointer-events-none transition-all duration-300 w-[120px] h-[120px] rounded-full bg-brand-orange" />

                {/* Color overlay on hover */}
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[rgba(45,73,55,1)]" />
              </div>

              {/* Circular text inside the circle */}
              <div className="absolute inset-0 w-[120px] h-[120px] pointer-events-none flex items-center justify-center">
                <svg
                  className="circular-text-svg"
                  width="120"
                  height="120"
                  viewBox="0 0 120 120"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <defs>
                    <path
                      id="circular-path-book"
                      d="M 60, 10 A 50, 50 0 1, 1 60, 110 A 50, 50 0 1, 1 60, 10"
                      fill="none"
                    />
                  </defs>
                  <text
                    fill="white"
                    fontSize="7"
                    fontWeight="700"
                    letterSpacing="0.15px"
                    fontFamily="Poppins, sans-serif"
                  >
                    <textPath href="#circular-path-book" startOffset="0%">
                      BOOK YOUR ULTIMATE EXPERIENCE • BOOK YOUR ULTIMATE
                      EXPERIENCE • BOOK YOUR ULTIMATE EXPERIENCE • BOOK YOUR
                      ULTIMATE EXPERIENCE • BOOK YOUR ULTIMATE EXPERIENCE • BOOK
                      YOUR ULTIMATE EXPERIENCE •
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* White circle with arrow - centered */}
              <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <div className="relative w-[28px] h-[28px] flex items-center justify-center">
                  <Image
                    src="/images/svg/book-your-section-image/Ellipse-6304.svg"
                    alt="White circle outline"
                    width={28}
                    height={28}
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    unoptimized
                  />
                  <Image
                    src="/images/svg/book-your-section-image/arrow_forward.svg"
                    alt="Arrow forward"
                    width={11}
                    height={10}
                    className="relative z-10 arrow-slide-animation"
                    unoptimized
                  />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Local CSS to replace inline styles (keeps design identical) */}
      <style jsx>{`
        .hero-bg {
          background-image:
            linear-gradient(
              180deg,
              var(--Accent-Green, #2d4937) 0%,
              rgba(51, 66, 56, 0.4) 41.99%,
              var(--Accent-Green, #2d4937) 100%
            ),
            url(${HERO_BG_URL});
          background-size: cover;
          background-position: center;
        }
      `}</style>
      <style jsx global>{`
        @keyframes arrow-slide {
          0% {
            transform: translateX(0);
            opacity: 1;
          }
          50% {
            transform: translateX(30px);
            opacity: 0;
          }
          51% {
            transform: translateX(-30px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .group:hover .arrow-slide-animation {
          animation: arrow-slide 0.6s ease-in-out forwards;
        }

        @keyframes rotate-circular-text {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        .circular-text-svg {
          position: absolute;
          left: 50%;
          top: 50%;
          animation: rotate-circular-text 15s linear infinite;
          transform-origin: 60px 60px;
        }

        .mobile-cta-orange-icon button span[class*="iconWrapper"] {
          background-color: #f5a039 !important;
          border: none !important;
        }

        .mobile-cta-orange-icon button:hover span[class*="iconWrapper"] {
          background-color: #f5a039 !important;
          border: none !important;
        }
      `}</style>
    </div>
  );
}
