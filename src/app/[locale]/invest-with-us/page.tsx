"use client";

import Image from "next/image";
import { Syne } from "next/font/google";
import React from "react";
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

  return (
    <div className="relative w-full bg-white">
      {/* NAVBAR */}
      <div className="fixed left-0 right-0 top-0 z-[999]">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
        />
      </div>

      {/* HERO */}
<section className="relative mb-[260px] md:mb-[220px] h-[85vh] min-h-[650px] w-full pt-[90px]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2">
          {/* content unchanged */}
        </div>
      </section>
    </div>
  );
}
