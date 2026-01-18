"use client";

import Image from "next/image";
import { Syne } from "next/font/google";
import React, { useEffect, useRef, useState } from "react";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import MobileBookingWidget from "@/components/ui/MobileBookingWidget";
import BookingAvailabilityWidget from "@/components/common/BookingAvailabilityWidget";
import styles from "@/components/ui/styles/MainNavBar.module.scss";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

type HeroHeaderProps = {
  bgImage: string;
  vectorText?: string;
  heading?: string;
  description?: string;
  bookingCTAText?: string;
  bookingCTALink?: string;
  children?: React.ReactNode;
};

export default function HeroHeader({
  bgImage,
  vectorText,
  heading,
  description,
  bookingCTAText,
  bookingCTALink,
  children,
}: HeroHeaderProps) {
  const isMobile = useMobile();
  const [showNavbar, setShowNavbar] = useState(true);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);

  // Scroll detection for hiding/showing navbar on scroll direction
  useEffect(() => {
    let lastY = 0;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowNavbar(window.scrollY < lastY || window.scrollY < 100);
          lastY = window.scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll detection for sticky header - trigger when hero section is about to disappear
  useEffect(() => {
    if (typeof window === "undefined" || isMobile) return;

    const handleScroll = () => {
      if (!heroSectionRef.current) return;

      const rect = heroSectionRef.current.getBoundingClientRect();
      // Trigger sticky header when hero section bottom is near the top of viewport
      const hasScrolledPast = rect.bottom <= 100;
      setIsScrolledPastHero(hasScrolledPast);
    };

    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    handleScroll(); // Check immediately

    return () => window.removeEventListener("scroll", throttledHandleScroll);
  }, [isMobile]);

  return (
    <div className="relative w-full bg-white">
      {/* ================= NAVBAR (includes AnnouncementBar) ================= */}
      <div
        className={`fixed left-0 right-0 top-0 z-[999] transition-transform duration-300 ${
          showNavbar || isScrolledPastHero
            ? "translate-y-0"
            : "-translate-y-full"
        }`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{
            text: bookingCTAText || "Book My Experience",
            bgColor: "#F5A039",
            onClick: bookingCTALink
              ? () => {
                  window.open(bookingCTALink, "_blank", "noopener,noreferrer");
                }
              : undefined,
          }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={isScrolledPastHero}
          showBookingWidget={true}
        />
      </div>

      {/* HERO SECTION */}
      <section
        ref={heroSectionRef}
        className={`relative mb-[220px] md:mb-[180px] h-[65vh] min-h-[480px] w-full pt-[90px] md:h-[90vh] z-10`}
      >
        {/* Background image */}

        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* ================= FLOATING BOOKING WIDGET (inside hero, scrolls with it) ================= */}
        {!isMobile && (
          <div className="absolute top-[100px] left-0 right-0 flex justify-center z-20">
            <div
              className={`shadow-2xl flex items-center justify-between ${styles.floatingBookingWidget}`}
            >
              <BookingAvailabilityWidget isMobile={false} />
            </div>
          </div>
        )}
        {/* Mobile booking widget */}
        {isMobile && (
          <div className="absolute left-1/2 -translate-x-1/2 top-[65%] z-30 w-[95%]">
            <MobileBookingWidget />
          </div>
        )}

        {/* Content - Either custom children or default green card */}
        {children ? (
          <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2">
            {children}
          </div>
        ) : (
          <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2">
            <Image
              src="/images/hero-header-images/top-grunge-border.png"
              alt="top border"
              width={1600}
              height={40}
              className="block h-[40px] w-full object-cover"
            />

            <div
              className="relative w-full bg-[#2E4A38]/100 px-6 py-10 text-center bg-cover  bg-center bg-no-repeat"
              style={{ backgroundImage: `url(/images/about-us-bg.png)` }}
            >
              {/* Vector Heading */}
              <div className="relative mx-auto mb-3 w-fit">
                <Image
                  src="/images/hero-header-images/vector.png"
                  alt="brush stroke"
                  width={330}
                  height={120}
                  className="w-[260px] sm:w-[300px] md:w-[330px] object-contain"
                />

                <span
                  className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white whitespace-nowrap`}
                >
                  {vectorText}
                </span>
              </div>

              {/* Heading */}
              <p className="mb-4 mt-2 text-2xl text-white">{heading}</p>

              {/* Description */}
              <p className="mx-auto max-w-[600px] text-sm text-white/85">
                {description}
              </p>
            </div>

            <Image
              src="/images/hero-header-images/grunge-border-bottom.png"
              alt="bottom border"
              width={1600}
              height={45}
              className="block h-[45px] w-full object-cover"
            />
          </div>
        )}
      </section>
    </div>
  );
}
