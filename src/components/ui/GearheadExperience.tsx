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
      <span className="inline-flex items-center gap-0">
        <Image
          src="/Mask%20group.svg"
          alt="Lounge icon"
          width={20}
          height={20}
          className="w-[18px] h-[18px]"
        />
        <Image
          src="/cigar%201.svg"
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

const HERO_BG_URL = "/Images/gearhead-bg.jpeg";
const FEATURE_IMAGE_URL =
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=1974&auto=format&fit=crop";

export default function GearheadExperience() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <div className="relative text-white overflow-hidden min-h-[420px] overflow-x-hidden w-full max-w-full">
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

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-4 overflow-x-hidden w-full">
        <div className="text-center mb-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Gearhead Getaway: All-Inclusive Experience
          </h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto">
            Hit the trails, splash in the water, unwind by the fire, and do it all again tomorrow.
            <br />
            AOAP is your go-to escape, whether it&apos;s for a day or a weekend.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-0 items-start relative overflow-visible lg:-translate-x-10">
          {/* Left column with higher z-index to overlap */}
          <div className="w-full lg:flex-1 flex flex-col relative z-30 lg:pl-8 lg:-mr-24">
            <h2 className="text-white text-base font-semibold mb-1.5">
              What&apos;s Included During <br /> Your Stay:
            </h2>
            <div
              className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden text-gray-800 p-2 relative z-40 max-w-sm lg:self-end"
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

            <div className="mt-3 relative inline-block lg:self-end">
              <button
                type="button"
                className="relative group hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                {/* Wooden Post */}
                <div className="absolute -bottom-8 left-8 z-0" style={{ height: '60px', width: '500px' }}>
                  <Image
                    src="/viewdetails image/Group (1).svg"
                    alt="Wooden post"
                    width={210}
                    height={40}
                    className="h-full w-auto"
                  />
                </div>

                {/* Wooden Sign Container */}
                <div className="relative z-10" style={{ width: '175px', height: '50px' }}>
                  <Image
                    src="/viewdetails image/Group.svg"
                    alt="Wooden sign"
                    width={182}
                    height={56}
                    className="w-full h-full object-contain"
                  />

                  {/* View Details Text and Button Overlay */}
                  <div
                    className="absolute inset-0 flex items-center justify-between"
                    style={{ paddingLeft: '20px', paddingRight: '24px' }}
                  >
                    <span className="text-white text-sm font-semibold whitespace-nowrap">View Details</span>

                    {/* Orange Circle with Double Chevrons */}
                    <div
                      className="relative flex items-center justify-center"
                      style={{ width: '30px', height: '30px', transform: 'translateX(-12px)' }}
                    >
                      <Image
                        src="/viewdetails image/Ellipse 6310.svg"
                        alt="Orange circle"
                        width={36}
                        height={36}
                        className="w-full h-full"
                      />
                      <div className="absolute inset-0 flex items-center justify-center gap-0">
                        <ChevronRight size={15} className="text-white" strokeWidth={4} />
                        <ChevronRight size={15} className="text-white -ml-1.5" strokeWidth={4} />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Right column: framed feature image */}
          <div className="w-full lg:w-[62%] relative z-10 lg:-ml-20 lg:-translate-x-16">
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
              className="absolute bottom-4 -right-8 inline-flex flex-col items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-2xl transition-all hover:scale-105"
            >
              <span className="text-xs font-semibold leading-tight text-center px-3">
                Book Your <br /> Ultimate <br /> Experience
              </span>
              <ChevronRight size={18} className="mt-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
