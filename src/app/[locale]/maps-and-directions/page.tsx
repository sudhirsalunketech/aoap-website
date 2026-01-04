"use client";
import HeroHeader from "@/components/common/HeroHeader";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import { useState } from "react";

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

function FAQSection({ id, faqs }: { id: string; faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id={id} className="max-w-[1140px] mx-auto mt-[120px] px-6">
      {/* Title */}
      <div className="text-center mb-[48px]">
        <h2 className="text-[36px] font-semibold text-[#2A2A2A]">
          Frequently Asked Questions
        </h2>
        <p className="text-[14px] text-[#6B7280] mt-1">
          We’ve got all your answers
        </p>
      </div>

      <div className="space-y-[20px]">
        {faqs.map((f, i) => {
          const isOpen = openIndex === i;

          return (
            <div
              key={i}
              className="bg-[#FFF4E8] rounded-[14px] px-6 py-5 shadow-sm"
            >
              {/* Question Row */}
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggle(i)}
              >
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/maps-and-directions-images/help-question.png"
                    alt="Question"
                    width={24}
                    height={24}
                  />
                  <p className="text-[15px] font-semibold text-[#2A2A2A]">
                    {f.q}
                  </p>
                </div>

                <Image
                  src="/images/maps-and-directions-images/add-icon-faq.png"
                  alt="Toggle"
                  width={28}
                  height={28}
                  className={`transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </div>

              {/* Answer */}
              {isOpen && (
                <p className="mt-4 pl-[40px] text-[14px] leading-[1.7] text-[#4B5563]">
                  {f.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function MapsPage() {
  return (
    <main>
      <HeroHeader
        bgImage="/images/maps-and-directions-images/hero-bg.png"
        vectorText="Maps & Directions"
        heading="Navigate Your Adventure with Ease!"
        description="Get a glimpse of everything our resort has to offer with our detailed map. Discover nearby attractions, dining spots, and key amenities to plan your perfect adventure. Whether you’re finding your way or picking the ideal spot to stay, we’ve got you covered!"
      />

      {/* maps content here */}
      {/* ================= MAP EXPLORER ================= */}
      {/* <section className="relative w-full pt-[260px] pb-[120px] -mt-[220px] overflow-hidden"> */}
      <section
        className="relative w-full pt-[120px] pb-[50px] -mt-[120px] overflow-hidden px-6 md:px-10 lg:px-16"
        style={{
          backgroundImage:
            "url('/images/maps-and-directions-images/main-bg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "600px",
          backgroundPosition: "center",
        }}
      >
        {/* <div className="relative max-w-[1400px] mx-auto px-8"> */}
        <div className="relative max-w-[1300px] mx-auto px-4 md:px-6">
          {/* Title */}
          <h2 className="text-center text-[36px] font-semibold text-[#2A2A2A] mb-10">
            Explore the Park, One Path at a Time
          </h2>

          <div className="relative flex gap-6  bg-transparent">
            {/* LEFT FILTER PANEL */}
            <div className="w-[260px] space-y-3">
              <p className="font-semibold text-[14px] text-[#111827] mb-3">
                Filters
              </p>

              {[
                ["Pool Complex", "pool-icon.png"],
                ["Track", "race-track-icon.png"],
                ["Trails", "trails-icon.png"],
                ["Food Court", "food-court-icon.png"],
                ["Bar", "bar-icon.png"],
                ["Bathhouse", "bathhouse-icon.png"],
                ["Duplex Cabins", "duplex-trackside-dry-cabins.png"],
                ["Trackside Cabins", "duplex-trackside-dry-cabins.png"],
                ["Lakehouse", "lakehouse-icon.png"],
                ["Dry Cabins", "duplex-trackside-dry-cabins.png"],
                ["Pavillion", "pavillion-icon.png"],
                ["Park Entrance", "park-icon.png"],
              ].map(([label, icon], i) => {
                const active = i === 0;

                return (
                  <button
                    key={label}
                    className={`
          group
          w-full flex items-center gap-3
          px-3 py-[7px]
          rounded-[10px]
          text-[13px]
          font-medium
          transition
          border
          ${
            active
              ? "bg-[#2D7FF9] border-[#2D7FF9] text-white shadow-md"
              : "bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]"
          }
        `}
                  >
                    {/* icon box */}
                    <span
                      className={`
            w-6 h-6 flex items-center justify-center rounded-[6px]
            ${active ? "bg-white/20" : "bg-[#F3F4F6]"}
          `}
                    >
                      <Image
                        src={`/images/maps-and-directions-images/${icon}`}
                        alt={label}
                        width={14}
                        height={14}
                        className="w-3.5 h-3.5 object-contain"
                      />
                    </span>

                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* MAP AREA */}
            <div className="relative flex-1">
              {/* <div className="relative flex-1  overflow-hidden shadow-xl"> */}
              <div className="relative flex-1 overflow-hidden shadow-xl">
                {/* REQUIRED height wrapper for next/image fill */}
                <div className="relative w-full h-[720px]">
                  {/* Top map border */}
                  <Image
                    src="/images/maps-and-directions-images/bottom-map-border.png"
                    alt=""
                    fill
                    className="object-contain z-20 pointer-events-none"
                  />
                  <Image
                    src="/images/maps-and-directions-images/map-and-parking.png"
                    alt="AOAP Map"
                    fill
                    className="object-cover"
                    priority
                  />

                  <Image
                    src="/images/maps-and-directions-images/bottom-map-border.png"
                    alt=""
                    fill
                    className="object-contain z-20 pointer-events-none"
                  />
                  {/* POOL COMPLEX SIGN */}
                  <div
                    className="absolute z-30"
                    style={{
                      left: "46%",
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {" "}
                    <Image
                      src="/images/maps-and-directions-images/pool-sign.png"
                      alt="Pool Complex"
                      width={140}
                      height={60}
                    />
                  </div>

                  {/* Trails label */}
                  <div className="absolute top-[240px] left-[220px] bg-[#F59A23] text-black px-5 py-2 rounded-[6px] text-sm font-semibold z-30">
                    Trails
                  </div>

                  {/* Pool pin */}
                  <div
                    className="absolute z-30"
                    style={{
                      left: "48%",
                      top: "52%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <Image
                      src="/images/maps-and-directions-images/pool-icon.png"
                      alt="Pool"
                      width={40}
                      height={40}
                    />{" "}
                    <span className="block mt-1 bg-[#2D7FF9] text-white text-xs px-3 py-1 rounded-full text-center">
                      POOL COMPLEX
                    </span>
                  </div>
                </div>
                {/* Pool Card */}
                <div
                  className="absolute w-[360px] bg-white rounded-[18px] shadow-xl overflow-hidden z-30"
                  style={{
                    left: "52%",
                    top: "44%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {/* header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b">
                    <p className="font-semibold text-[16px]">Pool Complex</p>
                    <span className="text-gray-400 text-xl">×</span>
                  </div>

                  <Image
                    src="/images/maps-and-directions-images/peoples-in-pool.png"
                    alt=""
                    width={360}
                    height={180}
                    className="object-cover w-full"
                  />

                  <div className="px-4 py-4">
                    <p className="text-[12px] font-semibold text-[#6B7280] mb-2">
                      AMENITIES
                    </p>
                    <ul className="space-y-2 text-[14px]">
                      <li>• Private Pool Cabanas</li>
                      <li>• Pool side Bar</li>
                      <li>• Family pool / Toddler Pool</li>
                      <li>• Lazy River Access</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="map" className="mt-[90px] mb-[40px] text-center">
        <h2 className="text-[24px] md:text-[28px] font-semibold text-[#2d403d] mb-[28px]">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-[#E7E6E2] shadow">
            <Image
              src="/images/maps-and-directions-images/map.png"
              alt="Big Map"
              width={1200}
              height={480}
              className="w-full h-[420px] md:h-[480px] object-cover"
            />
          </div>
        </div>
      </section>
      <FAQSection id="faq" faqs={FAQS} />
      <ScenicFooterBlock />
    </main>
  );
}
