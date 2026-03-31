"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { COLORS } from "@/constants/colors";
import { useMobile } from "@/hooks/useMobile";
import {
  AMENITY_CARDS,
  LOCK_IN_STEPS,
} from "@/lib/constants/offers-highlights-data";
import glowStyles from "@/styles/scss/cardGlow.module.scss";
import Styles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React, { useState } from "react";
import OfferActivityCard from "./OfferActivityCard";

const CAMPSPOT_URL =
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

const handleBookClick = () => {
  if (typeof window !== "undefined") {
    window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
  }
};

const renderIcon = (icon: React.ReactNode | string) => {
  if (typeof icon === "string") {
    return (
      <Image
        src={icon}
        alt=""
        width={40}
        height={40}
        className="object-contain w-10 h-10"
      />
    );
  }
  return icon;
};

/* ================================================================== */
/*  Shared Sub-Components                                              */
/* ================================================================== */

const StepCard = ({
  card,
  isMobile,
}: {
  card: (typeof LOCK_IN_STEPS)[number];
  isMobile: boolean;
}) => (
  <div className="flex flex-col relative">
    {/* Step Number Icon */}
    <div className={`absolute ${isMobile ? "-top-12" : "-top-13"} left-0 z-20`}>
      <Image
        src={`/images/invest-with-us-images/${
          card.step === 1
            ? "one"
            : card.step === 2
              ? "two"
              : card.step === 3
                ? "three"
                : "four"
        }-icon.png`}
        alt={`Step ${card.step}`}
        width={45}
        height={45}
        className="object-contain"
      />
    </div>

    {/* Top Border */}
    <Image
      src="/images/invest-with-us-images/top-grunge-border.png"
      alt=""
      width={420}
      height={56}
      className="w-full h-auto absolute top-0 left-0 object-cover pointer-events-none select-none z-10"
    />

    {/* Card Content */}
    <div
      className={`flex-1 px-4 pt-8`}
      style={{ backgroundColor: COLORS.lightOrange200 }}
    >
      <div className="flex justify-center">{renderIcon(card.icon)}</div>

      <h3
        className="text-[var(--brand-black)] text-center mb-4"
        style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "1rem",
          fontWeight: 900,
          WebkitTextStroke: "0.2px",
          textShadow: "0.2px 0.2px 0px rgba(0,0,0,0.1)",
          letterSpacing: "0.01em",
        }}
      >
        {card.heading}
      </h3>

      {/* Gradient Divider */}
      <div
        className="h-[1px] my-4"
        style={{
          background: `linear-gradient(to right, ${COLORS.lightOrange200}, ${COLORS.brandOrange}, ${COLORS.lightOrange200})`,
        }}
      />

      {/* Instruction */}
      <div className="flex items-start gap-1 mb-6">
        <div className="flex-shrink-0 mt-1">
          <div className="w-6 h-6 flex items-center justify-center">
            <Image
              src="/icons/orange-tick.svg"
              alt=""
              width={40}
              height={40}
              className="object-contain w-6 h-6"
            />
          </div>
        </div>
        <p className="text-base md:text-xs 2xl:text-base flex-1">
          {card.instruction}
        </p>
      </div>
    </div>

    {/* Bottom Border */}
    <Image
      src="/images/invest-with-us-images/bottom-grunge-border.png"
      alt=""
      width={420}
      height={56}
      className="w-full h-auto absolute bottom-0 left-0 object-cover pointer-events-none select-none z-10"
    />
  </div>
);

/* ================================================================== */
/*  Desktop View                                                       */
/* ================================================================== */

type HoverStateProps = {
  hoveredId: number | null;
  setHoveredId: React.Dispatch<React.SetStateAction<number | null>>;
};

