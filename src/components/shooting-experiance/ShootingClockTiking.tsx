"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import Image from "next/image";
import React from "react";

const CAMPSPOT_URL =
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

const handleBookNow = () => {
  if (typeof window !== "undefined") {
    window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
  }
};

const topoStyle = {
  backgroundImage: "url('/images/svg/itineraries/lines.svg')",
  backgroundRepeat: "repeat",
  backgroundSize: "400px 320px",
} as const;

const smokeGlowInner = {
  background:
    "radial-gradient(ellipse at center, rgba(255,140,50,0.55) 0%, rgba(255,100,20,0.25) 50%, transparent 80%)",
} as const;

const smokeGlowOuter = {
  background:
    "radial-gradient(ellipse at center, rgba(255,180,80,0.4) 0%, rgba(255,120,30,0.15) 60%, transparent 100%)",
  animationDelay: "0.5s",
} as const;

const ShootingClockTiking: React.FC = () => {
  return (
    <section className="w-full pt-20">
      <div className="relative mx-auto max-w-sm md:max-w-2xl lg:max-w-5xl rounded-2xl overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{ backgroundColor: "var(--accent-green)" }}
        />

        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={topoStyle}
        />

        <div className="relative z-20 text-center text-white flex flex-col items-center gap-6 px-6 md:px-12 lg:px-20 py-20 md:py-16">
          <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
            <Image
              src="/images/ticking-clock.gif"
              alt="Clock"
              width={48}
              height={48}
              className="w-12 h-12 md:w-16 md:h-16"
            />
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold leading-tight">
            The clock is ticking.
          </h2>
          <p>
            Between our 10% price increase and our 30-booking limit, these spots
            are filling up fast. Once the 30th spot is gone, the $1,000 shooting
            range experience goes back to full price.
          </p>
          <p className="text-base md:text-base 2xl:text-base leading-relaxed opacity-90 max-w-3xl">
            Secure your cabin, grab your 4 free tickets to the shooting range,
            and get ready for shot of a lifetime.”
          </p>

          <div className="relative z-10">
            <CTAButtonV2
              text="Claim My $1,000 Free Range Experience"
              variant="orange"
              onClick={handleBookNow}
            />
          </div>
          <p className="mt-2 text-base md:text-lg font-semibold text-white">
            <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
              <Image
                src="/icons/home-heading-bg.svg"
                alt=""
                fill
                className="object-contain"
                aria-hidden="true"
              />
              <span className="relative z-10 whitespace-nowrap">
                Just use code &apos;BANG &apos; at checkout
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ShootingClockTiking;
