"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
import AnnouncementBar from "@/components/ui/AnnouncementBar";
import MainNavBar from "@/components/ui/MainNavBar";
import MobileSidebar from "@/components/MobileSidebar";
import BookingAvailabilityWidget from "@/components/common/BookingAvailabilityWidget";
import ActivitiesSidebar from "@/components/activities/ActivitiesSidebar";
import ActivitiesSections from "@/components/activities/ActivitiesSections";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

const Page = () => {
  const isMobile = useMobile();
  const [activeSection, setActiveSection] = useState<string>(
    "all-inclusive-adventures"
  );
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Refs for each section
  const allInclusiveAdventuresRef = useRef<HTMLDivElement | null>(null);
  const premiumRef = useRef<HTMLDivElement | null>(null);
  const allInclusiveAmenitiesRef = useRef<HTMLDivElement | null>(null);
  const familyRef = useRef<HTMLDivElement | null>(null);

  // Ref map
  const refMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
    "all-inclusive-adventures": allInclusiveAdventuresRef,
    premium: premiumRef,
    "all-inclusive-amenities": allInclusiveAmenitiesRef,
    family: familyRef,
  };

  // Scroll to section
  const handleNavigate = (id: string) => {
    refMap[id]?.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Hash scrolling on mount and hash change
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.substring(1);
      if (hash && refMap[hash]?.current) {
        setTimeout(() => {
          refMap[hash]?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
          setActiveSection(hash);
        }, 100);
      }
    };

    // Scroll on initial load
    scrollToHash();

    // Listen for hash changes
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll Spy Logic
  useEffect(() => {
    const sections = [
      { id: "all-inclusive-adventures", ref: allInclusiveAdventuresRef },
      { id: "premium", ref: premiumRef },
      { id: "all-inclusive-amenities", ref: allInclusiveAmenitiesRef },
      { id: "family", ref: familyRef },
    ];

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 150; // Offset for navbar and spacing

      // Find the section that's currently in view
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          const sectionTop = rect.top + window.scrollY;

          // If we've scrolled past the start of this section
          if (scrollPosition >= sectionTop - 100) {
            setActiveSection(section.id);
            return;
          }
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section with the highest intersection ratio
        let maxRatio = 0;
        let activeId: string | null = null;

        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio;
          if (entry.isIntersecting && ratio > maxRatio) {
            maxRatio = ratio;
            activeId = entry.target.id;
          }
        });

        // Update active section if we found one with significant visibility
        if (activeId && maxRatio >= 0.1) {
          setActiveSection(activeId);
        } else {
          // Fallback to scroll position check
          updateActiveSection();
        }
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
        rootMargin: "-100px 0px -50% 0px",
      }
    );

    // Wait a bit for refs to be ready, then observe
    const timeoutId = setTimeout(() => {
      sections.forEach((section) => {
        if (section.ref.current) {
          observer.observe(section.ref.current);
        }
      });
      // Initial check
      updateActiveSection();
    }, 100);

    // Also listen to scroll events as a fallback
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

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

  const bookingCTAConfig = React.useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
      onClick: () => {
        if (typeof window !== "undefined") {
          window.open(
            "https://www.campspot.com/book/americas-outdoor-adventure-park",
            "_blank",
            "noopener,noreferrer"
          );
        }
      },
    }),
    [isMobile]
  );

  return (
    <>
      {/* Background wrapper with image extending behind announcement bar */}
      <div className="relative">
        {/* Background image that extends behind announcement bar and hero */}
        <div className="absolute top-0 left-0 right-0 h-[360px] md:h-[510px] z-0 overflow-hidden">
          <Image
            src="/images/activities-header-bg.png"
            alt=""
            fill
            className="object-cover object-center"
            priority
            unoptimized
          />
        </div>

        {/* Top Announcement Bar - Full width positioned before navbar */}
        <div className="relative z-10">
          <AnnouncementBar
            isMobile={isMobile}
            activeMenu={activeMenu}
            isSticky={false}
          />
        </div>

        <main className="flex-1 flex flex-col w-full max-w-full relative z-10">
          {/* HERO SECTION */}
          <section className="relative w-full h-[300px] md:h-[450px] flex items-center justify-center">
            {/* Hero background image */}
            <div className="absolute inset-0">
              <Image
                src="/images/activities-header-bg.png"
                alt=""
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
            {/* Navbar/Header over image */}

            <div className="absolute top-4 left-0 right-0 z-50">
              <MainNavBar
                isMobile={isMobile}
                bookingCTAConfig={bookingCTAConfig}
                onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
                isScrolledPastGearhead={false}
                activeMenu={activeMenu}
                onActiveMenuChange={setActiveMenu}
                isHomepage={false}
              />
            </div>

            {/* Booking Widget - positioned over hero */}
            {!isMobile && (
              <div className="absolute top-24 left-1/2 -translate-x-1/2 z-40 w-full max-w-3xl px-4">
                <div className="shadow-lg flex items-center justify-between mx-auto px-5 bg-white rounded-full border border-gray-200 py-2">
                  <BookingAvailabilityWidget isMobile={isMobile} />
                </div>
              </div>
            )}

            <div className="absolute inset-0 bg-black/30"></div>
            <Image
              src="/icons/spikes-border-bottom-white.svg"
              width={1900}
              height={800}
              alt="border"
              className="absolute bottom-0 left-0 w-full h-auto pointer-events-none select-none"
            />
            <div className="relative z-10 text-center">
              <h1 className="text-white text-3xl md:text-4xl font-semibold">
                <span className="relative inline-block py-1">
                  <span className="absolute left-0 top-0 bottom-0 right-0 bg-[url('/images/amenities/heading-bg.png')] bg-no-repeat bg-contain bg-left"></span>
                  <span className="relative z-10 text-white pl-0 pr-4">
                    The All - Inclusive Experience
                  </span>
                </span>
              </h1>
            </div>
          </section>
          <section className="py-8 w-full flex flex-col gap-3 items-center text-center px-4 bg-background">
            <h2 className="text-foreground text-2xl">
              <span className="text-[color:var(--brand-orange)]">
                All-Inclusive
              </span>{" "}
              Adventures, Activities & Amenities{" "}
            </h2>
            <p className=" max-w-4xl text-[color:var(--medium-gray)]">
              At America&apos;s Outdoor Adventure Park, adventure isn&apos;t
              one-size-fits-all-it&apos;s a menu of unforgettable experiences.
              from all-inclusive activities included with your stay to premium
              add-ons that take things up a notch, explore everything you can do
              at aoap and build the trip that fits your style.
            </p>
          </section>
        </main>

        <div className="h-[0.5px] my-4 bg-gray-300 max-w-7xl mx-auto"></div>
        {/* MAIN LAYOUT - Outside main to allow sticky to work */}
        <section className="max-w-7xl mx-auto grid md:grid-cols-[1fr_2fr] md:gap-5 lg:grid-cols-[240px_1fr] lg:gap-10 items-start pt-4 pb-24 px-4 relative z-10">
          <ActivitiesSidebar
            activeSection={activeSection}
            onNavigate={handleNavigate}
          />

          <ActivitiesSections refsMap={refMap} />
        </section>

        <ScenicFooterBlock />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};

export default Page;