const DesktopOfferHighlights = ({
  hoveredId,
  setHoveredId,
}: HoverStateProps) => (
  <>
    {/* ─── More Than a Room ─── */}
    <section
      className={`w-full py-16 ${Styles.grungeContainer}`}
      style={{
        backgroundColor: COLORS.dARKMOSSGREEN,
        backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            More Than a Room.{" "}
            <span style={{ color: COLORS.brandOrange }}>
              A Million-Dollar Playground.
            </span>
          </h2>
          <p className="mt-4 text-sm max-w-3xl mx-auto leading-relaxed text-white">
            Most resorts charge you for every meal and every ride. At
            America&apos;s Outdoor Adventure Park, your stay covers it all.
            Whether you are in a cozy couple&apos;s cabin starting at $500 per
            night or a family cabin for six starting at $800 per night, the
            value you get back is massive.
          </p>
          <p className="mt-4 text-3xl font-semibold text-white font-[syne]">
            Here&apos;s all the other things you get at AOAP included:
          </p>
        </div>

        {/* Amenity Cards — 3 per row, last row centered */}
        <div className="flex flex-wrap justify-center items-stretch gap-6">
          {AMENITY_CARDS.map((card, index) => (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredId(index)}
              onMouseLeave={() => setHoveredId(null)}
              onTouchStart={() => setHoveredId(index)}
              onTouchEnd={() => setHoveredId(null)}
              onTouchCancel={() => setHoveredId(null)}
              className={`relative group w-[calc(33.333%-16px)] h-full ${glowStyles.glowCard} ${glowStyles.glowCardLight} ${
                hoveredId === index ? glowStyles.glowCardActive : ""
              }`}
            >
              <div className={`${glowStyles.glowContent} h-full`}>
                <OfferActivityCard
                  image={card.image}
                  title={card.title}
                  description={card.description}
                  list={card.list}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 mt-10">
        <div
          className={`${glowStyles.glowCard} ${glowStyles.glowCardLight} max-w-3xl mx-auto`}
        >
          {/* Fishing Image */}
          {/* <div className="relative w-full max-w-3xl mx-auto h-[400px] rounded-2xl mb-50 z-10">
            <Image
              src="/images/offers/fishing-image.png"
              alt="Free Fishing Charter"
              fill
              className="object-cover"
            />
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 bg-white w-[90%] max-w-xl rounded-xl p-6">
              <h3 className="text-xl text-center">
                AND THE FINAL UPGRADE ($1,000 VALUE)
              </h3>
              <h4
                className={`text-xl text-center ${Styles.brandOrange200Text}`}
              >
                The Free Fishing Charter
              </h4>
              <p className="text-sm text-center">
                On top of everything above, you get a private, 4-hour High-Tech
                Spoonbill Hunt. We provide the boat, the pro-guide, and the
                Live-Scope technology for free.
              </p>
            </div>
          </div> */}
        </div>

        {/* Callout Box */}
        <div
          className="mt-10 w-full max-w-4xl mx-auto rounded-xl border px-8 py-5"
          style={{
            backgroundColor: COLORS.lightOrange100,
            borderColor: COLORS.brandOrange,
          }}
        >
          <div className="flex items-start gap-3">
            <Image
              src="/images/megaphone.gif"
              alt="Megaphone"
              width={40}
              height={40}
              className="w-8 h-8 shrink-0 mt-0.5"
              unoptimized
            />
            <p
              className="text-sm font-medium leading-relaxed"
              style={{ color: COLORS.brandBlack }}
            >
              <span
                className="font-bold"
                style={{ color: COLORS.brandOrange200 }}
              >
                The Math is Simple:{" "}
              </span>
              For the price of a standard luxury hotel, you are getting
              thousands of dollars in racing, riding, dining, and activities.
              You aren&apos;t just booking a vacation-you are claiming an
              experience you&apos;ll talk about for years.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ─── Lock In Your Offer ─── */}
    <section
      className="max-w-5xl mx-auto mt-20 p-0 rounded-3xl pl-3 pb-3 hidden"
      style={{ backgroundColor: COLORS.accent2 }}
    >
      <div>
        <div
          className="rounded-3xl border-[1px] px-14 py-14 -mr-4 shadow-2xl"
          style={{
            backgroundColor: COLORS.white,
            borderColor: COLORS.accent2,
          }}
        >
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ color: COLORS.brandBlack }}
            >
              3 Simple Steps to{" "}
              <span style={{ color: COLORS.brandOrange }}>
                Lock&nbsp;In Your Offer.
              </span>
            </h2>
            <p
              className="mt-2 text-sm max-w-2xl mx-auto leading-relaxed"
              style={{ color: COLORS.textMuted }}
            >
              We&apos;ve simplified the process so you can focus on the fight.
              As long as you see this page, spots are still available!
            </p>
          </div>
          {/* Steps Grid — 3 columns on desktop */}
          <div className="grid grid-cols-3 gap-x-6 gap-y-20">
            {LOCK_IN_STEPS.map((card, index) => (
              <StepCard key={index} card={card} isMobile={false} />
            ))}
          </div>
          {/* CTA Button */}
          <div className="flex justify-center mt-16">
            <CTAButtonV2
              text="Claim my $1,000 Free Charter"
              variant="orange"
              className="!text-base"
              onClick={handleBookClick}
            />
          </div>
          <p className="text-center mt-2 text-base md:text-lg font-semibold text-[var(--brand-black)]">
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
  </>
);

/* ================================================================== */
/*  Mobile View                                                        */
/* ================================================================== */

const MobileOfferHighlights = ({
  hoveredId,
  setHoveredId,
}: HoverStateProps) => {
  const [isFinalUpgradeHovered, setIsFinalUpgradeHovered] = useState(false);

  return (
    <>
      {/* ─── More Than a Room ─── */}
      <section
        className={`w-full py-10 ${Styles.grungeContainer}`}
        style={{
          backgroundColor: COLORS.dARKMOSSGREEN,
          backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white">
              More Than a Room.{" "}
              <span style={{ color: COLORS.brandOrange }}>
                A Million-Dollar Playground.
              </span>
            </h2>
            <p className="mt-3 text-base  max-w-3xl mx-auto leading-relaxed text-white">
              Most resorts charge you for every meal and every ride. At
              America&apos;s Outdoor Adventure Park, your stay covers it all.
              Whether you are in a cozy couple&apos;s cabin starting at $500 per
              night or a family cabin for six starting at $800 per night, the
              value you get back is massive.
            </p>
            <p className="mt-4 text-xl font-semibold text-white font-[syne]">
              Here&apos;s all the other things you get at AOAP included:
            </p>
          </div>

          {/* Amenity Cards — single card per row */}
          <div className="grid grid-cols-1 auto-rows-fr gap-4">
            {AMENITY_CARDS.map((card, index) => {
              return (
                <div
                  key={card.id}
                  onMouseEnter={() => setHoveredId(index)}
                  onMouseLeave={() => setHoveredId(null)}
                  onTouchStart={() => setHoveredId(index)}
                  onTouchEnd={() => setHoveredId(null)}
                  onTouchCancel={() => setHoveredId(null)}
                  className={`relative group h-full ${glowStyles.glowCard} ${glowStyles.glowCardLight} ${
                    hoveredId === index ? glowStyles.glowCardActive : ""
                  }`}
                >
                  <div className={`${glowStyles.glowContent} h-full`}>
                    <OfferActivityCard
                      image={card.image}
                      title={card.title}
                      description={card.description}
                      list={card.list}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-6">
            <p
              className="text-[10px] font-bold uppercase tracking-widest"
              style={{ color: COLORS.brandBlack }}
            >
              AND THE FINAL UPGRADE ($400 VALUE!)
            </p>
          </div>

          {/* Fishing Image */}
          <div
            onMouseEnter={() => setIsFinalUpgradeHovered(true)}
            onMouseLeave={() => setIsFinalUpgradeHovered(false)}
            onTouchStart={() => setIsFinalUpgradeHovered(true)}
            onTouchEnd={() => setIsFinalUpgradeHovered(false)}
            onTouchCancel={() => setIsFinalUpgradeHovered(false)}
            className={`relative group w-full max-w-3xl mx-auto rounded-2xl ${glowStyles.glowCard} ${glowStyles.glowCardLight} ${
              isFinalUpgradeHovered ? glowStyles.glowCardActive : ""
            }`}
          >
            <div className={`${glowStyles.glowContent} p-4`}>
              <Image
                src="/images/offers/fishing-image.png"
                alt="Free Fishing Charter"
                width={1200}
                height={700}
                className="w-full h-[220px] object-cover rounded-2xl"
              />
              <div className="-mt-8 relative z-10 mx-2 bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl text-center">
                  AND THE FINAL UPGRADE ($1,000 VALUE)
                </h3>
                <h4
                  className={`text-xl text-center ${Styles.brandOrange200Text}`}
                >
                  The Free Fishing Charter
                </h4>
                <p className="text-sm text-center">
                  On top of everything above, you get a private, 4-hour
                  High-Tech Spoonbill Hunt. We provide the boat, the pro-guide,
                  and the Live-Scope technology for free.
                </p>
              </div>
            </div>
          </div>

          {/* Callout Box */}
          <div
            className="mt-8 w-full max-w-4xl mx-auto rounded-xl border px-4 py-4"
            style={{
              backgroundColor: COLORS.lightOrange100,
              borderColor: COLORS.brandOrange,
            }}
          >
            <div className="flex items-start gap-3">
              <Image
                src="/images/megaphone.gif"
                alt="Megaphone"
                width={40}
                height={40}
                className="w-7 h-7 shrink-0 mt-0.5"
                unoptimized
              />
              <p
                className="text-base font-medium leading-relaxed"
                style={{ color: COLORS.brandBlack }}
              >
                <span
                  className="font-bold"
                  style={{ color: COLORS.brandOrange200 }}
                >
                  The Math is Simple:{" "}
                </span>
                For the price of a standard luxury hotel, you are getting
                thousands of dollars in racing, riding, dining, and world-class
                fishing. You aren&apos;t just booking a vacation—you are
                claiming an experience you&apos;ll talk about for years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Lock In Your Offer ─── */}
      <section
        className="max-w-5xl mt-20 p-0 rounded-3xl pl-3 pb-3 mx-4 hidden"
        style={{ backgroundColor: COLORS.accent2 }}
      >
        <div>
          <div
            className="rounded-3xl border-[1px] px-6 py-10 shadow-lg"
            style={{
              backgroundColor: COLORS.white,
              borderColor: COLORS.accent2,
            }}
          >
            <div className="text-center mb-10">
              <h2
                className="text-2xl font-bold"
                style={{ color: COLORS.brandBlack }}
              >
                3 Simple Steps to{" "}
                <span style={{ color: COLORS.brandOrange }}>
                  Lock&nbsp;In Your Offer.
                </span>
              </h2>
              <p
                className="mt-2 text-base max-w-2xl mx-auto leading-relaxed"
                style={{ color: COLORS.textMuted }}
              >
                We&apos;ve simplified the process so you can focus on the fight.
                As long as you see this page, spots are still available!
              </p>
            </div>

            {/* Steps — single column on mobile */}
            <div className="grid grid-cols-1 gap-y-20">
              {LOCK_IN_STEPS.map((card, index) => (
                <StepCard key={index} card={card} isMobile={true} />
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex justify-center mt-14">
              <CTAButtonV2
                text="Claim my $1,000 Free Charter"
                variant="orange"
                className="!text-sm"
                onClick={handleBookClick}
              />
            </div>
            <p className="text-center mt-2 text-base font-semibold text-[var(--brand-black)]">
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
    </>
  );
};

/* ================================================================== */
/*  Main Component                                                     */
/* ================================================================== */

const OfferHighlights = () => {
  const isMobile = useMobile();
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  return isMobile ? (
    <MobileOfferHighlights hoveredId={hoveredId} setHoveredId={setHoveredId} />
  ) : (
    <DesktopOfferHighlights hoveredId={hoveredId} setHoveredId={setHoveredId} />
  );
};

export default OfferHighlights;
