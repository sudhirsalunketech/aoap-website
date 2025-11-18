"use client";

import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import CTAButton from "@/components/ui/CTAButton";
import DiscoverWaysToStay from "@/components/ui/DiscoverWaysToStay";
import EventsSection from "@/components/ui/EventsSection";
import ExpertAdviceSection from "@/components/ui/ExpertAdviceSection";
import Footer from "@/components/ui/Footer";
import GearheadExperience from "@/components/ui/GearheadExperience";
import InstagramGallery from "@/components/ui/InstagramGallery";
import InteractiveMapTour from "@/components/ui/InteractiveMapTour";
import MainNavBar from "@/components/ui/MainNavBar";
import MobileBookingWidget from "@/components/ui/MobileBookingWidget";
import NewsletterSection from "@/components/ui/NewsletterSection";
import ReviewsSection from "@/components/ui/ReviewsSection";
import { useMobile } from "@/hooks/useMobile";
import { useRouter } from "@/i18n/navigation";
import { format } from "date-fns";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
/**
 * AOAP – Wireframe – Homepage – Compressed
 * Exact HTML + Tailwind-only implementation (no shadcn components).
 * Mobile-first with sensible breakpoints. Replace gray blocks with images.
 */

export default function AoapHomepageCompressed() {
  const isMobile = useMobile();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [isScrolledPastGearhead, setIsScrolledPastGearhead] = useState(false);
  const gearheadRef = useRef<HTMLDivElement>(null);

  const bookingCTAConfig = useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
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

  // Scroll detection for GearheadExperience section
  useEffect(() => {
    // Ensure we're in the browser
    if (typeof window === "undefined" || isMobile) return;

    const handleScroll = () => {
      if (!gearheadRef.current) {
        return;
      }

      const rect = gearheadRef.current.getBoundingClientRect();
      // Check if we've scrolled past the GearheadExperience section
      // Trigger when the bottom of the section has passed the top of the viewport
      // This means we've scrolled past the entire section
      const hasScrolledPast = rect.bottom <= 0;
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
    if (gearheadRef.current) {
      handleScroll();
    }

    // Check periodically until ref is available (max 5 seconds)
    let checkInterval: NodeJS.Timeout | null = null;
    let checkCount = 0;
    const maxChecks = 50; // 50 * 100ms = 5 seconds max

    checkInterval = setInterval(() => {
      checkCount++;
      if (gearheadRef.current) {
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
    <div className="flex min-h-dvh bg-transparent text-gray-900 font-syne w-full max-w-full">
      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Desktop Sidebar - hidden on mobile */}
      {!isMobile && (
        <div className="flex flex-col" style={{ backgroundColor: "#494745" }}>
          <Sidebar />
        </div>
      )}
      <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
        {/* Top Announcement Bar */}
        {!isMobile && (
          <div
            className="text-white"
            style={{ backgroundColor: "#494745", width: "100%" }}
          >
            <div
              className={`px-4 sm:px-6 lg:px-8 flex items-center ${isMobile ? "justify-start overflow-x-auto gap-2" : "justify-center gap-4"} h-9`}
              style={{ fontSize: 9 }}
            >
              {/* Megaphone Icon */}
              <Image
                src="/images/megaphone.gif"
                alt="Announcement"
                width={24}
                height={24}
                className="w-5 h-5 shrink-0"
                unoptimized
              />

              {/* All ATV Trails Open */}
              <span className="text-announcement">All ATV Trails Open</span>

              {/* Right arrow icon */}
              <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" />

              {/* Lazy River Open */}
              <span className="text-announcement">Lazy River Open</span>

              {/* Right arrow icon */}
              <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" />

              {/* Cabins 70% Booked */}
              <span className="text-announcement">Cabins 70% Booked</span>
            </div>
          </div>
        )}
        {/* Sticky Navbar with Booking Widget - shown when scrolled past GearheadExperience on desktop */}
        {!isMobile && isScrolledPastGearhead && (
          <div className="fixed top-0 left-[68px] right-0 z-50">
            <MainNavBar
              isMobile={isMobile}
              bookingCTAConfig={bookingCTAConfig}
              onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
              isScrolledPastGearhead={isScrolledPastGearhead}
              bookingWidget={
                <div
                  className={`shadow-lg flex items-center justify-between`}
                  style={{
                    width: 600,
                    height: 56,
                    flexShrink: 0,
                    borderRadius: 40,
                    background: "#FFFFFF",
                    fontSize: 9,
                    border: "1px solid #E0E0E0",
                  }}
                >
                  {/* Left block: nights + date range */}
                  <BookingCalendar
                    isMobile={isMobile}
                    onDateRangeChange={setDateRange}
                  />

                  {/* Divider */}
                  <div className="h-10 w-px bg-gray-300 ml-4" />

                  {/* Guests */}
                  <div className={`flex items-center gap-3 px-6 py-3 flex-1`}>
                    <svg
                      className={`w-4 h-4 text-gray-800 shrink-0`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-4 7c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4Z"
                      />
                    </svg>
                    <div className={`flex flex-col`}>
                      <span
                        className={`uppercase tracking-wide text-gray-700`}
                        style={{ fontSize: "10px" }}
                      >
                        No. of Guests
                      </span>
                      <span
                        className={`text-gray-500`}
                        style={{ fontSize: "12px" }}
                      >
                        Add Guests
                      </span>
                    </div>
                  </div>

                  {/* CTA */}
                  <CTAButton
                    text="Check Availakkbility"
                    bgColor="#2D2C2A"
                    textColor="#FFFFFF"
                    isMobile={isMobile}
                    icon={
                      <Image
                        src="/images/svg/book your section image /arrow_forward.svg"
                        alt="Arrow forward"
                        width={12}
                        height={12}
                        className="w-3 h-3 booking-arrow-animation"
                      />
                    }
                    iconBackgroundColor="transparent"
                    iconWrapperClassName={`border border-white/40 booking-icon-wrapper transition-all duration-300 ${isMobile ? "w-4 h-4" : "w-6 h-6"}`}
                    className={isMobile ? "mr-2" : "mr-2"}
                    style={{
                      fontSize: isMobile ? "9px" : "12px",
                      fontWeight: 400,
                      color: "#FFFFFF",
                      paddingLeft: isMobile ? "6px" : "14px",
                      paddingRight: isMobile ? "6px" : "14px",
                      paddingTop: isMobile ? "6px" : "8px",
                      paddingBottom: isMobile ? "6px" : "8px",
                    }}
                    onClick={() => {
                      if (dateRange?.from && dateRange?.to) {
                        const startDate = format(dateRange.from, "yyyy-MM-dd");
                        const endDate = format(dateRange.to, "yyyy-MM-dd");
                        router.push(
                          `/listings?checkIn=${startDate}&checkOut=${endDate}`
                        );
                      }
                    }}
                  />
                </div>
              }
            />
          </div>
        )}

        {/* Booking Widget - centered below navbar - hidden on desktop when scrolled past GearheadExperience */}
        <section
          className={`sticky ${isMobile ? "top-18" : "top-22"} z-30 ${!isMobile && isScrolledPastGearhead ? "hidden" : ""}`}
        >
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
            {/* Mobile-only Booking Widget */}
            {isMobile && (
              <div className="mt-1">
                <MobileBookingWidget onDateRangeChange={setDateRange} />
              </div>
            )}

            {!isMobile && (
              <div
                className={`mt-1 shadow flex items-center justify-between mx-auto ${isMobile ? "p-2 gap-1" : ""}`}
                style={{
                  width: isMobile ? "100%" : 600,
                  height: isMobile ? "auto" : 56,
                  flexShrink: 0,
                  borderRadius: 40,
                  background: "#FFF",
                  fontSize: 9,
                }}
              >
                {/* Left block: nights + date range */}
                <BookingCalendar
                  isMobile={isMobile}
                  onDateRangeChange={setDateRange}
                />

                {/* Divider - hidden on mobile */}
                {!isMobile && <div className="h-10 w-px bg-gray-300 ml-4" />}

                {/* Guests */}
                <div
                  className={`flex items-center ${isMobile ? "gap-1.5 px-1" : "gap-3 px-6 py-3"} ${isMobile ? "shrink-0" : "flex-1"}`}
                >
                  <svg
                    className={`${isMobile ? "w-3 h-3" : "w-4 h-4"} text-gray-800 shrink-0`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-4 7c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4Z"
                    />
                  </svg>
                  <div className={`flex ${isMobile ? "flex-col" : "flex-col"}`}>
                    <span
                      className={`uppercase tracking-wide text-gray-700 ${isMobile ? "text-[8px]" : ""}`}
                      style={isMobile ? {} : { fontSize: "10px" }}
                    >
                      No. of Guests
                    </span>
                    <span
                      className={`text-gray-500 ${isMobile ? "text-[9px]" : ""}`}
                      style={isMobile ? {} : { fontSize: "12px" }}
                    >
                      Add Guests
                    </span>
                  </div>
                </div>

                {/* CTA */}
                {!isMobile && (
                  <CTAButton
                    text="Check Availability"
                    bgColor="#2D2C2A"
                    textColor="#FFFFFF"
                    isMobile={isMobile}
                    icon={
                      <Image
                        src="/images/svg/book your section image /arrow_forward.svg"
                        alt="Arrow forward"
                        width={12}
                        height={12}
                        className="w-3 h-3 booking-arrow-animation"
                      />
                    }
                    iconBackgroundColor="transparent"
                    iconWrapperClassName={`border border-white/40 booking-icon-wrapper transition-all duration-300 ${isMobile ? "w-4 h-4" : "w-6 h-6"}`}
                    className={isMobile ? "shrink-0" : "mr-2 my-2"}
                    style={{
                      fontSize: isMobile ? "9px" : "12px",
                      fontWeight: 400,
                      color: "#FFFFFF",
                      paddingLeft: isMobile ? "8px" : "10px",
                      paddingRight: isMobile ? "8px" : "10px",
                      paddingTop: isMobile ? "6px" : "6px",
                      paddingBottom: isMobile ? "6px" : "6px",
                    }}
                    onClick={() => {
                      if (dateRange?.from && dateRange?.to) {
                        const startDate = format(dateRange.from, "yyyy-MM-dd");
                        const endDate = format(dateRange.to, "yyyy-MM-dd");
                        router.push(
                          `/listings?checkIn=${startDate}&checkOut=${endDate}`
                        );
                      }
                    }}
                  />
                )}
              </div>
            )}
          </div>
        </section>
        {/* Hero Banner — video with navbar inside */}
        <section
          className={`relative h-screen min-h-[700px] w-full overflow-hidden ${
            isMobile ? "-mt-19" : "-mt-17"
          }`}
        >
          {/* Video background - Desktop */}
          <video
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 hidden md:block"
            src="https://aoap-dev.s3.us-east-2.amazonaws.com/public/www/995e6976-2490-451c-99c3-69c1284c26b4.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          {/* Video background - Mobile */}
          <video
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 block md:hidden"
            src="https://aoap-dev.s3.us-east-2.amazonaws.com/public/www/40eb61c8-334a-4d5e-9c7c-f51a713f81b5.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />

          {/* Navbar/Header over video */}
          <MainNavBar
            isMobile={isMobile}
            bookingCTAConfig={bookingCTAConfig}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            isScrolledPastGearhead={false}
          />

          {/* Copy, positioned over the video */}
          <div
            className={`absolute ${
              isMobile
                ? "left-1/2 top-1/2 w-[90%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 text-center"
                : "left-6 top-6 sm:left-10 sm:top-50 max-w-[520px]"
            } text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-sm"} opacity-90 font-syne`}
            >
              Adventure Awaits. All-Inclusive. All Fun.
            </p>
            <h1
              className={`mt-3 ${
                isMobile ? "text-3xl leading-tight" : "text-2xl sm:text-4xl"
              } font-semibold font-syne`}
            >
              Stay 2 Nights, Get <br />
              <span className="inline-block">the 3rd Night FREE</span>
            </h1>
            <p
              className={`mt-3 ${
                isMobile ? "text-sm" : "text-sm sm:text-base"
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
                  ? "/images/svg/book your section image /arrow_forward.svg"
                  : null
              }
              leftIconBackgroundColor="#F5A039"
              isMobile={isMobile}
              className={isMobile ? "mt-4 px-5! py-1!" : undefined}
              style={
                isMobile
                  ? { fontSize: "14px", height: "auto", minHeight: "auto" }
                  : undefined
              }
            />
          </div>

          {/* Jagged border at bottom of video section - overlaps without adding space */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20"
            style={{
              pointerEvents: "none",
              height: "56px",
              backgroundImage:
                'url("/images/svg/all-inclusive-section-border-top.svg")',
              backgroundRepeat: "repeat-x",
              backgroundPosition: "top center",
              backgroundSize: "1920px 56px",
            }}
          />
        </section>

        {/* Gearhead Experience Section */}
        <div
          ref={gearheadRef}
          className="relative z-50 w-full overflow-visible"
        >
          <GearheadExperience />
          {/* Jagged border overlay at bottom - overlaps without adding space */}
          <div
            className="absolute bottom-0 left-0 right-0 z-40"
            style={{
              pointerEvents: "none",
              height: "56px",
              backgroundImage:
                'url("/images/svg/all-inclusive-section-border-bottom.svg")',
              backgroundRepeat: "repeat-x",
              backgroundPosition: "bottom center",
              backgroundSize: "1920px 56px",
              transform: "translateY(52px)",
            }}
          />
        </div>

        {/* Discover Ways to Stay Section - Desktop Only */}
        {<DiscoverWaysToStay />}

        {/* Reviews Section - Desktop Only */}
        {<ReviewsSection />}

        {/* Interactive Map Tour Section */}
        <InteractiveMapTour />

        {/* Events Section */}
        <EventsSection />

        {/* Instagram Gallery Section */}
        <InstagramGallery />

        {/* Expert Advice Section */}
        <ExpertAdviceSection />

        {/* What's happening list */}
        {/* Top amenities */}

        {/* Newsletter Section */}
        <NewsletterSection />
        {/* Footer */}
        <Footer />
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
