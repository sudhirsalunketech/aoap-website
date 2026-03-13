"use client";

import React, { useState, useEffect } from "react";

import ActivityCard from "@/components/amenities/ActivityCard";
import HeroHeadderSection from "@/components/common/HeroHeadderSection";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import SectionNav from "@/components/common/SectionNav";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";

import {
  MainNavbarV2,
  HeroHeaderSectionV2,
} from "@/components/common/MainNavbarV2";

import {
  allOtherActivitiesData,
  allOtherActivitiesType,
} from "./allOtherActivitiesData";
import { gearheadData, GearheadType } from "./gearHeadData";

const Links = [
  { name: "Included Activities", id: "included-activities" },
  { name: "All Other Activities", id: "all-other-activities" },
];

const ViewAllActivities = () => {
  const isMobile = useMobile();
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* ========================================
          MainNavbarV2 - Self-contained navbar
          ======================================== */}
      {/* <MainNavbarV2 /> */}

      {/* ========================================
          HeroHeaderSectionV2 - Clean hero section
          ======================================== */}
      <HeroHeaderSectionV2
        bgImage="/images/activities-header-bg.webp"
        heading="All Activities That Turn Up the Thrill & Fun"
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      >
        {/* Children: White card overlapping the hero bottom */}
        <div className="max-w-4xl mx-auto text-center bg-white p-8 ">
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4">
            Curated <span className="text-[#f2a94a]">Adventures</span> for Every
            Escape
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            At America&apos;s Outdoor Adventure Park, adventure isn&apos;t
            one-size-fits-all — it&apos;s a menu of unforgettable experiences.
          </p>
        </div>
      </HeroHeaderSectionV2>

      {/* ========================================
          SECTION NAV
          ======================================== */}
      <section className="w-full flex justify-center my-12">
        <div
          className="relative w-full max-w-[900px] h-[120px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/view-all-adventure-green-bg.png')`,
          }}
        >
          <div className="relative z-10">
            <SectionNav
              links={Links}
              className="sticky top-0 z-50 flex gap-4"
              itemClassName="color: white; padding: 10px 20px; font-size: 16px; transition: 0.3s;"
              activeClassName="color: #F5A039; font-weight: bold; border-bottom: 2px solid #F5A039;"
            />
          </div>
        </div>
      </section>

      {/* ========================================
          INCLUDED ACTIVITIES
          ======================================== */}
      <section
        className="py-16 px-4 max-w-7xl mx-auto"
        id="included-activities"
      >
        <h2 className="relative text-center z-20 text-3xl font-bold pb-20">
          Included Activities
        </h2>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {gearheadData.map((item: GearheadType) => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative group"
            >
              {/* Smoke Background */}
              <div
                className={`absolute left-1/2 top-1/2 w-[120%] h-[120%] -translate-x-1/2 -translate-y-1/2 bg-no-repeat bg-center bg-cover transition-all duration-300 ease-out pointer-events-none ${
                  hoveredId === item.id
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95"
                }`}
                style={{
                  backgroundImage: `url('/images/amenities/smoke-bg.png')`,
                  zIndex: 0,
                }}
              />

              {/* Card */}
              <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                <ActivityCard
                  image={item.image}
                  title={item.title}
                  description={item.description}
                  subtitle=""
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================
          ALL OTHER ACTIVITIES
          ======================================== */}
      <section
        className="py-16 px-4 max-w-7xl mx-auto bg-cover bg-center"
        id="all-other-activities"
        style={{
          backgroundImage: `url('/images/all-other-activities-bg.png')`,
        }}
      >
        <h2 className="relative text-center z-20 text-3xl font-bold pb-20">
          All Other Activities
        </h2>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {allOtherActivitiesData.map((item: allOtherActivitiesType) => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative group"
            >
              {/* Smoke Background */}
              <div
                className={`absolute left-1/2 top-1/2 w-[120%] h-[120%] -translate-x-1/2 -translate-y-1/2 bg-no-repeat bg-center bg-cover transition-all duration-300 ease-out pointer-events-none ${
                  hoveredId === item.id
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95"
                }`}
                style={{
                  backgroundImage: `url('/images/amenities/smoke-bg.png')`,
                  zIndex: 0,
                }}
              />

              {/* Card */}
              <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                <ActivityCard
                  image={item.image}
                  title={item.title}
                  description={item.description}
                  subtitle=""
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <ScenicFooterBlock />
    </>
  );
};

export default ViewAllActivities;
