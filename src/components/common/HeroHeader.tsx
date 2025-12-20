"use client";

import Image from "next/image";
import { Syne } from "next/font/google";
import React, { useEffect, useState } from "react";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

type HeroHeaderProps = {
  bgImage: string;
  vectorText: string;
  heading: string;
  description: string;
};

export default function HeroHeader({
  bgImage,
  vectorText,
  heading,
  description,
}: HeroHeaderProps) {
  const isMobile = useMobile();
  const [showNavbar, setShowNavbar] = useState(true);

  /* =======================
     NAVBAR SCROLL BEHAVIOR
  ======================= */
  useEffect(() => {
    let lastY = 0;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowNavbar(window.scrollY < lastY);
          lastY = window.scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative w-full bg-white">
      {/* ================= NAVBAR ================= */}
      <div
        className={`fixed left-0 right-0 top-0 z-[999] transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
        />
      </div>

      {/* ================= HERO ================= */}
      <section className="relative mb-[220px] md:mb-[180px] h-[65vh] min-h-[480px] w-full pt-[90px] md:h-[90vh]">
        {/* Dynamic background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
          aria-hidden
></div>
          <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }} >
          <div className="absolute inset-0 bg-black/30" />
        </div>


        <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2">
          <Image
            src="/images/hero-header-images/top-grunge-border.png"
            alt="top border"
            width={1600}
            height={40}
            className="block h-[40px] w-full object-cover"
          />

          <div className="relative w-full bg-[#2E4A38] px-6 py-10 text-center">
            {/* Vector Heading */}
            <div className="relative mx-auto mb-3 w-fit">
              <Image
                src="/images/hero-header-images/vector.png"
                alt="Brush"
                width={660}
                height={120}
                className="w-[260px] sm:w-[300px] md:w-[330px] object-contain"
              />

              <span
                className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white`}
              >
                {vectorText}
              </span>
            </div>

            {/* Heading */}
            <h2 className="mb-4 mt-2 text-[20px] sm:text-[22px] md:text-[26px] font-semibold text-white">
              {heading}
            </h2>

            {/* Description */}
            <p className="mx-auto max-w-[780px] text-[13px] sm:text-[14px] md:text-[15px] leading-[1.7] text-white/85">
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
      </section>
    </div>
  );
}
