import { useMobile } from "@/hooks/useMobile";
import { Syne } from "next/font/google";
import Image from "next/image";
import React from "react";

import BookingAvailabilityWidget from "../common/BookingAvailabilityWidget";
import AnnouncementBar from "../ui/AnnouncementBar";
import MainNavBar from "../ui/MainNavBar";

import homepageStyles from "../ui/styles/AoapHomepage.module.scss";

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

  return (
    <>
      {/* ================= UTILITY BAR ================= */}
      <AnnouncementBar isMobile={false} />

      {/* ================= NAVBAR ================= */}
      <div className="fixed top-[40px] left-0 right-0 z-[100]">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "Book MY Experience", bgColor: "" }}
          onOpenMobileMenu={() => {}}
        />
      </div>

      {/* ================= HERO ================= */}
      <section className="relative w-full min-h-[90vh] overflow-hidden">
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

        {/* ================= FLOATING BOOKING BAR ================= */}
        {!isMobile && (
          <div className="absolute top-[28vh] left-0 right-0 flex justify-center px-6 z-50">
            {/* Added z-50 above to ensure calendar popups stay on top */}
            <div
              className={`
        ${homepageStyles.bookingWidgetContainer}
        ${homepageStyles.bookingWidgetContainerDesktop}
        mx-auto max-w-6xl
        bg-white rounded-full
        shadow-[0_20px_60px_rgba(0,0,0,0.35)]
        flex items-center
        px-6 py-4
      `}
            >
              <BookingAvailabilityWidget isMobile={isMobile} />
            </div>
          </div>
        )}

        {/* ================= HERO HEADLINE ================= */}
        <div className="absolute top-[55vh] left-1/2 -translate-x-1/2 z-20 text-center px-6">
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
