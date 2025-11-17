"use client";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

type Feature = {
  title: string;
  desc: string;
  icon: React.ReactNode;
  active?: boolean;
};

const FEATURES: Feature[] = [
  {
    title: "All–You–Can–Eat Dining",
    desc: "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
    active: true,
    icon: (
      <Image
        src="/images/svg/svg4089.svg"
        alt="Dining icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
  {
    title: "Guided Excursion Pass",
    desc: "One unforgettable guided adventure is included with every stay.",
    icon: (
      <Image
        src="/images/svg/camping-tent 1.svg"
        alt="Guided excursion icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
  {
    title: "Private Cabana Escape",
    desc: "Your shaded lakeside lounge for rest, recharge, and connection.",
    icon: (
      <Image
        src="/images/svg/beach-cabana 1.svg"
        alt="Cabana icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
  {
    title: "RC Adventure Rental",
    desc: "Take the controls with a complimentary RC boat or car rental.",
    icon: (
      <Image
        src="/images/svg/track 1.svg"
        alt="Track icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
  {
    title: "Gourmet Charcuterie Board",
    desc: "Share a chef-curated spread of artisanal bites and local flavor.",
    icon: (
      <Image
        src="/images/svg/charcuterie 1.svg"
        alt="Charcuterie icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
  {
    title: "Cigar Lounge Access (2026)",
    desc: "Enjoy your first cigar and drink on us when the lounge opens.",
    icon: (
      <span className="inline-flex items-center gap-0">
        <Image
          src="/images/svg/Mask group.svg"
          alt="Lounge icon"
          width={20}
          height={20}
          className="w-[18px] h-[18px]"
        />
        <Image
          src="/images/svg/cigar 1.svg"
          alt="Cigar icon"
          width={10}
          height={20}
          className="w-[10px] h-[14px]"
        />
      </span>
    ),
  },
  {
    title: "1-Hour Pro Photo Session",
    desc: "Capture your adventure with a professional on-site shoot.",
    icon: (
      <Image
        src="/images/svg/video-camera 1.svg"
        alt="Video camera icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
  {
    title: "Limited-Edition Merch Pack",
    desc: "Take home exclusive AOAP gear made for our guests only.",
    icon: (
      <Image
        src="/images/svg/merchandising 1.svg"
        alt="Merchandising icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
  {
    title: "Full Concierge Service",
    desc: "From booking to bonfire, every detail handled — effortlessly.",
    icon: (
      <Image
        src="/images/svg/employee 1.svg"
        alt="Concierge icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
];

const HERO_BG_URL = "/images/gearhead-bg.jpeg";
const FEATURE_IMAGE_URL = "/images/gearhead section images/5432e511479194f543f4fd282f40edf20c4bd3f9 (3).png";

export default function GearheadExperience() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <div className="relative text-white overflow-hidden min-h-[600px] lg:min-h-[420px] overflow-x-hidden w-full max-w-full">
      <div
        className="absolute inset-0 z-0"
        style={
          {
            backgroundImage: `linear-gradient(180deg, var(--Accent-Green, #2D4937) 0%, rgba(51, 66, 56, 0.40) 41.99%, var(--Accent-Green, #2D4937) 100%), url(${HERO_BG_URL})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          } as React.CSSProperties
        }
        aria-hidden={true}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 pt-4 pb-16 lg:py-4 overflow-x-visible w-full">
        <div className="text-center mb-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Gearhead Getaway: All-Inclusive Experience
          </h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto">
            Hit the trails, splash in the water, unwind by the fire, and do it all again tomorrow.
            <br className="hidden lg:inline" />
            AOAP is your go-to escape, whether it&apos;s for a day or a weekend.
          </p>
        </div>

        {/* LEFT SHIFT PRESERVED */}
        <div className="flex flex-col lg:flex-row items-start relative overflow-visible gap-6 lg:gap-0">
          {/* Left column with higher z-index to overlap */}
          {/* ---------- LEFT COLUMN: updated for alignment ---------- */}
          <div className="w-full lg:w-auto lg:shrink-0 flex relative z-30 lg:px-6 lg:translate-x-16">
            {/* Constrain the left block to a fixed width on large screens so heading, card and sign align */}
            <div className="w-full max-w-full lg:max-w-[380px] flex flex-col items-start">
              {/* Mobile CTA Button - Only visible on mobile */}
              <button
                type="button"
                className="lg:hidden w-full py-3 px-6 mb-4 rounded-full text-white font-semibold transition-all hover:scale-105 cursor-pointer self-center flex items-center justify-between gap-3"
                style={{ backgroundColor: "#494745" }}
                aria-label="Book Your Ultimate Experience"
              >
                <span>Book Your Ultimate Experience</span>
                {/* Orange circle with arrow */}
                <div className="relative flex items-center justify-center shrink-0 w-[28px] h-[28px] rounded-full" style={{ backgroundColor: "#F5A039" }}>
                  <Image
                    src="/images/svg/book your section image /arrow_forward.svg"
                    alt="Arrow forward"
                    width={11}
                    height={10}
                    className="relative z-10"
                  />
                </div>
              </button>

              {/* Feature Section Heading - aligned to left edge of the card */}
              <h2 className="text-white text-base font-semibold mb-4 text-center lg:text-left w-full self-center lg:self-start">
                {"What's Included During"} <br className="hidden lg:block" /> Your Stay:
              </h2>

              {/* Card + items - fixed width so everything lines up */}
              <div
                className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden text-gray-800 p-2 relative z-40 w-full lg:mr-0"
                style={{ minWidth: 0 }}
              >
                <div className="space-y-0.5">
                  {FEATURES.map((f, i) => {
                    const isSelected = i === selectedIndex;
                    return (
                      <button
                        key={f.title}
                        type="button"
                        onClick={() => setSelectedIndex(i)}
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
                            className={`font-semibold text-[11px] ${
                              isSelected ? "text-white" : "text-gray-700 group-hover:text-white"
                            } leading-[9px]`}
                          >
                            {f.title}
                          </span>
                          <span className={`text-[11px] ml-1 leading-[9px] ${isSelected ? "text-white" : "text-gray-600 group-hover:text-white"}`}>
                            {f.desc}
                          </span>
                        </div>
                        <ChevronRight
                          size={16}
                          className={`shrink-0 ${
                            isSelected ? "text-white" : "text-gray-400 group-hover:text-white"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* View Details sign - placed directly under the card, aligned to card left edge.
                  On lg screens it uses a small negative translateX to visually match the wooden-post placement */}
              <div className="mt-4 w-full flex lg:block">
                <button
                  type="button"
                  className="relative group hover:scale-105 transition-transform duration-300 cursor-pointer mx-auto lg:mx-0"
                  aria-label="View Details"
                >
                  {/* Wooden Post (keeps absolute image inside but sized to fit card) */}
                  <div className="absolute -bottom-9 left-8 lg:left-4 z-0 w-full lg:w-[600px]" style={{ height: 60 }}>
                    <Image
                      src="/images/svg/viewdetails image/Group (1).svg"
                      alt="Wooden post"
                      width={250}
                      height={40}
                      className="h-full w-auto"
                    />
                  </div>

                  {/* Wooden Sign Container - sized to card width */}
                  <div className="relative z-10" style={{ width: '165px', height: '45px' }}>
                    <Image
                      src="/images/svg/viewdetails image/Group.svg"
                      alt="Wooden sign"
                      width={182}
                      height={50}
                      className="w-full h-full object-contain"
                    />

                    <div
                      className="absolute inset-0 flex items-center justify-between"
                      style={{ paddingLeft: '20px', paddingRight: '24px' }}
                    >
                      <span className="text-white text-xs font-semibold whitespace-nowrap">View Details</span>

                      <div
                        className="relative flex items-center justify-center"
                        style={{ width: '30px', height: '30px', transform: 'translateX(-12px)' }}
                      >
                        <Image
                          src="/images/svg/viewdetails image/Ellipse 6310.svg"
                          alt="Orange circle"
                          width={32}
                          height={32}
                          className="w-full h-full"
                        />
                        <div className="absolute inset-0 flex items-center justify-center gap-0">
                          <ChevronRight size={13} className="text-white" strokeWidth={4} />
                          <ChevronRight size={13} className="text-white -ml-1.5" strokeWidth={4} />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
          {/* ---------- end updated left column ---------- */}

          {/* Right column: framed feature image (UNCHANGED) */}
          <div className="hidden lg:block w-full lg:w-[59%] lg:shrink-0 relative z-10 lg:-ml-[15px] lg:pr-6">
            <div
              className="relative rounded-[24px] overflow-hidden shadow-2xl pl-0 pr-6 pb-6 pt-6"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(73,71,69,0.85), rgba(73,71,69,0.85)), url('/images/bg-white.jpeg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="relative rounded-xl overflow-hidden min-h-[600px] w-full">
                <Image
                  src={FEATURE_IMAGE_URL}
                  alt="Buffet pans with vegetables and food"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 62vw, 868px"
                  className="object-cover"
                  style={{ objectPosition: 'center' }}
                />
              </div>
            </div>

            <button
              type="button"
              className="absolute top-[50%] -translate-y-1/2 -right-[66px] z-20 w-[140px] h-[140px] flex flex-col items-center justify-center transition-all hover:scale-105 cursor-pointer"
            >
              {/* Orange circle background */}
              <div className="absolute inset-0">
                <Image
                  src="/images/svg/book your section image /Ellipse 6307.svg"
                  alt="Orange circle background"
                  width={140}
                  height={140}
                  className="w-full h-full"
                />
              </div>
              
              {/* Text content */}
              <div className="relative z-10 text-white text-xs font-semibold leading-tight text-center px-3 mb-2">
                Book Your <br /> Ultimate <br /> Experience
              </div>
              
              {/* White circle with arrow */}
              <div className="relative z-10 flex items-center justify-center mt-1">
                <div className="relative w-[28px] h-[28px] flex items-center justify-center">
                  <Image
                    src="/images/svg/book your section image /Ellipse 6304.svg"
                    alt="White circle outline"
                    width={28}
                    height={28}
                    className="absolute inset-0 w-full h-full"
                  />
                  <Image
                    src="/images/svg/book your section image /arrow_forward.svg"
                    alt="Arrow forward"
                    width={11}
                    height={10}
                    className="relative z-10"
                  />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
