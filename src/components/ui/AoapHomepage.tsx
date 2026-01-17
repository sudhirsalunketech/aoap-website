"use client";

import BookingAvailabilityWidget from "@/components/common/BookingAvailabilityWidget";
import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import AnnouncementBar from "@/components/ui/AnnouncementBar";
import { DateRange } from "@/components/ui/BookingCalendar";
import CTAButton from "@/components/ui/CTAButton";
import DiscoverWaysToStay from "@/components/ui/DiscoverWaysToStay";
import ExpertAdviceSection from "@/components/ui/ExpertAdviceSection";
import FoodSection from "@/components/ui/FoodSection";
import GearheadExperience from "@/components/ui/GearheadExperience";
import InstagramGallery from "@/components/ui/InstagramGallery";
import MainNavBar from "@/components/ui/MainNavBar";
import MobileBookingWidget from "@/components/ui/MobileBookingWidget";
import ReviewsSection from "@/components/ui/ReviewsSection";
import StickyNavBar from "@/components/ui/StickyNavBar";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";
import ScenicFooterBlock from "../common/ScenicFooterBlock";
import Panorama2D from "../map/Panorama2D";
import homepageStyles from "./styles/AoapHomepage.module.scss";
/**
 * AOAP – Wireframe – Homepage – Compressed
 * Exact HTML + Tailwind-only implementation (no shadcn components).
 * Mobile-first with sensible breakpoints. Replace gray blocks with images.
 */

