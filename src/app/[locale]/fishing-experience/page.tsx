"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import BoatOfferSection from "@/components/offers/BoatOfferSection";
import ClockTiking from "@/components/offers/ClockTiking";
import HandleAdventure from "@/components/offers/HandleAdventure";
import OffersFaq from "@/components/offers/OffersFaq";
import TestimonialSection from "@/components/offers/Testimonials/TestimonialSection";
import FishingAudienceSection from "@/components/ui/FishingAudienceSection";
import FishingHeroSection from "@/components/ui/FishingHeroSection";
import OfferSection from "@/components/ui/OfferSection";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import OfferHighlights from "./OfferHighlights";
import styles from "./page.module.scss";

const BENEFITS = [
  {
    title: "The Huge Value",
    description:
      "You get a world-class charter valued at $250 per person ($1,000 total for a group of 4) completely on the house.",
  },
  {
    title: "The Elite Adventure",
    description:
      "This isn\u2019t just \u2018fishing.\u2019 It\u2019s a high-speed hunt for a prehistoric giant that weighs up to 100 pounds.",
  },
  {
    title: "The All-Inclusive Perks",
    description:
      "Because you\u2019re staying at AOAP, your meals and snacks for the boat are already covered. We handle the boat, the guide, and the gear\u2014you just handle the battle.",
  },
];

const CAMPSPOT_URL =
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

const HERO_DESCRIPTION =
  "For a limited time, every 4-night stay includes a 4-hour Spoonbill Fishing Charter for your group. No experience is required—just a craving for an up to 100 pound adrenaline rush that you will never forget.";

/* ------------------------------------------------------------------ */
/*  Helper Components                                                 */
/* ------------------------------------------------------------------ */

