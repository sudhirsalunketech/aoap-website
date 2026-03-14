"use client";

import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
import { Syne } from "next/font/google";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

type HeroHeaderV2Props = {
  /** Background image URL for the hero section */
  bgImage: string;
  /** Text displayed in the vector/brush stroke badge */
  vectorText?: string;
  /** Main heading text */
  heading?: string;
  /** Description text below the heading */
  description?: string;
  /** CTA button text (defaults to "Book My Experience") */
  bookingCTAText?: string;
  /** CTA button link URL */
  bookingCTALink?: string;
  /** When false, sticky header shows booking widget instead of nav links. Omit or true = nav links on sticky (default). */
  stickyShowsNavLinks?: boolean;
};

/**
 * HeroHeaderV2 - Complete hero header with navbar
 *
 * A V2 replacement for HeroHeader that uses MainNavbarV2.
 * Renders a full hero section with:
 * - MainNavbarV2 (handles sticky navbar, booking widgets, etc.)
 * - Hero background image
 * - Green content card with vectorText, heading, and description
 *
 * Usage:
 * ```tsx
 * <HeroHeaderV2
 *   bgImage="/images/group-booking-image.webp"
 *   vectorText="About Us"
 *   heading="Where Adventure Meets Unforgettable Experiences"
 *   description="More than just a destination..."
 *   bookingCTAText="Book My Experience"
 *   bookingCTALink="https://example.com"
 * />
 * ```
 */
export default function HeroHeaderV2({
  bgImage,
  vectorText,
  heading,
  description,
  bookingCTAText,
  bookingCTALink,
  stickyShowsNavLinks,
}: HeroHeaderV2Props) {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen, isMobile]);

  const vectorWords = vectorText?.split(" ") ?? [];
  const vectorFirstWord = vectorWords[0] ?? "";
  const vectorRest = vectorWords.slice(1).join(" ");

  return (
    <div className="relative w-full bg-white">
      {/* Mobile Sidebar - V2 drawer */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* ================= NAVBAR V2 ================= */}
      <MainNavbarV2
        stickyShowsNavLinks={stickyShowsNavLinks}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* ================= HERO SECTION ================= */}
      {/* pt-[90px] reduces effective content height, positioning green card higher (visible on load) */}
      <section
        className={`h-[50vh] min-h-[60vh] w-full pt-[90px] md:h-[60vh] z-10 ${
          heading || description
            ? "mb-[200px] md:mb-[180px]"
            : "mb-[120px] md:mb-[100px]"
        }`}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div
          className={`absolute left-1/2 z-10 w-full sm:w-[92%] max-w-[900px] -translate-x-1/2 ${
            heading || description
              ? "bottom-[-160px] sm:bottom-[-110px] md:bottom-[-130px]"
              : "bottom-[-80px] sm:bottom-[-60px] md:bottom-[-70px]"
          }`}
        >
          {/* Top border - positioned to overlap green card top edge */}
          <div className="relative w-full h-[30px] sm:h-[40px]">
            <Image
              src="/images/hero-header-images/top-grunge-border.png"
              alt="top border"
              fill
              className="object-fill"
            />
          </div>

          {/* Green card content */}
          <div
            className={`relative flex flex-col items-center justify-center bg-[var(--accent-green)] px-6 text-center bg-cover bg-center bg-no-repeat -mt-[1px] ${
              heading || description ? "py-10 md:h-[200px]" : "py-6"
            }`}
            style={{ backgroundImage: `url(/images/about-us-bg.png)` }}
          >
            {vectorText && (
              <div
                className={`relative mx-auto w-fit ${heading || description ? "mb-3" : ""}`}
              >
                <Image
                  src="/images/hero-header-images/vector.png"
                  alt="brush stroke"
                  width={330}
                  height={120}
                  className="w-fit object-contain"
                />

                <span
                  className={`${syne.className} absolute inset-0 flex items-center justify-center text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white whitespace-nowrap`}
                >
                  {vectorText}
                </span>
              </div>
            )}

            {heading && (
              <p className="mx-auto mb-4 mt-2 max-w-[600px] text-2xl text-white left-label">
                {heading}
              </p>
            )}

            {description && (
              <p className="mx-auto max-w-[600px] text-sm text-white/85">
                {description}
              </p>
            )}
          </div>

          {/* Bottom border - positioned to overlap green card bottom edge */}
          <div className="relative w-full h-[30px] sm:h-[45px] -mt-[1px]">
            <Image
              src="/images/hero-header-images/grunge-border-bottom.png"
              alt="bottom border"
              fill
              className="object-fill"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
