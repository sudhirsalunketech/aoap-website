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
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import React from "react";
import OfferHighlights from "./OfferHighlights";
import styles from "./page.module.scss";

const Page = () => {
  const isMobile = useMobile();

  const benefits = [
    {
      title: "The Huge Value",
      description:
        "You get a world-class charter valued at $250 per person ($1,000 total for a group of 4) completely on the house.",
    },
    {
      title: "The Elite Adventure",
      description:
        "This isn't just 'fishing.' It's a high-speed hunt for a prehistoric giant that weighs up to 100 pounds.",
    },
    {
      title: "The All-Inclusive Perks",
      description:
        "Because you're staying at AOAP, your meals and snacks for the boat are already covered. We handle the boat, the guide, and the gear—you just handle the battle.",
    },
  ];

  return (
    <>
      <MainNavbarV2 stickyShowsNavLinks={false} isHomepage={false} />

      <section
        className={`${styles.heroSection} ${isMobile ? styles.mobileHeight : ""} relative ${isMobile ? "" : "h-screen"} w-full overflow-hidden ${
          isMobile ? "-mt-19" : "-mt-[180px]"
        }`}
      >
        {/* Background image */}
        <div
          className={`${styles.backgroundImage} absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat pointer-events-none z-0`}
        />

        {/* Copy, positioned over the video */}
        <div
          className={`absolute inset-0 flex !justify-around top-1/3 -translate-y-1 ${
            isMobile ? "justify-center" : "justify-start"
          } text-white z-10`}
        >
          <div
            className={`${
              isMobile
                ? "w-full px-2 md:px-0 md:w-[90%] max-w-[340px] text-center"
                : "max-w-[580px]"
            }`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-md"} opacity-90 resort-pool`}
            >
              Let&apos;s Make This Year Memorable
            </p>
            <h1
              className={`${
                isMobile
                  ? "text-3xl leading-snug"
                  : "text-2xl md:text-4xl leading-tight"
              } font-bold`}
            >
              Book 4 Nights. Get a $1,000
              {/* Desktop Version */}
              <span className="hidden md:inline-block relative px-4 py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="heading-bg"
                  fill
                  className="object-contain"
                />
                <span className="relative z-10 whitespace-nowrap">
                  Private Fishing Charter
                </span>
              </span>
              <br />
              <span className="relative z-10 whitespace-nowrap">For Free</span>
            </h1>

            <p
              className={`mt-2 mb-2 ${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
            >
              {
                "We are giving away our most legendary AOAP experience. For a limited time, every 4-night stay includes a private, 4-hour Spoonbill Fishing Charter for your group. Experience the 'Spoonbill Capital of the World' with the best high-tech gear in the game. No experience is required—just a craving for an 80-pound adrenaline rush that you will never forget."
              }
            </p>
            <CTAButtonV2
              text="Claim my $1,000 Free Charter"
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
            </div>
          </div>
          <div
            className={`${styles.specialOfferContainer} rounded-lg p-6 max-w-sm`}
          >
            <div className="flex flex-col">
              <span className="text-xl text-center !font-bold text-white">
                Why This Offer is Special
              </span>
              <div className="flex items-center gap-2 mt-2">
                <div className={`${styles.dividerLine} flex-1`}></div>
                <div className={styles.starIcon}></div>
                <div className={`${styles.dividerLine} flex-1`}></div>
              </div>

              {/* Benefits Section */}
              <div className="mt-2">
                {benefits.map((benefit, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-4">
                      <Image
                        src="/images/offers/bullets.png"
                        alt="checkmark"
                        width={32}
                        height={32}
                        className="w-8 h-8 object-contain"
                        unoptimized
                      />
                      <div className="flex-1 flex flex-col gap-1">
                        <h4 className="text-sm font-bold text-white m-0">
                          {benefit.title}
                        </h4>
                        <p className="text-xs m-0">{benefit.description}</p>
                      </div>
                    </div>
                    {index < benefits.length - 1 && (
                      <div className={`${styles.dividerLine} my-3`}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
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
    </>
  );
};

export default Page;
