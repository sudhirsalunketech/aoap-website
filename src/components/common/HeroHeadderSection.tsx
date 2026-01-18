import { useMobile } from "@/hooks/useMobile";
import { Syne } from "next/font/google";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

import BookingAvailabilityWidget from "../common/BookingAvailabilityWidget";
import MainNavBar from "../ui/MainNavBar";
import styles from "../ui/styles/MainNavBar.module.scss";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

type HeroHeaderProps = {
  bgImage: string;
  heading: string;
  children?: React.ReactNode;
};

const HeroHeadderSection = ({
  bgImage,
  heading,
  children,
}: HeroHeaderProps) => {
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
    <>
      {/* ================= NAVBAR (includes AnnouncementBar) ================= */}
      <div
        className={`fixed left-0 right-0 top-0 z-[100] transition-transform duration-300 ${
          showNavbar || isScrolledPastHero
            ? "translate-y-0"
            : "-translate-y-full"
        }`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "Book My Experience", bgColor: "#F5A039" }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={isScrolledPastHero}
          showBookingWidget={true}
        />
      </div>

      {/* ================= HERO ================= */}
      <section
        ref={heroSectionRef}
        className="relative w-full min-h-[90vh] overflow-hidden z-10"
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

        {/* ================= HERO HEADLINE ================= */}
        <div
          className={`absolute ${children ? "top-[38vh]" : "top-[35vh]"} left-1/2 -translate-x-1/2 z-20 text-center px-6`}
        >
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

        {/* ================= BOTTOM BORDER ================= */}
        <Image
          src="/icons/spikes-border-bottom-white.svg"
          width={100}
          height={100}
          alt="border"
          className="absolute bottom-0 left-0 w-full pointer-events-none select-none z-10"
        />
      </section>

      {/* ================= CHILDREN ================= */}
      <div className="w-full">{children}</div>
    </>
  );
};

export default HeroHeadderSection;
