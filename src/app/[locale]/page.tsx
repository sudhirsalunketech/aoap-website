"use client";

import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import CTAButton from "@/components/ui/CTAButton";
import DiscoverWaysToStay from "@/components/ui/DiscoverWaysToStay";
import EventsSection from "@/components/ui/EventsSection";
import ExpertAdviceSection from "@/components/ui/ExpertAdviceSection";
import Footer from "@/components/ui/Footer";
import GearheadExperience from "@/components/ui/GearheadExperience";
import InstagramGallery from "@/components/ui/InstagramGallery";
import InteractiveMapTour from "@/components/ui/InteractiveMapTour";
import MainNavBar from "@/components/ui/MainNavBar";
import NewsletterSection from "@/components/ui/NewsletterSection";
import ReviewsSection from "@/components/ui/ReviewsSection";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import React, { useMemo, useState } from "react";

/**
 * AOAP – Wireframe – Homepage – Compressed
 * Exact HTML + Tailwind-only implementation (no shadcn components).
 * Mobile-first with sensible breakpoints. Replace gray blocks with images.
 */

export default function AoapHomepageCompressed() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const bookingCTAConfig = useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
    }),
    [isMobile],
  );

  // Prevent body scroll when sidebar is open
  React.useEffect(() => {
    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen, isMobile]);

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
                src="/megaphone.gif"
                alt="Announcement"
                width={24}
                height={24}
                className="w-5 h-5 flex-shrink-0"
                unoptimized
              />

              {/* All ATV Trails Open */}
              <span>All ATV Trails Open</span>

              {/* Right arrow icon */}
              <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <path
                  d="M8 12l4-3 4 3"
                  fill="white"
                  transform="rotate(90 12 12)"
                />
              </svg>

              {/* Lazy River Open */}
              <span>Lazy River Open</span>

              {/* Right arrow icon */}
              <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <path
                  d="M8 12l4-3 4 3"
                  fill="white"
                  transform="rotate(90 12 12)"
                />
              </svg>

              {/* Cabins 70% Booked */}
              <span>Cabins 70% Booked</span>
            </div>
          </div>
        )}
        {/* Booking Widget - centered below navbar */}
        <section className={`sticky ${isMobile ? "top-16" : "top-22"} z-30`}>
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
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
              <div
                className={`flex items-center ${isMobile ? "gap-1.5 px-1" : "gap-3 pl-6 py-3"} ${isMobile ? "flex-shrink-0" : "flex-1"}`}
              >
                <svg
                  className={`${isMobile ? "w-3 h-3" : "w-4 h-4"} text-gray-800 flex-shrink-0`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3M4 11h16M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"
                  />
                </svg>
                <div className={`flex ${isMobile ? "flex-col" : "flex-col"}`}>
                  <span
                    className={`uppercase tracking-wide text-gray-700 ${isMobile ? "text-[8px]" : "text-sm"}`}
                    style={isMobile ? {} : { fontSize: "10px" }}
                  >
                    1 Night
                  </span>
                  <span
                    className={`text-gray-900 ${isMobile ? "text-[9px]" : ""}`}
                    style={isMobile ? {} : { fontSize: "12px" }}
                  >
                    Mon, Sep 15 – Tue, Sep 16
                  </span>
                </div>
              </div>

              {/* Divider - hidden on mobile */}
              {!isMobile && <div className="h-10 w-px bg-gray-300" />}

              {/* Guests */}
              <div
                className={`flex items-center ${isMobile ? "gap-1.5 px-1" : "gap-3 px-6 py-3"} ${isMobile ? "flex-shrink-0" : "flex-1"}`}
              >
                <svg
                  className={`${isMobile ? "w-3 h-3" : "w-4 h-4"} text-gray-800 flex-shrink-0`}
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
              <button
                className={`${isMobile ? "px-2 py-1 flex-shrink-0" : "mr-2 my-2"} rounded-full text-white ${isMobile ? "pl-2 pr-1" : "pl-5 pr-2"} py-1.5 flex items-center ${isMobile ? "gap-1" : "gap-3"}`}
                style={{ backgroundColor: "#2D2C2A" }}
              >
                <span
                  className={isMobile ? "text-[9px]" : ""}
                  style={isMobile ? {} : { fontSize: "12px", fontWeight: 400 }}
                >
                  Check Availability
                </span>
                <span
                  className={`inline-flex items-center justify-center ${isMobile ? "w-4 h-4" : "w-6 h-6"} rounded-full border border-white/40`}
                >
                  <svg
                    className={`${isMobile ? "w-2 h-2" : "w-3 h-3"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Hero Banner — video with navbar inside */}
        <section
          className={`relative h-screen min-h-[700px] w-full overflow-hidden ${
            isMobile ? "-mt-12" : "-mt-16"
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
              iconSrc="/car.svg"
           
              leftIconSrc="/book your section image /arrow_forward.svg"
              leftIconBackgroundColor="#F5A039"
              isMobile={isMobile}
              className={isMobile ? "mt-4 px-5! py-1!" : undefined}
              style={isMobile ? { fontSize: "14px", height: "auto", minHeight: "auto" } : undefined}
            />
          </div>
          
          {/* Jagged border at bottom of video section - overlaps without adding space */}
          <div 
            className="absolute bottom-0 left-0 right-0 z-20"
            style={{ 
              pointerEvents: 'none',
              height: '56px',
              backgroundImage: 'url("/Images/all-inclusive-section-border-top.svg")',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'top center',
              backgroundSize: '1920px 56px',
            }}
          />
        </section>
        
        {/* Gearhead Experience Section */}
        <div
          className="relative z-50 w-full overflow-visible"
        >
          <GearheadExperience />
          {/* Jagged border overlay at bottom - overlaps without adding space */}
          <div 
            className="absolute bottom-0 left-0 right-0 z-40"
            style={{ 
              pointerEvents: 'none',
              height: '56px',
              backgroundImage: 'url("/Images/all-inclusive-section-border-bottom.svg")',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'bottom center',
              backgroundSize: '1920px 56px',
              transform: 'translateY(52px)',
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
    </div>
  );
}
