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
import DineLikePro from "./DineLikePro";
import ChooseYourAdventure from "../common/ChooseYourAdventure";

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
          className={`${isMobile ? "" : "pl-90"} relative ${isMobile ? "" : "h-screen min-h-[700px]"} w-full overflow-hidden ${
            isMobile ? "-mt-19" : "-mt-[180px]"
          }`}
          style={isMobile ? { height: "calc(100vh + 6rem)" } : undefined}
        >
          <div className="gradientOverlay"></div>
          {/* Video background - Desktop & Tablet */}
          {!isMobile && (
            <video
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v1.mp4`}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          )}
          {/* Video background - Mobile */}
          {isMobile && (
            <video
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
              style={{ height: "100%", minHeight: "100%" }}
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v1.mp4`}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          )}

          {/* Copy, positioned over the video */}
          <div
            className={`absolute ${
              isMobile
                ? "left-1/2 top-1/2 w-full mt-10 px-2 md:px-0 md:w-[90%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 text-center"
                : "left-6 top-6 sm:left-10 sm:top-60 md:pl-25 max-w-[580px]"
            } text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-md"} opacity-90 resort-pool`}
            >
              YOUR ALL-INCLUSIVE STAY JUST GOT BIGGER
            </p>
            <h1
              className={`${
                isMobile
                  ? "text-3xl leading-snug"
                  : "text-2xl md:text-4xl leading-tight"
              } font-bold`}
            >
              {/* Book 4 Nights. */}
              Stay Longer, On Us
              {/* Mobile Version */}
              <span className="block md:hidden">
                {" "}
                {/* Get a $1,000{" "} */}
                {/* Get Up to 2 Nights Free{" "} */}
                <span className="relative inline-block px-2 py-1">
                  <Image
                    src="/icons/home-heading-bg.svg"
                    alt="heading-bg"
                    fill
                    className="object-contain"
                  />
                  {/* <span className="relative z-10 block">Fishing Trip Free</span> */}
                  <span className="relative z-10 block">
                    Get Up to 2 Nights Free
                  </span>
                </span>
              </span>
              {/* Desktop Version */}
              <span className="hidden md:inline-block relative px-4 py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="heading-bg"
                  fill
                  className="object-contain"
                />
                <span className="relative z-10 whitespace-nowrap">
                  {/* Get a $1,000 Fishing Trip Free */}
                  Get Up to 2 Nights Free
                </span>
              </span>
            </h1>

            <p
              className={`mt-2 mb-2 ${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
            >
              {
                // "Secure your luxury cabin and we’ll throw in a private, 4-hour high-tech Spoonbill hunt on Grand Lake. We are limiting this to the next 30 bookings only!"
                "Luxury is better when it's extended. Book 4 nights and pay for 3, or go all-in with 7 nights for the price of 5. Your discount is automatically applied at checkout but only for the next 30 bookings."
              }
            </p>
            {/* <p
              className={`mt-2 mb-2 ${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
            >
              {"The discount is automatically applied at checkout"}
            </p> */}
            {/* SEE WHAT’S INCLUDED */}
            <CTAButtonV2
              text="Book Now"
              variant="white"
              className="!min-h-[30px] !py-1 !text-sm"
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

            <div className={isMobile ? "flex flex-col items-center" : ""}>
              <Image
                src="/images/limited-offer.gif"
                alt="Limited Offer"
                width={150}
                height={100}
                className={`object-contain w-[100px] h-auto ${isMobile ? "" : "ml-[-10px]"}`}
                unoptimized
              />
              <p
                className={`${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
              >
                {
                  // "Next 30 bookings only: Click the button above to see what is all included in the stay before the slots fill up."
                  "Extended through February 20th only. This is the final cutoff—don't miss your second chance to save."
                }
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
        <ChooseYourAdventure />
        {/* Discover Ways to Stay Section */}
        <DiscoverWaysToStay />

        {/* Reviews Section */}
        <ReviewsSection />

        {/* Interactive Map Tour Section */}
        <Panorama2D />
        <DineLikePro />

        {/* Food Section */}
        {/* <FoodSection /> */}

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
