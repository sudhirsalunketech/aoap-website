"use client";

import Image from "next/image";
import { Syne } from "next/font/google";
import React from "react";
import MainNavbarV2 from "./MainNavbarV2";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

type HeroHeaderSectionV2Props = {
  /** Background image URL */
  bgImage: string;
  /** Heading text displayed in the hero section */
  heading: string;
  /** Optional children to render below the hero (e.g., white card content) */
  children?: React.ReactNode;
  /** Additional CSS classes for the hero section */
  className?: string;
};

/**
 * HeroHeaderSectionV2 - Clean hero section component
 *
 * Works with MainNavbarV2 to provide a complete header experience.
 * Just handles the hero visuals: background image, heading, bottom border.
 *
 * Usage:
 * ```tsx
 * <MainNavbarV2 />
 * <HeroHeaderSectionV2 bgImage="/images/hero.png" heading="Page Title">
 *   <div>Optional content card below hero</div>
 * </HeroHeaderSectionV2>
 * ```
 */
export default function HeroHeaderSectionV2({
  bgImage,
  heading,
  children,
  className = "",
}: HeroHeaderSectionV2Props) {
  return (
    <>
      <MainNavbarV2 />
      {/* ========================================
          HERO SECTION
          ======================================== */}
      <section
        className={`relative w-full min-h-[90vh] overflow-hidden -mt-[180px] ${className}`}
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImage}
            alt="Hero background"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />
        </div>

        {/* Hero Headline */}
        <div className="absolute top-[45vh] left-1/2 -translate-x-1/2 z-20 text-center px-6">
          <Image
            src="/icons/home-heading-bg.svg"
            alt="brush stroke"
            width={330}
            height={120}
            className="absolute left-0 bottom-0 object-contain"
          />
          <span
            className={`${syne.className} relative z-10 px-6 py-2 text-[24px] sm:text-[30px] md:text-[36px] text-white whitespace-nowrap`}
          >
            {heading}
          </span>
        </div>

        {/* Bottom Border */}
        <Image
          src="/icons/spikes-border-bottom-white.svg"
          width={100}
          height={100}
          alt="border"
          className="absolute bottom-0 left-0 w-full pointer-events-none select-none z-10"
        />
      </section>

      {/* ========================================
          CHILDREN (rendered below hero, overlapping)
          ======================================== */}
      {children && (
        <div className="w-full flex justify-center relative z-20">
          {children}
        </div>
      )}
    </>
  );
}
