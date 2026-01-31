"use client";

import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import DiscoverWaysToStay from "@/components/ui/DiscoverWaysToStay";
import ExpertAdviceSection from "@/components/ui/ExpertAdviceSection";
import FoodSection from "@/components/ui/FoodSection";
import GearheadExperience from "@/components/ui/GearheadExperience";
import ReviewsSection from "@/components/ui/ReviewsSection";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import React, { useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";
import ScenicFooterBlock from "../common/ScenicFooterBlock";
import Panorama2D from "../map/Panorama2D";
import homepageStyles from "./styles/AoapHomepage.module.scss";
import { useRouter } from "@/i18n/navigation";
import HowItWork from "./HowItWork";

// Import the new MainNavbarV2
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import CTAButtonV2 from "../common/CTAButtonV2";

/**
 * AoapHomepageV2 - Homepage using the new MainNavbarV2 component
 *
 * This is a test page to validate that MainNavbarV2 works correctly
 * with the homepage layout.
 */
export default function AoapHomepageV2() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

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
        <MainNavbarV2
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          stickyShowsNavLinks={false}
        />

        {/* Hero Banner — video with content */}
        <section
          className={`${isMobile ? "" : "pl-90"} relative ${isMobile ? "h-screen" : "h-screen min-h-[700px]"} w-full overflow-hidden ${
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
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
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
            className={`absolute ${
              isMobile
                ? " left-1/2 top-1/2 w-full px-2 md:px-0 md:w-[90%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 text-center"
                : "left-6 top-6 sm:left-10 sm:top-60 md:pl-25 max-w-[580px]"
            } text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-md"} opacity-90 resort-pool`}
            >
              Let&apos;s Make This Year Memorable
            </p>
            <h1
              className={`${isMobile ? "text-3xl leading-snug" : "text-2xl md:text-4xl leading-tight"} font-bold`}
            >
              Stay 4 to 7 nights and <br className="hidden md:block" />
              <br className="block md:hidden" />{" "}
              <span className="relative inline-block px-1">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="heading-bg"
                  fill
                  className="object-contain z-[-1]"
                />
                <span className="text-[0.5em] align-super leading-none"></span>{" "}
                get up to $3,000 worth
              </span>
              <br />
              of Exclusive Upgrades
            </h1>
            <p
              className={`mt-2 mb-2 ${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
            >
              {
                "On top of our standard all-inclusive package, we’re gifting you $3,000 in premium upgrades. From our shooting experience and world-class fishing to in-cabin massages, access to our Kids Club, and more. Secure your Elite Adventure Package by booking before April 1st."
              }
            </p>
            <CTAButtonV2
              text="Show Me What's Included"
              variant="white"
              iconSrc="/images/svg/car.svg"
              hoverAnimation={smokeAnimation}
              showAnimation={true}
              className="mt-2 !text-xs !min-h-[10px] !pl-4"
              onClick={() => {
                router.push("/all-inclusive-experience");
              }}
            />
            <div>
              <Image
                src="/images/limited-offer.gif"
                alt="Limited Offer"
                width={150}
                height={100}
                className="object-contain w-[100px] ml-[-10px] h-auto"
                unoptimized
              />
              <p
                className={`${isMobile ? "text-sm" : "text-sm sm:text-xs"} opacity-90 font-syne`}
              >
                {"Only 25 Elite Adventure Packages available this month."}
              </p>
            </div>
          </div>

          {/* Jagged border at bottom of video section */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 ${homepageStyles.jaggedBorderTop}`}
          />
        </section>

        {/* Gearhead Experience Section */}
        <div className="relative z-48 w-full overflow-visible">
          <GearheadExperience />
          <div
            className={`absolute bottom-0 left-0 right-0 z-40 ${homepageStyles.jaggedBorderBottom}`}
          />
        </div>
        <HowItWork />

        {/* Discover Ways to Stay Section */}
        <DiscoverWaysToStay />

        {/* Reviews Section */}
        <ReviewsSection />

        {/* Interactive Map Tour Section */}
        <Panorama2D />

        {/* Food Section */}
        <FoodSection />

        {/* Instagram Gallery Section */}
        {/* <InstagramGallery /> */}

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
