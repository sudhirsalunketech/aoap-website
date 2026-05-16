"use client";

import OfferActivityCard from "@/app/[locale]/fishing-experience/OfferActivityCard";
import { COLORS } from "@/constants/colors";
import { AMENITY_CARDS } from "@/lib/constants/offers-highlights-data";
import glowStyles from "@/styles/scss/cardGlow.module.scss";
import Styles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React, { useState } from "react";

/* ================================================================== */
/*  Main Component – Fully Responsive                                  */
/* ================================================================== */

const ShootingHighlights = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <>
      {/* ─── More Than a Room ─── */}
      <section
        className={`w-full py-10 md:py-16 ${Styles.grungeContainer}`}
        style={{
          backgroundColor: COLORS.dARKMOSSGREEN,
          backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
              More Than a Room.{" "}
              <span style={{ color: COLORS.brandOrange }}>
                A Million-Dollar Playground.
              </span>
            </h2>
            <p className="mt-3 md:mt-4 text-base md:text-sm max-w-3xl mx-auto leading-relaxed text-white">
              Most resorts charge you for every meal and every ride. At
              America&apos;s Outdoor Adventure Park, your stay covers it all.
              Whether you are in a cozy couple&apos;s cabin starting at $500 per
              night or a family cabin for six starting at $800 per night, the
              value you get back is massive.
            </p>
            <p className="mt-4 text-xl md:text-3xl font-semibold text-white font-[syne]">
              Here&apos;s all the other things you get at AOAP included:
            </p>
          </div>

          {/* Amenity Cards – Responsive Grid: 1 column mobile, 3 columns desktop */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch justify-center">
            {AMENITY_CARDS.map((card, index) => {
              // Keep your existing column-span logic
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
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 mt-8 md:mt-10">
          {/* Fishing Upgrade Section – Commented out (preserved from original) */}

          <div
            className={`${glowStyles.glowCard} ${glowStyles.glowCardLight} max-w-3xl mx-auto`}
          >
            <div className="relative w-full max-w-3xl mx-auto h-75 md:h-100 rounded-2xl mb-8 md:mb-12 z-10">
              <Image
                src="/images/offers/shooting-experience-image.webp"
                alt="Free Fishing Charter"
                fill
                className="object-cover rounded-2xl shadow-md"
              />
              <div className="absolute -bottom-16 md:-bottom-20 left-1/2 -translate-x-1/2 bg-white w-[90%] max-w-xl rounded-xl p-4 md:p-6">
                <h3 className="text-lg md:text-xl text-center">
                  ADD THE ULTIMATE AOAP EXPERIENCE
                </h3>
                <h4
                  className={`text-lg md:text-xl text-center ${Styles.brandOrange200Text}`}
                >
                  Premium 3-Gun Shooting Adventure{" "}
                </h4>
                <p className="text-xs md:text-sm text-center">
                  Take your AOAP stay to the next level with our guided 3-Gun
                  Shooting Experience featuring pistol, shotgun, and rifle
                  platforms. All firearms, ammo, safety gear, certified
                  instructors, and targets are included - just show up and
                  shoot.
                </p>
              </div>
            </div>
          </div>

          {/* Callout Box */}
          <div
            className="w-full max-w-4xl mx-auto rounded-xl border px-4 py-4 md:px-8 md:py-5 mt-30"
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
                className="w-7 h-7 md:w-8 md:h-8 shrink-0 mt-0.5"
                unoptimized
              />
              <p
                className="text-sm md:text-base font-medium leading-relaxed"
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
                You aren&apos;t just booking a vacation—you are claiming an
                experience you&apos;ll talk about for years.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShootingHighlights;
