"use client";

import ActivityCard from "@/components/amenities/ActivityCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { useMobile } from "@/hooks/useMobile";
import { CAMPSPOT_URL } from "@/lib/constants/common";
import {
  ACTIVITY_CARDS_DATA,
  REVIEW_CARDS_DATA,
} from "@/lib/constants/shooting-experience-data";
import glowStyles from "@/styles/scss/cardGlow.module.scss";
import Image from "next/image";
import React, { useState } from "react";
import ReviewBadge from "./RatingBage";
import ReviewCard from "@/components/offers/Testimonials/ratingCard";
import styles from "./ShootingTestimonial.module.scss";

const ShootingExperienceTestimonialSection = () => {
  const isMobile = useMobile();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <>
      {/* ─── Activity Section ─── */}
      <section className={`${styles.grungeContainer} pb-8 mt-10 md:mt-0`}>
        <div
          className={`${styles.sectionContent} flex flex-col max-w-7xl xl:max-w-[85%] mx-auto px-4 lg:px-8 !justify-center !items-center`}
        >
          <div className="my-6 lg:my-8 text-white text-center">
            <h1 className="text-[30px] lg:text-4xl xl:text-5xl leading-snug">
              You&apos;ve Never Had a{" "}
              <span className={styles.orange}>Range Day Like This Before</span>
            </h1>
            <p className="max-w-3xl mx-auto text-center text-lg lg:text-xl xl:text-2xl py-3 lg:py-4">
              A Guided 3-Gun Experience You&apos;ll Never Forget. Pistol,
              shotgun, and rifle — coached by a certified instructor from Roo
              Tactical across live targets and multiple platforms.
            </p>
            <p className="max-w-4xl mx-auto text-center text-sm lg:text-base xl:text-lg py-3 lg:py-4">
              Forget everything you know about a typical range day. At AOAP,
              we&apos;ve built a shooting experience that throws out the boring
              and goes straight to the adrenaline. A certified instructor takes
              you through three different firearms — pistol, shotgun, and rifle
              — across a rotating mix of targets and distances, adapting every
              round to your skill level. First time ever holding a gun or a
              seasoned shooter? Either way, you&apos;re going home with a better
              shot and a story worth telling.
            </p>
          </div>

          {/* Activity Cards — responsive grid: 1 column on mobile, 6 columns on desktop */}
          <div className="w-full grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
            {ACTIVITY_CARDS_DATA.map((card, index) => {
              // Desktop centering for last two cards (when 5 cards exist)
              let desktopColumnClasses = "lg:col-span-2";
              if (index === 3) desktopColumnClasses += " lg:col-start-2";
              if (index === 4) desktopColumnClasses += " lg:col-start-4";

              return (
                <div
                  key={card.id}
                  onMouseEnter={() => setHoveredId(index)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`relative group flex flex-col rounded-2xl w-full h-full ${desktopColumnClasses} ${glowStyles.glowCard} ${
                    hoveredId === index ? glowStyles.glowCardActive : ""
                  }`}
                >
                  <div className={`${glowStyles.glowContent} h-full`}>
                    <ActivityCard
                      image={card.image}
                      title={card.title}
                      description={card.description}
                      hideSubtitleAndCTA={true}
                      objectPosition="top"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 lg:mt-20 flex flex-col items-center">
            <CTAButtonV2
              text="Book My Experience"
              variant="orange"
              className="!text-base"
              onClick={() =>
                window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer")
              }
            />
            {/* Optional promo badge – uncomment if needed */}

            {/* <p className="mt-2 text-base md:text-lg font-semibold text-white">
              <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="home-heading-bg"
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">
                  Just use code &apos;BANG &apos; at checkout
                </span>
              </span>
            </p> */}
          </div>
        </div>
      </section>

      {/* ─── Reviews Section ─── */}
      {/* Hidden for now */}
      <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 mt-10 lg:mt-16 mb-6 lg:mb-8 hidden">
        <div className="mb-6 lg:mb-8 flex flex-col items-center gap-4">
          <div className="text-center">
            <h2 className="text-2xl lg:text-3xl xl:text-4xl text-black font-semibold">
              Don&apos;t Just Take Our Word for It.
            </h2>
            <h2 className="text-2xl lg:text-3xl xl:text-4xl font-semibold">
              <span className={styles.orange}>Hear from Our Adventurers.</span>
            </h2>
          </div>
          <div className="shrink-0">{/* <ReviewBadge /> */}</div>
        </div>

        {/* Review Cards — different layout on mobile vs desktop */}
        {isMobile ? (
          // Horizontal scroll on mobile
          <div
            className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pt-28 mt-6 items-stretch ${styles.hideScrollbar}`}
            style={{ scrollbarWidth: "none" }}
          >
            {REVIEW_CARDS_DATA.map((review) => (
              <div
                key={review.id}
                className="flex flex-shrink-0 w-[82%] snap-center"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        ) : (
          // Wrapped grid on desktop
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-24 pt-8 mt-24">
            {REVIEW_CARDS_DATA.map((review) => (
              <div
                key={review.id}
                className="flex w-[calc(50%-12px)] lg:w-[calc(25%-18px)] mt-10"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ShootingExperienceTestimonialSection;
