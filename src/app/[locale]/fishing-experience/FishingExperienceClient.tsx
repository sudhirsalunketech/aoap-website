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
      "A world-class guided charter for just $250 per person — that's 4 hours on Grand Lake with a professional guide, all gear included. An experience worth every penny.",
  },
  {
    title: "The Elite Adventure",
    description:
      "This isn't just 'fishing.' It's a high-speed hunt for a prehistoric giant that weighs up to 100 pounds.",
  },
  {
    title: "The All-Inclusive Perks",
    description:
      "Because you're staying at AOAP, your meals and snacks for the boat are already covered. We handle the boat, the guide, and the gear you just handle the battle.",
  },
];

const CAMPSPOT_URL =
  process.env.NEXT_PUBLIC_CAMPSPOT_URL ??
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

const HERO_DESCRIPTION =
  "Add a 4-hour Spoonbill Fishing Charter to your stay for just $250 per person. No experience required — just a craving for an up to 100-pound adrenaline rush you will never forget.";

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

export default function FishingExperienceClient() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <MainNavbarV2
        stickyShowsNavLinks={false}
        isHomepage={false}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <section
        className={`${styles.heroSection} ${
          isMobile ? "h-screen -mt-19" : "h-screen -mt-[180px]"
        } relative w-full overflow-hidden`}
      >
        {!isMobile && (
          <video
            className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/offers-video-poster.webp"
            aria-hidden="true"
          >
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/offers-video.webm`}
              type="video/webm"
            />
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/offers-video.mp4`}
              type="video/mp4"
            />
          </video>
        )}
        {isMobile && (
          <video
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
            style={{ height: "100%", minHeight: "100%" }}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/offers-video-poster-mobile.webp"
            aria-hidden="true"
          >
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/offers-video.webm`}
              type="video/webm"
            />
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/offers-video.mp4`}
              type="video/mp4"
            />
          </video>
        )}

        <div className={styles.videoOverlay} aria-hidden="true" />

        <div
          className={`absolute inset-0 flex !justify-around top-1/3 -translate-y-1 ${
            isMobile ? "justify-center" : "justify-start"
          } text-white z-10`}
        >
          <div
            className={isMobile ? "w-full text-center px-4" : "max-w-[580px]"}
          >
            <p
              className={`opacity-90 resort-pool ${
                isMobile ? "text-base" : "text-lg"
              }`}
            >
              Let&apos;s Make This Year Memorable
            </p>

            <h1
              className={`font-bold leading-tight ${
                isMobile ? "text-3xl" : "text-3xl md:text-4xl 2xl:text-5xl"
              }`}
            >
              <span className="block whitespace-nowrap">
                Experience the Thrill of a
              </span>
              <span className="relative inline-block w-[320px] md:w-[400px] -mt-1 py-0.5 md:py-1 mx-auto md:mx-0 align-middle">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt=""
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
                <span className="relative z-10 block whitespace-nowrap text-center md:text-left">
                  4-hour Spoonbill
                </span>
              </span>
              <br />
              <span className="relative z-10 whitespace-nowrap">
                Fishing Charter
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
              text="Book My Fishing Charter"
              variant="white"
              className={
                isMobile
                  ? "!min-h-[44px] !py-2 !text-base"
                  : "!min-h-[30px] !py-1 !text-sm"
              }
              showAnimation
              onClick={handleBookClick}
            />

            {/* <div className={isMobile ? "flex flex-col items-center mt-2" : ""}>
              <p
                className={`${isMobile ? "text-base" : "text-base 2xl:text-lg leading-relaxed"} opacity-90 font-syne mt-2`}
              >
                Just use code &apos;FISH&apos; at checkout
              </p>
            </div> */}
          </div>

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
                <span className="text-xl 2xl:text-2xl text-center font-bold text-white">
                  Why This Add-On Is Special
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

        {isMobile && (
          <div
            className="absolute bottom-0 left-0 w-full h-[120px] z-[5] pointer-events-none bg-gradient-to-t from-white/80 via-white/30 to-transparent"
            aria-hidden="true"
          />
        )}

        {/* <div className="absolute bottom-0 left-0 w-full z-10 pointer-events-none">
          <Image
            src="/images/offers/offer-hero-bottom-border.webp"
            alt=""
            width={1600}
            height={100}
            className="w-full h-auto object-cover"
            aria-hidden="true"
          />
        </div> */}
      </section>

      {isMobile && (
        <section className="relative z-20 w-full px-5 -mt-[7rem]">
          <div
            className={`${styles.specialOfferContainer} ${styles.mobileSpecialOfferContainer} relative rounded-lg px-4 py-4 max-w-[320px] mx-auto backdrop-blur-sm overflow-visible`}
          >
            <div className="flex flex-col">
              <span className="text-lg text-center font-bold text-white relative inline-block">
                Why This Add-On Is Special
                <Image
                  src="/images/marker-lines-2.gif"
                  alt="Marker"
                  width={60}
                  height={60}
                  className="absolute left-[calc(50%+90px)] top-[-30px] w-[60px] h-[60px] z-20"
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

      {/* <OfferSection /> */}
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
}
