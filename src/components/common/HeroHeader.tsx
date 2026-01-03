"use client";

<<<<<<< HEAD
import Image from "next/image";
import { Syne } from "next/font/google";
<<<<<<< HEAD
import React from "react";

=======
import React, { useEffect, useState } from "react";
>>>>>>> origin/feat/aoap-webportal-1.1
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
=======
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import { Syne } from "next/font/google";
import Image from "next/image";
import React, { useEffect, useState } from "react";
>>>>>>> origin/feat/aoap-webportal-1.1

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

<<<<<<< HEAD
<<<<<<< HEAD
interface HeroHeaderProps {
=======
type HeroHeaderProps = {
>>>>>>> origin/feat/aoap-webportal-1.1
=======
type HeroHeaderProps = {
>>>>>>> origin/feat/aoap-webportal-1.1
  bgImage: string;
  vectorText: string;
  heading: string;
  description: string;
<<<<<<< HEAD
<<<<<<< HEAD
}
=======
};
>>>>>>> origin/feat/aoap-webportal-1.1
=======
};
>>>>>>> origin/feat/aoap-webportal-1.1

export default function HeroHeader({
  bgImage,
  vectorText,
  heading,
  description,
}: HeroHeaderProps) {
  const isMobile = useMobile();
<<<<<<< HEAD
<<<<<<< HEAD

  return (
    <div className="relative w-full bg-white">
      <div className="fixed left-0 right-0 top-0 z-[999]">
=======
=======
>>>>>>> origin/feat/aoap-webportal-1.1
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
<<<<<<< HEAD
>>>>>>> origin/feat/aoap-webportal-1.1
=======
>>>>>>> origin/feat/aoap-webportal-1.1
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
        />
      </div>

<<<<<<< HEAD
<<<<<<< HEAD
      <section className="relative mb-[220px] md:mb-[180px] h-[65vh] min-h-[480px] w-full pt-[90px] md:h-[90vh]">
=======
      {/* HERO SECTION */}
      <section className="relative mb-[220px] md:mb-[180px] h-[65vh] min-h-[480px] w-full pt-[90px] md:h-[90vh]">
        {/* Background image */}
>>>>>>> origin/feat/aoap-webportal-1.1
=======
      {/* HERO SECTION */}
      <section className="relative mb-[220px] md:mb-[180px] h-[65vh] min-h-[480px] w-full pt-[90px] md:h-[90vh]">
        {/* Background image */}
>>>>>>> origin/feat/aoap-webportal-1.1
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

<<<<<<< HEAD
<<<<<<< HEAD
=======
        {/* Content */}
>>>>>>> origin/feat/aoap-webportal-1.1
=======
        {/* Content */}
>>>>>>> origin/feat/aoap-webportal-1.1
        <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2">
          <Image
            src="/images/hero-header-images/top-grunge-border.png"
            alt="top border"
            width={1600}
            height={40}
            className="block h-[40px] w-full object-cover"
          />

          <div className="relative w-full bg-[#2E4A38] px-6 py-10 text-center">
<<<<<<< HEAD
<<<<<<< HEAD
            <div className="relative mx-auto mb-3 w-fit">
              <Image
                src="/images/hero-header-images/vector.png"
                alt="Brush"
                width={660}
=======
=======
>>>>>>> origin/feat/aoap-webportal-1.1
            {/* Vector Heading */}
            <div className="relative mx-auto mb-3 w-fit">
              <Image
                src="/images/hero-header-images/vector.png"
                alt="brush stroke"
                width={330}
<<<<<<< HEAD
>>>>>>> origin/feat/aoap-webportal-1.1
=======
>>>>>>> origin/feat/aoap-webportal-1.1
                height={120}
                className="w-[260px] sm:w-[300px] md:w-[330px] object-contain"
              />

              <span
<<<<<<< HEAD
<<<<<<< HEAD
                className={`${syne.className} absolute inset-0 flex items-center justify-center text-center text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white`}
=======
                className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white`}
>>>>>>> origin/feat/aoap-webportal-1.1
=======
                className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white whitespace-nowrap`}
>>>>>>> origin/feat/aoap-webportal-1.1
              >
                {vectorText}
              </span>
            </div>

<<<<<<< HEAD
<<<<<<< HEAD
=======
            {/* Heading */}
>>>>>>> origin/feat/aoap-webportal-1.1
=======
            {/* Heading */}
>>>>>>> origin/feat/aoap-webportal-1.1
            <h2 className="mb-4 mt-2 text-[20px] sm:text-[22px] md:text-[26px] font-semibold text-white">
              {heading}
            </h2>

<<<<<<< HEAD
<<<<<<< HEAD
=======
            {/* Description */}
>>>>>>> origin/feat/aoap-webportal-1.1
=======
            {/* Description */}
>>>>>>> origin/feat/aoap-webportal-1.1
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
