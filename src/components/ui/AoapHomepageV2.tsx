"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import HomepageAuthErrorToast from "@/components/ui/HomepageAuthErrorToast";
import homepageStyles from "@/components/ui/styles/AoapHomepage.module.scss";

import { CONFIG_KEYS } from "@/constants/configKeys";
import { useMobileLayoutState } from "@/hooks/useMobile";
import { useMobileBodyScroll } from "@/hooks/useMobileBodyScroll";
import { CAMPSPOT_URL } from "@/lib/constants/common";
import { cn } from "@/lib/utils";
import { selectConfigFlag } from "@/store/features/configSlice";
import { useAppSelector } from "@/store/hooks";
import { OfferDialog } from "../home/OfferDialog";

// Below-fold sections: lazy loaded so they don't block the initial paint.
// Each gets a lightweight skeleton placeholder while the JS chunk loads.
const GearheadExperience = dynamic(
  () => import("@/components/ui/GearheadExperience"),
  {
    loading: () => <div className="w-full h-100 bg-gray-100 animate-pulse" />,
  }
);
// const ChooseYourAdventure = dynamic(
//   () => import("../common/ChooseYourAdventure"),
//   {
//     loading: () => (
//       <div className="w-full h-[300px] bg-gray-100 animate-pulse" />
//     ),
//   }
// );
const ItinerarySection = dynamic(
  () => import("@/components/itineraries/ItinerarySection"),
  {
    loading: () => <div className="w-full h-100 bg-gray-100 animate-pulse" />,
  }
);
const HowItWork = dynamic(() => import("./HowItWork"), {
  loading: () => <div className="w-full h-70 bg-gray-100 animate-pulse" />,
});
const DiscoverWaysToStay = dynamic(
  () => import("@/components/ui/DiscoverWaysToStay"),
  {
    loading: () => <div className="w-full h-100 bg-gray-100 animate-pulse" />,
  }
);
const ReviewsSection = dynamic(() => import("@/components/ui/ReviewsSection"), {
  loading: () => <div className="w-full h-75 bg-gray-100 animate-pulse" />,
});
const Panorama2D = dynamic(() => import("../map/Panorama2D"), {
  loading: () => <div className="w-full h-100 bg-gray-100 animate-pulse" />,
});
const DineLikePro = dynamic(() => import("./DineLikePro"), {
  loading: () => <div className="w-full h-75 bg-gray-100 animate-pulse" />,
});
const ExpertAdviceSection = dynamic(
  () => import("@/components/ui/ExpertAdviceSection"),
  {
    loading: () => <div className="w-full h-75 bg-gray-100 animate-pulse" />,
  }
);
const ScenicFooterBlock = dynamic(() => import("../common/ScenicFooterBlock"), {
  loading: () => <div className="w-full h-50 bg-gray-100 animate-pulse" />,
});

