"use client";

import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import CTAButtonV2 from "../common/CTAButtonV2";
import dynamic from "next/dynamic";
import { useMobileLayoutState } from "@/hooks/useMobile";
import Logo from "@/components/ui/Logo";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import homepageStyles from "./styles/AoapHomepage.module.scss";

// Below-fold sections: lazy loaded so they don't block the initial paint.
// Each gets a lightweight skeleton placeholder while the JS chunk loads.
const GearheadExperience = dynamic(
  () => import("@/components/ui/GearheadExperience"),
  {
    loading: () => (
      <div className="w-full h-[400px] bg-gray-100 animate-pulse" />
    ),
  }
);
const ChooseYourAdventure = dynamic(
  () => import("../common/ChooseYourAdventure"),
  {
    loading: () => (
      <div className="w-full h-[300px] bg-gray-100 animate-pulse" />
    ),
  }
);
const HowItWork = dynamic(() => import("./HowItWork"), {
  loading: () => <div className="w-full h-[280px] bg-gray-100 animate-pulse" />,
});
const DiscoverWaysToStay = dynamic(
  () => import("@/components/ui/DiscoverWaysToStay"),
  {
    loading: () => (
      <div className="w-full h-[400px] bg-gray-100 animate-pulse" />
    ),
  }
);
const ReviewsSection = dynamic(() => import("@/components/ui/ReviewsSection"), {
  loading: () => <div className="w-full h-[300px] bg-gray-100 animate-pulse" />,
});
const Panorama2D = dynamic(() => import("../map/Panorama2D"), {
  loading: () => <div className="w-full h-[400px] bg-gray-100 animate-pulse" />,
});
const DineLikePro = dynamic(() => import("./DineLikePro"), {
  loading: () => <div className="w-full h-[300px] bg-gray-100 animate-pulse" />,
});
const ExpertAdviceSection = dynamic(
  () => import("@/components/ui/ExpertAdviceSection"),
  {
    loading: () => (
      <div className="w-full h-[300px] bg-gray-100 animate-pulse" />
    ),
  }
);
const ScenicFooterBlock = dynamic(() => import("../common/ScenicFooterBlock"), {
  loading: () => <div className="w-full h-[200px] bg-gray-100 animate-pulse" />,
});

const CAMPSPOT_URL =
  process.env.NEXT_PUBLIC_CAMPSPOT_URL ??
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

function MountWhenInView({
  children,
  minHeightClass = "min-h-[400px]",
}: {
  children: React.ReactNode;
  minHeightClass?: string;
}) {
  const [shouldMount, setShouldMount] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || shouldMount) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div ref={containerRef} className={minHeightClass}>
      {shouldMount ? (
        children
      ) : (
        <div className="w-full h-full bg-gray-100 animate-pulse" />
      )}
    </div>
  );
}

/**
 * AoapHomepageV2 - Homepage using the new MainNavbarV2 component
 *
 * This is a test page to validate that MainNavbarV2 works correctly
 * with the homepage layout.
 */