function BenefitsList({ variant }: { variant: "desktop" | "mobile" }) {
  const isDesktop = variant === "desktop";

  return (
    <div className={isDesktop ? "mt-2" : "mt-4"}>
      {BENEFITS.map((benefit, index) => (
        <div key={benefit.title}>
          <div className="flex items-start gap-4">
            <Image
              src="/images/offers/bullets.webp"
              alt=""
              width={isDesktop ? 32 : 36}
              height={isDesktop ? 32 : 36}
              className={`object-contain shrink-0 ${
                isDesktop ? "w-8 h-8" : "w-9 h-9"
              }`}
              unoptimized
              aria-hidden="true"
            />
            <div
              className={`flex-1 flex flex-col ${
                isDesktop ? "gap-1" : "gap-1.5"
              }`}
            >
              <h4
                className={`font-bold text-white m-0 ${
                  isDesktop ? "text-sm" : "text-base"
                }`}
              >
                {benefit.title}
              </h4>
              <p
                className={`m-0 ${
                  isDesktop ? "text-xs" : "text-sm text-white leading-relaxed"
                }`}
              >
                {benefit.description}
              </p>
            </div>
          </div>
          {index < BENEFITS.length - 1 && (
            <div
              className={`${styles.dividerLine} ${isDesktop ? "my-3" : "my-4"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Component                                                    */
/* ------------------------------------------------------------------ */

const Page = () => {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when sidebar is open (match AoapHomepageV2 behavior)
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

  const handleBookClick = () => {
    window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <MainNavbarV2
        stickyShowsNavLinks={false}
        isHomepage={false}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* ===== HERO SECTION ===== */}
      <section
        className={`${styles.heroSection} ${
          isMobile ? `${styles.mobileHeight} -mt-19` : "h-screen -mt-[180px]"
        } relative w-full overflow-hidden`}
      >
        {/* Background Video (matches AoapHomepageV2 behavior) */}
        {!isMobile && (
          <video
            className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/offers-video.mp4`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/offers-video-poster.webp"
            aria-hidden="true"
          />
        )}
        {isMobile && (
          <video
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
            style={{ height: "100%", minHeight: "100%" }}
            src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/offers-video.mp4`}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/offers-video-poster-mobile.webp"
            aria-hidden="true"
          />
        )}

        {/* Gradient overlay on top of video */}
        <div className={styles.videoOverlay} aria-hidden="true" />

        {/* Hero Content */}
        <div
          className={`absolute inset-0 flex !justify-around top-1/3 -translate-y-1 ${
            isMobile ? "justify-center" : "justify-start"
          } text-white z-10`}
        >
          {/* ---- Left Column: Copy ---- */}
          <div className={isMobile ? "w-full text-center" : "max-w-[580px]"}>
            <p
              className={`opacity-90 resort-pool ${
                isMobile ? "text-base" : "text-lg"
              }`}
            >
              THE ULTIMATE ALL-INCLUSIVE UPGRADE
            </p>

            <h1
              className={`font-bold ${
                isMobile
                  ? "text-3xl leading-snug"
                  : "text-3xl md:text-4xl 2xl:text-5xl"
              }`}
            >
              <span className="whitespace-nowrap">
                Book 4 Nights. Get a $1,000
              </span>
              <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt=""
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">
                  4-hour Spoonbill
                </span>
              </span>
              <br />
              <span className="relative z-10 whitespace-nowrap">
                Fishing Charter For Free
              </span>
            </h1>

            <p
              className={`mt-2 opacity-90 font-syne ${
                isMobile ? "mb-5 text-base" : "mb-2 text-base w-[80%]"
              }`}
            >
              {HERO_DESCRIPTION}
            </p>

            <CTAButtonV2
              text="Claim my $1,000 Free Charter"
              variant="white"
              className={
                isMobile
                  ? "!min-h-[44px] !py-2 !text-base"
                  : "!min-h-[30px] !py-1 !text-sm"
              }
              showAnimation
              onClick={handleBookClick}
            />

            <div className={isMobile ? "flex flex-col items-center mt-2" : ""}>
              {/* <Image
                src="/images/limited-offer.gif"
                alt="Limited Offer"
                width={150}
                height={100}
                className={`object-contain h-auto ${
                  isMobile ? "w-[140px]" : "w-[100px] ml-[-10px]"
                }`}
                unoptimized
              /> */}
              <p
                className={`${isMobile ? "text-base" : "text-base 2xl:text-lg leading-relaxed"} opacity-90 font-syne mt-2`}
              >
                {
                  // "Next 30 bookings only: Click the button above to see what is all included in the stay before the slots fill up."
                  "Just use code 'FISH' at checkout"
                }
              </p>{" "}
            </div>
          </div>

          {/* ---- Desktop: Special Offer Card ---- */}
          {!isMobile && (
            <div
              className={`${styles.specialOfferContainer} relative rounded-lg p-6 max-w-sm overflow-visible`}
            >
              <Image
                src="/images/marker-lines-2.gif"
                alt="Marker"
                width={60}
                height={60}
                className="absolute left-[calc(50%+110px)] top-[-10px] w-[60px] h-[60px] z-20"
                unoptimized
              />
              <div className="flex flex-col">
                <span className="text-2xl text-center font-bold text-white">
                  Why This Offer is Special
                </span>
                <div className="flex items-center gap-2 mt-2">
                  <div className={`${styles.dividerLine} flex-1`} />
                  <div className={styles.starIcon} />
                  <div className={`${styles.dividerLine} flex-1`} />
                </div>
                <BenefitsList variant="desktop" />
              </div>
            </div>
          )}
        </div>

        {/* Mobile: Bottom Gradient Fade */}
        {isMobile && (
          <div
            className="absolute bottom-0 left-0 w-full h-[120px] z-[5] pointer-events-none bg-gradient-to-t from-white/80 via-white/30 to-transparent"
            aria-hidden="true"
          />
        )}

        {/* Hero Bottom Border */}
        <div className="absolute bottom-0 left-0 w-full z-10 pointer-events-none">
          <Image
            src="/images/offers/offer-hero-bottom-border.webp"
            alt=""
            width={1600}
            height={100}
            className="w-full h-auto object-cover"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* ===== MOBILE: Special Offer Card (overlapping hero) ===== */}
      {isMobile && (
        <section className="relative z-20 w-full px-5 -mt-[7rem]">
          <div
            className={`${styles.specialOfferContainer} ${styles.mobileSpecialOfferContainer} relative rounded-lg px-4 py-4 max-w-[320px] mx-auto backdrop-blur-sm overflow-visible`}
          >
            <div className="flex flex-col">
              <span className="text-lg text-center font-bold text-white relative inline-block">
                Why This Offer is Special
                <Image
                  src="/images/marker-lines-2.gif"
                  alt="Marker"
                  width={60}
                  height={60}
                  className="absolute left-[calc(50%+80px)] top-[-30px] w-[60px] h-[60px] z-20"
                  unoptimized
                />
              </span>
              <div className="flex items-center gap-2 mt-3">
                <div className={`${styles.dividerLine} flex-1`} />
                <div className={styles.starIcon} />
                <div className={`${styles.dividerLine} flex-1`} />
              </div>
              <BenefitsList variant="mobile" />
            </div>
          </div>
        </section>
      )}

      {/* ===== PAGE SECTIONS ===== */}
      <OfferSection />
      <TestimonialSection />
      <FishingAudienceSection />
      <FishingHeroSection />
      <HandleAdventure />

      <div className="mb-20">
        <OfferHighlights />
      </div>

      <OffersFaq />
      <BoatOfferSection />
      <ClockTiking />
      <ScenicFooterBlock />
    </div>
  );
};

export default Page;
