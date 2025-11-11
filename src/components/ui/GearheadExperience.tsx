"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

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
        src="/svg4089.svg"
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
        src="/camping-tent%201.svg"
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
        src="/beach-cabana%201.svg"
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
        src="/track%201.svg"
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
        src="/charcuterie%201.svg"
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
      <span className="inline-flex items-center gap-1">
        <Image
          src="/cigar%201.svg"
          alt="Cigar icon"
          width={20}
          height={20}
          className="w-[18px] h-[18px]"
        />
        <Image
          src="/Mask%20group.svg"
          alt="Lounge icon"
          width={20}
          height={20}
          className="w-[18px] h-[18px]"
        />
      </span>
    ),
  },
  {
    title: "1-Hour Pro Photo Session",
    desc: "Capture your adventure with a professional on-site shoot.",
    icon: (
      <Image
        src="/video-camera%201.svg"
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
        src="/merchandising%201.svg"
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
        src="/employee%201.svg"
        alt="Concierge icon"
        width={24}
        height={24}
        className="w-6 h-6"
      />
    ),
  },
];

const HERO_BG_URL =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2060&auto=format&fit=crop";
const FEATURE_IMAGE_URL =
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=1974&auto=format&fit=crop";

export default function GearheadExperience() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <section className="relative text-white overflow-hidden min-h-[420px] overflow-x-hidden w-full max-w-full">
      {/* Top Border SVG */}
      <div className="absolute top-0 left-0 w-full z-20 overflow-hidden" style={{ height: "56px", maxWidth: "100%" }}>
        <img
          src="/all-inclusive-section-border-top.svg"
          alt=""
          className="w-full h-full object-cover"
          style={{ objectPosition: "top", maxWidth: "100%", width: "100%" }}
          aria-hidden="true"
        />
      </div>
      <div
        className="absolute inset-0"
        style={
          {
            backgroundImage: `linear-gradient(rgba(22,38,30,0.65), rgba(22,38,30,0.65)), url(${HERO_BG_URL})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          } as React.CSSProperties
        }
        aria-hidden={true}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-8 py-4 overflow-x-hidden w-full">
        <div className="text-center mb-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Gearhead Getaway: All-Inclusive Experience
          </h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto">
            Hit the trails, splash in the water, unwind by the fire, and do it
            all again tomorrow.
            <br />
            AOAP is your go-to escape, whether it&apos;s for a day or a weekend.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 items-start">
          <div className="w-full lg:w-[38%]">
            <h2 className="text-white text-base font-semibold mb-1.5">
              What&apos;s Included During
              <br />
              Your Stay:
            </h2>

            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden text-gray-800 p-2 relative lg:translate-x-[90px] lg:z-30 max-w-full">
              <div className="space-y-2">
                {FEATURES.map((f, i) => {
                  const isSelected = i === selectedIndex;
                  return (
                    <button
                      key={f.title}
                      type="button"
                      onClick={() => setSelectedIndex(i)}
                      className={`group w-full flex items-start gap-2 p-2 rounded-lg transition-all focus:outline-none ${isSelected ? "bg-[#2D4937]/10 border-l-4 border-[#2D4937]" : "hover:bg-[#2D4937] hover:text-white"}`}
                    >
                      <div
                        className={`shrink-0 w-4 h-4 ${isSelected ? "text-[#2D4937]" : "text-gray-500"}`}
                      >
                        {f.icon}
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <h3
                          className={`font-semibold text-[11px] ${isSelected ? "text-gray-900" : "text-gray-700"}`}
                        >
                          {f.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-gray-600 leading-relaxed">
                          {f.desc}
                        </p>
                      </div>
                      <ChevronRight
                        size={16}
                        className={`shrink-0 ${isSelected ? "text-[#2D4937]" : "text-gray-400 group-hover:text-white"}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-1.5 rounded-full text-[11px] font-semibold shadow-lg transition-colors"
              >
                View Details
                <ChevronRight size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* Right column: framed feature image */}
          <div className="w-full lg:w-[62%] relative">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-[#2b3a33]/85 px-2.5 pb-1.5 pt-4">
              <div
                className="absolute inset-0 rounded-[28px] pointer-events-none"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 8px, transparent 8px, transparent 16px)",
                  mask: "linear-gradient(#000,#000) padding-box, linear-gradient(#000,#000)",
                  WebkitMaskComposite: "destination-out",
                }}
                aria-hidden={true}
              />

              <svg
                className="absolute -top-5 left-6 right-6 h-12 text-white/15"
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path d="M0,20 C20,0 80,0 100,20" fill="currentColor" />
              </svg>

              <div className="relative rounded-xl overflow-hidden">
                <Image
                  src={FEATURE_IMAGE_URL}
                  alt="Buffet pans with vegetables and food"
                  width={1200}
                  height={800}
                  className="object-cover w-full h-auto block"
                />
              </div>
            </div>

            <button
              type="button"
              className="absolute bottom-4 -right-8 inline-flex flex-col items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-2xl transition-all hover:scale-105"
            >
              <span className="text-xs font-semibold leading-tight text-center px-3">
                Book Your
                <br />
                Ultimate
                <br />
                Experience
              </span>
              <ChevronRight size={18} className="mt-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
