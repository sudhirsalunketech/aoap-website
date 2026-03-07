"use client";

import ActivityCard from "@/components/amenities/ActivityCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { useMobile } from "@/hooks/useMobile";
import {
  ACTIVITY_CARDS_DATA,
  REVIEW_CARDS_DATA,
} from "@/lib/constants/offers-testimonials-data";
import glowStyles from "@/styles/scss/cardGlow.module.scss";
import Image from "next/image";
import React, { useState } from "react";
import ReviewBadge from "./RatingBage";
import ReviewCard from "./ratingCard";
import styles from "./TestimonialSection.module.scss";

const CAMPSPOT_URL =
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

type HoverStateProps = {
  hoveredId: number | null;
  setHoveredId: React.Dispatch<React.SetStateAction<number | null>>;
};

/* ================================================================== */
/*  Desktop View                                                       */
/* ================================================================== */

const DesktopTestimonialSection = ({
  hoveredId,
  setHoveredId,
}: HoverStateProps) => (
  <>
    {/* ─── Activity Section ─── */}
    <section className={`${styles.grungeContainer} !mt-10 pb-8`}>
      <div
        className={`${styles.sectionContent} flex flex-col max-w-7xl xl:max-w-[85%] mx-auto px-6 lg:px-8 !justify-center !items-center`}
      >
        <div className="my-8 text-white text-center">
          <h1 className="text-4xl md:text-5xl leading-snug">
            It&apos;s Like a Video Game—
            <span className={styles.orange}>But the Prize is Real</span>
          </h1>
          <p className="max-w-3xl mx-auto text-center text-xl md:text-2xl py-4">
            An Interactive Chase You&apos;ll Never Forget. Track prehistoric
            giants on our high-def screens and feel the rush when they hit.
          </p>
          <p className="max-w-4xl mx-auto text-center text-base md:text-lg py-4">
            Forget everything you know about &ldquo;patiently&rdquo; waiting for
            a bite. At AOAP, we&apos;ve turned the water into a high-stakes
            arena. We use the latest Live-Scope technology so you can actually
            see the fish swimming under the boat in real-time.
          </p>
        </div>

        {/* Activity Cards — equal height per row, last two centered on desktop */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
          {ACTIVITY_CARDS_DATA.map((card, index) => (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredId(index)}
              onMouseLeave={() => setHoveredId(null)}
              className={`relative group flex flex-col rounded-2xl w-full h-full lg:col-span-2 ${
                index === 3 ? "lg:col-start-2" : ""
              } ${index === 4 ? "lg:col-start-4" : ""} ${
                hoveredId === index ? glowStyles.glowCardActive : ""
              } ${glowStyles.glowCard}`}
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
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center">
          <CTAButtonV2
            text="Claim my $1,000 Free Charter"
            variant="orange"
            className="!text-base"
            onClick={() =>
              window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer")
            }
          />
          <p className="mt-2 text-base md:text-lg font-semibold text-white">
            <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
              <Image
                src="/icons/home-heading-bg.svg"
                alt=""
                fill
                className="object-contain"
                aria-hidden="true"
              />
              <span className="relative z-10 whitespace-nowrap">
                Just use code &apos;FISH&apos; at checkout
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>

    {/* ─── Reviews Section ─── */}
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 mt-16 mb-8">
      <div className="mb-8 flex flex-col items-center gap-4">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl text-white font-semibold">
            Don&apos;t Just Take Our Word for It.
          </h2>
          <h2 className="text-3xl md:text-4xl font-semibold">
            <span className={styles.orange}>Hear from Our Adventurers.</span>
          </h2>
        </div>
        <div className="shrink-0">{/* <ReviewBadge /> */}</div>
      </div>

      {/* Review Cards — wrapped row, 4 per row on lg, 2 on md */}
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
    </div>
  </>
);

/* ================================================================== */
/*  Mobile View                                                        */
/* ================================================================== */

const MobileTestimonialSection = ({
  hoveredId,
  setHoveredId,
}: HoverStateProps) => (
  <>
    {/* ─── Activity Section ─── */}
    <section className={`${styles.grungeContainer} !mt-10 pb-8`}>
      <div
        className={`${styles.sectionContent} flex flex-col max-w-7xl mx-auto px-4 !justify-center !items-center`}
      >
        <div className="my-6 text-white text-center">
          <h1 className="text-[30px] leading-snug">
            It&apos;s Like a Video Game—
            <span className={styles.orange}>But the Prize is Real</span>
          </h1>
          <p className="max-w-3xl mx-auto text-center text-lg py-3">
            An Interactive Chase You&apos;ll Never Forget. Track prehistoric
            giants on our high-def screens and feel the rush when they hit.
          </p>
          <p className="max-w-3xl mx-auto text-center text-sm py-3">
            Forget everything you know about &ldquo;patiently&rdquo; waiting for
            a bite. At AOAP, we&apos;ve turned the water into a high-stakes
            arena. We use the latest Live-Scope technology so you can actually
            see the fish swimming under the boat in real-time.
          </p>
        </div>

        {/* Activity Cards — 1 per row */}
        <div className="grid grid-cols-1 auto-rows-fr gap-6">
          {ACTIVITY_CARDS_DATA.map((card, index) => {
            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredId(index)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative group flex flex-col rounded-2xl h-full ${glowStyles.glowCard} ${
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
        <div className="mt-12 flex flex-col items-center">
          <CTAButtonV2
            text="Claim my $1,000 Free Charter"
            variant="orange"
            className="!text-base"
            onClick={() =>
              window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer")
            }
          />
          <p className="mt-2 text-base md:text-lg font-semibold text-white">
            <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
              <Image
                src="/icons/home-heading-bg.svg"
                alt=""
                fill
                className="object-contain"
                aria-hidden="true"
              />
              <span className="relative z-10 whitespace-nowrap">
                Just use code &apos;FISH&apos; at checkout
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>

    {/* ─── Reviews Section ─── */}
    <div className="w-full max-w-7xl mx-auto px-4 mt-10 mb-6">
      <div className="mb-6 flex flex-col items-center gap-4">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-white">
            Don&apos;t Just Take Our Word for It.
          </h2>
          <h2 className="text-2xl font-semibold">
            <span className={styles.orange}>Hear from Our Adventurers.</span>
          </h2>
        </div>
        <div className="shrink-0">{/* <ReviewBadge /> */}</div>
      </div>

      {/* Review Cards — horizontal scroll on mobile */}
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
    </div>
  </>
);

/* ================================================================== */
/*  Main Component                                                     */
/* ================================================================== */

const TestimonialSection = () => {
  const isMobile = useMobile();
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  return isMobile ? (
    <MobileTestimonialSection
      hoveredId={hoveredId}
      setHoveredId={setHoveredId}
    />
  ) : (
    <DesktopTestimonialSection
      hoveredId={hoveredId}
      setHoveredId={setHoveredId}
    />
  );
};

export default TestimonialSection;