function MountWhenInView({
  children,
  minHeightClass = "min-h-100",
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
  const { isMobile } = useMobileLayoutState();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const isOfferDialogEnabled = useAppSelector((state) =>
    selectConfigFlag(state, CONFIG_KEYS.IS_OFFER_DIALOG_ENABLED)
  );
  useMobileBodyScroll(isMobileMenuOpen, isMobile);

  const handleBookClick = () => {
    window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-dvh bg-transparent text-gray-900 font-syne w-full max-w-full relative">
      <HomepageAuthErrorToast />
      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Desktop Sidebar: CSS-only breakpoint so SSR/first paint matches viewport (no hydration gate). */}
      <div
        className={cn(
          "hidden md:block h-full fixed z-[61]",
          homepageStyles.desktopSidebar
        )}
      >
        <Sidebar />
      </div>

      {isOfferDialogEnabled && <OfferDialog />}
      <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
        {/* ========================================
            NEW: MainNavbarV2 - Self-contained navbar
            Handles everything: Announcement, Booking Widget, Sticky
            ======================================== */}
        <MainNavbarV2
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          stickyShowsNavLinks={false}
        />

        {/* Hero Banner — video with content (breakpoint via CSS so poster/LCP is not blocked on hydration). */}
        <section className="relative w-full overflow-hidden pl-0 md:pl-90 h-[calc(100vh+6rem)] md:h-screen md:min-h-[700px] -mt-19 md:-mt-[180px]">
          <div className="gradientOverlay"></div>
          {/* Video — desktop/tablet (hidden below md breakpoint). */}
          <video
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full object-contain md:block"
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
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v2.webm`}
              type="video/webm"
            />
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v2.mp4`}
              type="video/mp4"
            />
          </video>
          {/* Video — mobile */}
          <video
            className="pointer-events-none absolute inset-0 z-0 h-full min-h-full w-full object-cover object-center md:hidden"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-poster-mobile.webp"
            fetchPriority="high"
            aria-hidden="true"
          >
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v2.webm`}
              type="video/webm"
            />
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/hero-v2.mp4`}
              type="video/mp4"
            />
          </video>

          {/* Copy, positioned over the video */}
          <div className="absolute left-1/2 top-1/2 z-10 mt-10 w-full max-w-100 -translate-x-1/2 -translate-y-1/2 px-2 text-center text-white md:left-10 md:top-60 md:mt-0 md:max-w-fit md:w-auto md:translate-x-0 md:translate-y-0 md:px-0 md:pl-25 md:text-left">
            {/* <p
              className={`${isMobile ? "text-md" : "text-md"} opacity-90 resort-pool`}
            >
              THE ULTIMATE ALL-INCLUSIVE UPGRADE
            </p> */}
            <h1 className="m-0 px-2 text-lg font-bold leading-snug md:px-0 md:text-3xl md:leading-tight 2xl:text-4xl">
              {/* Mobile Version */}
              <span className="flex md:hidden flex-col items-center">
                {/* <span className="block">
                  The Ultimate All-Inclusive Off-Road
                </span> */}
                <span className="relative inline-flex items-center justify-center px-3 min-h-12 w-full max-w-85">
                  <Image
                    src="/icons/home-heading-bg.svg"
                    alt="heading-bg"
                    fill
                    sizes="(max-width: 768px) 90vw, 400px"
                    className="object-contain"
                  />
                  <span className="relative z-10 px-4 text-center whitespace-nowrap">
                    The Ultimate All-Inclusive Adventure Resort
                  </span>
                </span>
                <span className="block">
                  {" "}
                  Racing Clinics, Trail Rides, Premium Cabins, Chef-Curated
                  Dining and More—All Included
                </span>
              </span>
              {/* Desktop Version */}
              <span className="hidden md:block">
                {/* <span className="block">
                  The Ultimate All-Inclusive Off-Road
                </span> */}
                <span className="relative inline-block py-5 min-h-14 min-w-70">
                  <Image
                    src="/icons/home-heading-bg.svg"
                    alt="heading-bg"
                    fill
                    sizes="(max-width: 1024px) 85vw, 480px"
                    className="object-contain"
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    The Ultimate All-Inclusive Adventure Resort
                  </span>
                </span>
                <br />
                <span className="relative inline-block py-2 min-h-14 min-w-70">
                  <span className="relative z-10 whitespace-nowrap">
                    Racing Clinics, Trail Rides, Premium Cabins,
                  </span>
                  <br />
                  <span className="relative z-10 whitespace-nowrap">
                    Chef-Curated Dining and More—All Included.
                  </span>
                </span>
                {/* <span className="block mt-0.5">Dates Filling Fast.</span> */}
              </span>
            </h1>

            {/* <p
              className={cn(
                isMobile
                  ? "text-sm"
                  : "text-lg 2xl:text-xl w-[85%] 2xl:w-[90%]",
                "opacity-90 font-syne"
              )}
            >
              {
                "Skip the planning. Cabins priced at maximum occupancy. From $250/person per"
              }
            </p>
            {/* SEE WHAT’S INCLUDED */}
            <CTAButtonV2
              text=" Book Your All-Inclusive Stay"
              variant="white"
              className="!text-lg md:!text-base !min-h-[34px] 2xl:!text-lg mt-3"
              onClick={handleBookClick}
              showAnimation={true}
            />

            <div className="max-md:flex max-md:flex-col max-md:items-center">
              {/* <Image
                src="/images/limited-offer.gif"
                alt="Limited Offer"
                width={150}
                height={100}
                className={`object-contain w-[100px] h-auto ${isMobile ? "" : "ml-[-10px]"}`}
                unoptimized
              /> */}
              <p className="mt-2 text-sm font-syne leading-relaxed opacity-90 md:text-lg 2xl:text-xl">
                All-inclusive packages range from $700 to $1,800/night (For 2-6
                guests).
                <br />
                Note: Fully booked In July. Next Available Dates Mid-August.
              </p>
            </div>
          </div>

          {/* Jagged border at bottom of video section */}
          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 z-20",
              homepageStyles.jaggedBorderTop
            )}
          />
        </section>

        {/* Gearhead Experience Section */}
        <div className="relative z-48 w-full overflow-visible">
          <GearheadExperience />
          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 z-40",
              homepageStyles.jaggedBorderBottom
            )}
          />
        </div>
        {/* <HowItWork /> */}
        {/* <ChooseYourAdventure /> */}
        <ItinerarySection
          desktopCollapsible
          heading="How Do You Want to Experience AOAP?"
          subheading="Every stay is all-inclusive, but every adventure is unique. Pick the vibe that fits your group and see your pre-planned itinerary."
        />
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