export default function AoapHomepageCompressed() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [isScrolledPastGearhead, setIsScrolledPastGearhead] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const bookingCTAConfig = useMemo(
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
      smokeAnimation: smokeAnimation,
      showSmokeOnHover: true,
    }),
    [isMobile]
  );

  // Prevent body scroll when sidebar is open
  React.useEffect(() => {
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

  // Scroll detection for Hero section - trigger sticky header when hero is about to go away
  useEffect(() => {
    // Ensure we're in the browser
    if (typeof window === "undefined" || isMobile) return;

    const handleScroll = () => {
      if (!heroSectionRef.current) {
        return;
      }

      const rect = heroSectionRef.current.getBoundingClientRect();
      // Check if the hero section is about to disappear
      // Trigger when the bottom of the hero section is near the top of the viewport
      // Using a small offset (100px) so sticky header appears just before hero fully disappears
      const hasScrolledPast = rect.bottom <= 100;
      setIsScrolledPastGearhead(hasScrolledPast);
    };

    // Also check on resize in case layout changes
    const handleResize = () => {
      handleScroll();
    };

    // Use throttling for better performance
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Set up listeners immediately
    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    // Check immediately if ref is available
    if (heroSectionRef.current) {
      handleScroll();
    }

    // Check periodically until ref is available (max 5 seconds)
    let checkInterval: NodeJS.Timeout | null = null;
    let checkCount = 0;
    const maxChecks = 50; // 50 * 100ms = 5 seconds max

    checkInterval = setInterval(() => {
      checkCount++;
      if (heroSectionRef.current) {
        handleScroll();
        if (checkInterval) {
          clearInterval(checkInterval);
          checkInterval = null;
        }
      } else if (checkCount >= maxChecks) {
        // Stop checking after max attempts
        if (checkInterval) {
          clearInterval(checkInterval);
          checkInterval = null;
        }
      }
    }, 100);

    // Also check after a delay to catch any edge cases
    const timeoutId = setTimeout(() => {
      handleScroll();
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (checkInterval) {
        clearInterval(checkInterval);
      }
      window.removeEventListener("scroll", throttledHandleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);

  return (
    <div className="flex min-h-dvh bg-transparent text-gray-900 font-syne w-full max-w-full relative">
      {/* Top Announcement Bar - Full width, behind sidebar */}
      <AnnouncementBar isMobile={isMobile} activeMenu={activeMenu} />

      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Desktop Sidebar - hidden on mobile */}
      {!isMobile && (
        <div
          className={`flex flex-col ${homepageStyles.desktopSidebar} relative z-50`}
        >
          <Sidebar />
        </div>
      )}
      <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
        {/* Sticky Navbar with Booking Widget - shown when scrolled past GearheadExperience on desktop */}
        <StickyNavBar
          isMobile={isMobile}
          isScrolledPastGearhead={isScrolledPastGearhead}
          bookingCTAConfig={bookingCTAConfig}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          activeMenu={activeMenu}
          onActiveMenuChange={setActiveMenu}
        />

        {/* Booking Widget - centered below navbar - hidden on desktop when scrolled past GearheadExperience */}
        <section
          className={`sticky ${isMobile ? "top-18" : "top-25"} z-30 ${!isMobile && isScrolledPastGearhead ? "hidden" : ""}`}
        >
          <div className="mx-auto">
            {/* Mobile-only Booking Widget */}
            {isMobile && (
              <div className="mt-1">
                <MobileBookingWidget onDateRangeChange={setDateRange} />
              </div>
            )}

            {!isMobile && (
              <div
                className={`mt-1 shadow flex items-center justify-between mx-auto px-5 ${homepageStyles.bookingWidgetContainer} ${homepageStyles.bookingWidgetContainerDesktop}`}
              >
                <BookingAvailabilityWidget isMobile={isMobile} />
              </div>
            )}
          </div>
        </section>
        {/* Hero Banner — video with navbar inside */}
        <section
          ref={heroSectionRef}
          className={`relative h-screen min-h-[700px] w-full overflow-hidden ${
            isMobile ? "-mt-19" : "-mt-17"
          }`}
        >
          {/* Video background - Desktop & Tablet */}
          {!isMobile && (
            <video
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/995e6976-2490-451c-99c3-69c1284c26b4.mp4`}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          )}
          {/* Video background - Mobile */}
          {isMobile && (
            <video
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/40eb61c8-334a-4d5e-9c7c-f51a713f81b5.mp4`}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          )}

          {/* Navbar/Header over video */}
          <MainNavBar
            isMobile={isMobile}
            bookingCTAConfig={bookingCTAConfig}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            isScrolledPastGearhead={false}
            activeMenu={activeMenu}
            onActiveMenuChange={setActiveMenu}
            isHomepage={true}
          />

          {/* Copy, positioned over the video */}
          <div
            className={`absolute ${
              isMobile
                ? "left-1/2 top-1/2 w-[90%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 text-center"
                : "left-6 top-6  sm:left-10 sm:top-60 max-w-[520px]"
            } text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-lg"} opacity-90 resort-pool pb-2`}
            >
              Adventure Awaits. All-Inclusive. All Fun.
            </p>
            <h1
              className={` ${
                isMobile ? "text-3xl leading-snug" : "text-2xl sm:text-4xl"
              } font-bold`}
            >
              Stay 2 Nights, <br />
              Get the{" "}
              <span className="relative inline-block px-1">
                <img
                  src="/icons/home-heading-bg.svg"
                  alt="heading-bg"
                  className="absolute inset-0 w-full h-full object-contain z-[-1]"
                />
                3
                <span className="text-[0.5em] align-super leading-none">
                  rd
                </span>{" "}
                Night FREE
              </span>
            </h1>
            <p
              className={`mt-3 mb-3${
                isMobile ? "text-sm" : "text-sm sm:text-sm"
              } opacity-90 font-syne`}
            >
              {"Limited-time offer, don't miss your chance to book."}
            </p>
            <CTAButton
              text={isMobile ? "Book Now" : "Book Now"}
              bgColor="#ffffff"
              textColor="#1F1F1F"
              iconSrc="/images/svg/car.svg"
              iconBackgroundColor="#F5A039"
              leftIconSrc={
                isMobile
                  ? "/images/svg/book-your-section-image/arrow_forward.svg"
                  : null
              }
              leftIconBackgroundColor="#F5A039"
              isMobile={isMobile}
              smokeAnimation={smokeAnimation}
              showSmokeOnHover={true}
              hoverColor={homepageStyles.brandBlack}
              className={`${isMobile ? "mt-4 px-5! py-1!" : "mt-3"} ${
                isMobile ? homepageStyles.heroCtaButtonMobile : ""
              }`}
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

          {/* Jagged border at bottom of video section - overlaps without adding space */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 ${homepageStyles.jaggedBorderTop}`}
          />
        </section>

        {/* Gearhead Experience Section */}
        <div className="relative z-50 w-full overflow-visible">
          <GearheadExperience />
          {/* Jagged border overlay at bottom - overlaps without adding space */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-40 ${homepageStyles.jaggedBorderBottom}`}
          />
        </div>

        {/* Discover Ways to Stay Section - Desktop Only */}
        {<DiscoverWaysToStay />}

        {/* Reviews Section - Desktop Only */}
        {<ReviewsSection />}

        {/* Interactive Map Tour Section */}
        {/* <InteractiveMapTour /> */}
        <Panorama2D />

        {/* Food Section */}
        <FoodSection />

        {/* Events Section */}
        {/* <EventsSection /> */}

        {/* Instagram Gallery Section */}
        <InstagramGallery />

        {/* Expert Advice Section */}
        <ExpertAdviceSection />

        {/* What's happening list */}
        {/* Top amenities */}

        {/* Newsletter Section */}
        {/* <NewsletterSection /> */}
        {/* Footer */}
        <ScenicFooterBlock />

        {/* <Footer /> */}
      </main>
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

        .group:hover .booking-icon-wrapper {
          background-color: #494745 !important;
          border-color: #494745 !important;
        }

        .group:hover .booking-arrow-animation {
          animation: arrow-slide 0.6s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
