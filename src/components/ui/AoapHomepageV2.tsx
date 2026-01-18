"use client";

import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import CTAButton from "@/components/ui/CTAButton";
import DiscoverWaysToStay from "@/components/ui/DiscoverWaysToStay";
import ExpertAdviceSection from "@/components/ui/ExpertAdviceSection";
import FoodSection from "@/components/ui/FoodSection";
import GearheadExperience from "@/components/ui/GearheadExperience";
import InstagramGallery from "@/components/ui/InstagramGallery";
import ReviewsSection from "@/components/ui/ReviewsSection";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import React, { useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";
import ScenicFooterBlock from "../common/ScenicFooterBlock";
import Panorama2D from "../map/Panorama2D";
import homepageStyles from "./styles/AoapHomepage.module.scss";

// Import the new MainNavbarV2
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";

/**
 * AoapHomepageV2 - Homepage using the new MainNavbarV2 component
 *
 * This is a test page to validate that MainNavbarV2 works correctly
 * with the homepage layout.
 */
export default function AoapHomepageV2() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  return (
    <div className="min-h-dvh bg-transparent text-gray-900 font-syne w-full max-w-full relative">
      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Desktop Sidebar - hidden on mobile */}
      {!isMobile && (
        <div
          className={`h-[100%] ${homepageStyles.desktopSidebar} fixed z-[61]`}
        >
          <Sidebar />
        </div>
      )}

      <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
        {/* ========================================
            NEW: MainNavbarV2 - Self-contained navbar
            Handles everything: Announcement, Booking Widget, Sticky
            ======================================== */}
        <MainNavbarV2 />

        {/* Hero Banner — video with content */}
        <section
          className={`pl-90 relative h-screen min-h-[700px] w-full overflow-hidden ${
            isMobile ? "-mt-19" : "-mt-[180px]"
          }`}
        >
          <div className="gradientOverlay"></div>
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

          {/* Copy, positioned over the video */}
          <div
            className={`absolute pl-90 ${
              isMobile
                ? "left-1/2 top-1/2 w-[90%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 text-center"
                : "left-6 top-6 sm:left-10 sm:top-60 max-w-[520px]"
            } text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-lg"} opacity-90 resort-pool pb-2`}
            >
              Adventure Awaits. All-Inclusive. All Fun.
            </p>
            <h1
              className={`${isMobile ? "text-3xl leading-snug" : "text-2xl sm:text-4xl"} font-bold`}
            >
              Stay 2 Nights, <br />
              Get the{" "}
              <span className="relative inline-block px-1">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="heading-bg"
                  fill
                  className="object-contain z-[-1]"
                />
                3
                <span className="text-[0.5em] align-super leading-none">
                  rd
                </span>{" "}
                Night FREE
              </span>
            </h1>
            <p
              className={`mt-3 mb-3 ${isMobile ? "text-sm" : "text-sm sm:text-sm"} opacity-90 font-syne`}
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

          {/* Jagged border at bottom of video section */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 ${homepageStyles.jaggedBorderTop}`}
          />
        </section>

        {/* Gearhead Experience Section */}
        <div className="relative z-50 w-full overflow-visible">
          <GearheadExperience />
          <div
            className={`absolute bottom-0 left-0 right-0 z-40 ${homepageStyles.jaggedBorderBottom}`}
          />
        </div>

        {/* Discover Ways to Stay Section */}
        <DiscoverWaysToStay />

        {/* Reviews Section */}
        <ReviewsSection />

        {/* Interactive Map Tour Section */}
        <Panorama2D />

        {/* Food Section */}
        <FoodSection />

        {/* Instagram Gallery Section */}
        <InstagramGallery />

        {/* Expert Advice Section */}
        <ExpertAdviceSection />

        {/* Footer */}
        <ScenicFooterBlock />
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
