"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMobile } from "@/hooks/useMobile";
import MainNavBar from "@/components/ui/MainNavBar";
import AmenitiesSidebar from "@/components/amenities/AmenitiesSidebar";
import AmenitiesSections from "@/components/amenities/AmenitiesSections";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import Image from "next/image";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";

const Page: React.FC = () => {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState<string>("water");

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

  // Refs for each section
  const waterRef = useRef<HTMLDivElement | null>(null);
  const adventureRef = useRef<HTMLDivElement | null>(null);
  const foodRef = useRef<HTMLDivElement | null>(null);
  const facilitiesRef = useRef<HTMLDivElement | null>(null);

  // Ref map
  const refMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
    water: waterRef,
    adventure: adventureRef,
    food: foodRef,
    facilities: facilitiesRef,
  };

  // Scroll to section
  const handleNavigate = (id: string) => {
    refMap[id]?.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Scroll Spy Logic
  useEffect(() => {
    const sections = [
      { id: "water", ref: waterRef },
      { id: "adventure", ref: adventureRef },
      { id: "food", ref: foodRef },
      { id: "facilities", ref: facilitiesRef },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => {
      if (section.ref.current) observer.observe(section.ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* NAVBAR */}
      <div className="fixed top-0 left-0 right-0 z-[999]">
        <MainNavbarV2 onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
      </div>

      {/* HERO SECTION */}
      <section className="relative w-full h-[300px] md:h-[450px] flex items-center justify-center bg-[url('/images/map/panoroma-img.jpg')] bg-cover bg-center">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Bottom Border Image */}
        {/* Bottom SVG Border */}
        <img
          src="/icons/spikes-border-bottom-white.svg"
          alt="border"
          className="absolute bottom-0 left-0 w-full h-auto pointer-events-none select-none"
        />

        {/* Heading */}
        <div className="relative z-10 text-center">
          <h1 className="text-white text-3xl md:text-4xl font-semibold">
            Our Top{" "}
            <span className="relative inline-block px-4 py-1">
              <span className="absolute inset-0 bg-[url('/images/amenities/heading-bg.webp')] bg-no-repeat bg-contain bg-center"></span>
              <span className="relative z-10 text-white">Amenities</span>
            </span>{" "}
            at a Glance
          </h1>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="w-full py-16 flex flex-col gap-3 items-center text-center px-4 bg-background">
        <h2 className="text-foreground text-4xl">
          <span className="text-[color:var(--brand-orange)]">Amenities</span>{" "}
          Built for Adventure and Relaxation
        </h2>

        <p className="mt-4 max-w-2xl text-[color:var(--medium-gray)]">
          At America’s Outdoor Adventure Park, the thrill never stops, but
          comfort is always close by. Our amenities are crafted for explorers
          who love both the rush of adventure and the ease of relaxation.
        </p>
      </section>

      {/* MAIN LAYOUT */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-[1fr_2fr] md:gap-5 lg:grid-cols-[280px_1fr] lg:gap-10 items-start pb-24 px-4">
        <AmenitiesSidebar
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        <AmenitiesSections refsMap={refMap} />
      </section>
      <div className="mt-40">
        <ScenicFooterBlock />
      </div>
    </>
  );
};

export default Page;
