"use client";

import { Syne } from "next/font/google";
import Image from "next/image";
import React from "react";
import MainNavbarV2 from "./MainNavbarV2";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

type HeroHeaderSectionV2Props = {
  bgImage: string;
  heading: string;
  children?: React.ReactNode;
  className?: string;
  onOpenMobileMenu?: () => void;
};

export default function HeroHeaderSectionV2({
  bgImage,
  heading,
  children,
  className = "",
  onOpenMobileMenu,
}: HeroHeaderSectionV2Props) {
  return (
    <>
      <MainNavbarV2 onOpenMobileMenu={onOpenMobileMenu} />
      <section
        className={`relative w-full min-h-[80vh] md:min-h-[90vh] overflow-hidden -mt-[180px] ${className}`}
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

        {/* Hero Headline - Responsive Position and Sizing */}
        <div className="absolute top-[55vh] md:top-[45vh] left-1/2 -translate-x-1/2 z-20 text-center px-6 w-full flex justify-center">
          <div className="relative inline-block">
            <Image
              src="/icons/home-heading-bg.svg"
              alt="brush stroke"
              width={330}
              height={120}
              // Scaled down for mobile (260px) to match smaller text
              className="
  absolute 
  left-1/2 -translate-x-1/2 
  bottom-[-5px] md:top-1/2 
  md:-translate-y-1/2
  object-contain 
  w-[260px] md:w-[330px] 
  max-w-none
"
            />
            <span
              className={`${syne.className} relative z-10 block text-[20px] sm:text-[30px] md:text-[36px] text-white whitespace-normal md:whitespace-nowrap uppercase tracking-tight whitespace-break-spaces`}
            >
              {heading}
            </span>
          </div>
        </div>

        {/* Bottom Border */}
        <Image
          src="/icons/spikes-border-bottom-white.svg"
          width={100}
          height={100}
          alt="border"
          className="absolute md:bottom-0 -bottom-1 left-0 w-full pointer-events-none select-none z-10"
        />
      </section>

      {children && (
        <div className="w-full flex justify-center relative z-20">
          {children}
        </div>
      )}
    </>
  );
}