export default function AoapHomepageV2() {
  const { isMobile, isLayoutReady } = useMobileLayoutState();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Avoid background scroll on real mobile while the layout gate is up
  React.useEffect(() => {
    if (isLayoutReady) return;
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    if (!mq.matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isLayoutReady]);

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
      {!isLayoutReady && (
        <div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-white md:hidden"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <Logo
            variant="black"
            wrapInLink={false}
            width={200}
            height={54}
            priority
          />
          <p className="font-syne text-sm text-neutral-600">Loading...</p>
        </div>
      )}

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
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/hero-poster.webp"
              fetchPriority="high"
              aria-hidden="true"
            >
              <source
                src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v1.webm`}
                type="video/webm"
              />
              <source
                src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v1.mp4`}
                type="video/mp4"
              />
            </video>
          )}
          {/* Video background - Mobile: defer load until after paint */}
          {isMobile && (
            <video
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
              style={{ height: "100%", minHeight: "100%" }}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              poster="/images/hero-poster-mobile.webp"
              fetchPriority="high"
              aria-hidden="true"
            >
              <source
                src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v1.webm`}
                type="video/webm"
              />
              <source
                src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v1.mp4`}
                type="video/mp4"
              />
            </video>
          )}

          {/* Copy, positioned over the video */}
          <div
            className={`absolute ${
              isMobile
                ? "left-1/2 top-1/2 w-full mt-10 px-2 md:px-0 md:w-[90%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 text-center"
                : "left-6 top-6 sm:left-10 sm:top-60 md:pl-25 max-w-fit"
            } text-white z-10`}
          >
            {/* <p
              className={`${isMobile ? "text-md" : "text-md"} opacity-90 resort-pool`}
            >
              THE ULTIMATE ALL-INCLUSIVE UPGRADE
            </p> */}
            <h1
              className={`${
                isMobile
                  ? "!text-2xl leading-snug !px-2"
                  : "text-2xl md:text-5xl 2xl:text-6xl"
              } font-bold m-0`}
            >
              {/* Mobile Version */}
              <span className="flex md:hidden flex-col items-center">
                <span className="block">Book Your Expedition.</span>
                <span className="relative inline-flex items-center justify-center px-3 min-h-[3rem] w-full max-w-[340px]">
                  <Image
                    src="/icons/home-heading-bg.svg"
                    alt="heading-bg"
                    fill
                    sizes="(max-width: 768px) 90vw, 400px"
                    className="object-contain"
                  />
                  <span className="relative z-10 px-4 text-center whitespace-nowrap">
                    All-Inclusive Adventure.
                  </span>
                </span>
                <span className="block">Dates Filling Fast.</span>
              </span>
              {/* Desktop Version */}
              <span className="hidden md:block">
                <span className="block">Book Your Expedition.</span>
                <span className="relative inline-block px-5 py-3 min-h-[3.5rem] min-w-[280px]">
                  <Image
                    src="/icons/home-heading-bg.svg"
                    alt="heading-bg"
                    fill
                    sizes="(max-width: 1024px) 85vw, 480px"
                    className="object-contain"
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    All-Inclusive Adventure.
                  </span>
                </span>
                <span className="block mt-0.5">Dates Filling Fast.</span>
              </span>
            </h1>

            {/* <p
              className={`mt-2 mb-2 ${isMobile ? "text-md" : "text-base 2xl:text-lg w-[85%] 2xl:w-[90%]"} opacity-90 font-syne`}
            >
              {
                "For a limited time, every 4-night stay includes a 4-hour Spoonbill Fishing Charter for your group. No experience is required just a craving for an up to 100 pound adrenaline rush that you will never forget."
              }
            </p> */}
            {/* <p
              className={`mt-2 mb-2 ${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
            >
              {"The discount is automatically applied at checkout"}
            </p> */}
            {/* SEE WHAT’S INCLUDED */}
            <CTAButtonV2
              text="SECURE MY DATES"
              variant="white"
              className="!text-lg md:!text-base !min-h-[34px] 2xl:!text-lg mt-2"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
                }
              }}
            />

            <div className={isMobile ? "flex flex-col items-center" : ""}>
              {/* <Image
                src="/images/limited-offer.gif"
                alt="Limited Offer"
                width={150}
                height={100}
                className={`object-contain w-[100px] h-auto ${isMobile ? "" : "ml-[-10px]"}`}
                unoptimized
              /> */}
              <p
                className={`${isMobile ? "text-sm" : "text-base 2xl:text-lg leading-relaxed"} opacity-90 font-syne mt-2`}
              >
                {
                  // "Next 30 bookings only: Click the button above to see what is all included in the stay before the slots fill up."
                  "Everything included — meals, activities & lodging awaiting"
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
        <MountWhenInView minHeightClass="min-h-[420px]">
          <Panorama2D />
        </MountWhenInView>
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
