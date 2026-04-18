"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import ShootingAudienceSection from "@/components/shooting-experiance/ShootingAudienceSection";
import ShootingClockTiking from "@/components/shooting-experiance/ShootingClockTiking";
import ShootingFaq from "@/components/shooting-experiance/ShootingFaq";
import ShootingHandleAdventure from "@/components/shooting-experiance/ShootingHandleAdventure";
import ShootingHeroSection from "@/components/shooting-experiance/ShootingHeroSection";
import ShootingHighlights from "@/components/shooting-experiance/ShootingHilights";
import ShootingfferHighlights from "@/components/shooting-experiance/ShootingOfferSection";
import ShootingStepCard from "@/components/shooting-experiance/ShootingStepCard";
import { useMobile } from "@/hooks/useMobile";
import { CAMPSPOT_URL } from "@/lib/constants/common";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import styles from "./page.module.scss";
import ShootingExperienceTestimonialSection from "./shooting-experience-testimonial/ShootingExperienceTestimonialSection";

const BENEFITS = [
  {
    title: "The Huge Value",
    description:
      "Three firearms, a certified instructor, all ammo, all safety gear, and 2 hours and 15 minutes of live shooting — all wrapped into your all-inclusive stay. Nothing extra to rent, buy, or figure out.",
  },
  {
    title: "The Elite Adventure",
    description:
      "This isn't just a range day. It's a guided 3-gun experience across pistol, shotgun, and rifle platforms — with live targets, real competition, and one person walking away the GOAT.",
  },
  {
    title: "The All-Inclusive Perks",
    description:
      "Because you're staying at AOAP, your meals and lodging are already covered. We handle the guns, the ammo, and the instruction — you just handle the trigger. ",
  },
];

const HERO_DESCRIPTION =
  "Book 4 nights and your 3-Gun Shooting Experience is on us — a $1,000 value, free. Use code BANG at checkout. Pistol, shotgun, and rifle — all gear, ammo, and a certified instructor included. No experience required, just bring the drive to shoot. Tickets included per cabin type: 1-Bedroom Cabins receive 2 free shooting tickets; 2-Bedroom Cabins receive 4 free shooting tickets. *Offer excludes RV spots and Standard 1-Bedroom Cabins.";

function BenefitsList({ variant }: { variant: "desktop" | "mobile" }) {
  const isDesktop = variant === "desktop";

  return (
    <div className={isDesktop ? "mt-2" : "mt-4"}>
      {BENEFITS.map((benefit, index) => (
        <div key={benefit.title}>
          <div className="flex items-start gap-4">
            <Image
              src="/images/offers/bullets.webp"
              alt="bullets"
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

export default function ShootingExperienceClient() {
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
            preload="auto"
            aria-hidden="true"
          >
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/shooting-experience.webm`}
              type="video/webm"
            />
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/shooting-experience.mp4`}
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
            preload="auto"
            aria-hidden="true"
          >
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/shooting-experience-hero-video.webm`}
              type="video/webm"
            />
            <source
              src={`${process.env.NEXT_PUBLIC_S3_BASE_URL}/shooting-experience-hero-video.mp4`}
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
              You&apos;ve Never Had a Range Day Like This Before
            </p>

            <h1
              className={`font-bold leading-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl 2xl:text-5xl"
              }`}
            >
              <span className="block whitespace-nowrap">
                Book 4 Nights, Get A $1,000
              </span>
              <span className="relative inline-flex -mt-1 py-1 md:py-1.5 mx-auto md:mx-0 align-middle">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="home heading background"
                  fill
                  className="object-fill"
                  aria-hidden="true"
                />
                <span className="relative z-10 block whitespace-nowrap text-center md:text-left">
                  3-Gun Shooting Experience
                </span>
              </span>
              <br />
              <span>For Free</span>
              <br />
            </h1>

            <p
              className={`mt-2 opacity-90 font-syne ${
                isMobile ? "mb-5 text-sm" : "mb-2 text-base w-[80%]"
              }`}
            >
              {HERO_DESCRIPTION}
            </p>

            <CTAButtonV2
              text="Claim My $1,000 Free Range Experience"
              variant="white"
              className={
                isMobile
                  ? "!min-h-[40px] !py-2 !text-sm"
                  : "!min-h-[30px] !py-1 mt-2 !text-sm"
              }
              showAnimation
              onClick={handleBookClick}
            />
            <p className="mt-2 text-base md:text-lg font-semibold text-white">
              <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="Home heading background"
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">
                  Just use code &apos;BANG &apos; at checkout
                </span>
              </span>
            </p>
          </div>

          {!isMobile && (
            <div
              className={`${styles.specialOfferContainer} relative rounded-lg p-6 max-w-sm overflow-visible`}
            >
              {/* <Image
                src="/images/marker-lines-2.gif"
                alt="Marker"
                width={60}
                height={60}
                className="absolute left-[calc(50%+110px)] top-[-10px] w-[60px] h-[60px] z-20"
                unoptimized
              /> */}
              <div className="flex flex-col">
                <span className="text-xl 2xl:text-2xl text-center font-bold text-white">
                  Why This Offer Is Special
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
      </section>

      {isMobile && (
        <section className="relative z-20 w-full px-5 -mt-[6rem]">
          <div
            className={`${styles.specialOfferContainer} ${styles.mobileSpecialOfferContainer} relative rounded-lg px-4 py-4 max-w-[320px] mx-auto backdrop-blur-sm overflow-visible`}
          >
            <div className="flex flex-col">
              <span className="text-lg text-center font-bold text-white relative inline-block">
                Why This Offer Is Special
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

      <ShootingfferHighlights />
      <div className="mb-8" />
      <ShootingExperienceTestimonialSection />

      <ShootingAudienceSection />
      <ShootingHeroSection />
      <ShootingHandleAdventure />
      <ShootingHighlights />
      <ShootingFaq />
      <ShootingStepCard />
      <ShootingClockTiking />
      <ScenicFooterBlock />
    </div>
  );
}
