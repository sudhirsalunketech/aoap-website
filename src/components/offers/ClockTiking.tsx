"use client";

import React from "react";
import Image from "next/image";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";

const ClockTiking: React.FC = () => {
  return (
    <section className="w-full py-20">
      <div className="relative mx-auto max-w-4xl">
        {/* Solid base color */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: "#8C6B57",
            zIndex: 0,
          }}
        />

        {/* Topographic lines texture (same as newsletter) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "url('/images/svg/itineraries/lines.svg')",
            backgroundRepeat: "repeat",
            backgroundSize: "580px 460px",
          }}
        />

        {/* Top jagged border sitting just outside the content area */}
        <div className="absolute left-0 -top-8 md:-top-10 w-full pointer-events-none select-none z-[1]">
          <Image
            src="/images/offers/ticking-clock-top.png"
            alt=""
            width={1600}
            height={80}
            className="w-full h-auto"
          />
        </div>

        {/* Bottom jagged border sitting just outside the content area */}
        <div className="absolute left-0 -bottom-8 md:-bottom-10 w-full pointer-events-none select-none z-[1]">
          <Image
            src="/images/offers/ticking-clock-bottom.png"
            alt=""
            width={1600}
            height={80}
            className="w-full h-auto"
          />
        </div>

        {/* Content (extra padding so borders don't overlap text) */}
        <div className="relative py-4 z-10 text-center text-white flex flex-col items-center gap-4">
          {/* Clock icon */}
          <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center mb-1">
            <Image
              src="/images/ticking-clock.gif"
              alt="Clock"
              width={32}
              height={32}
              className="w-16 h-16"
            />
          </div>

          {/* Heading */}
          <h2 className="text-3xl">The clock is ticking.</h2>

          {/* Body copy */}
          <p className="max-w-3xl text-sm md:text-base opacity-90">
            Between our 10% price increase and our 30-booking limit, these spots
            are filling up fast. Once the 30th spot is gone, the $1,000 fishing
            trip goes back to full price.
          </p>
          <p className="max-w-3xl text-sm md:text-base opacity-90">
            Secure your cabin, grab your 4 free tickets to the lake, and get
            ready for the hunt of a lifetime.
          </p>

          {/* CTA button */}
          <div className="mt-4">
            <CTAButtonV2
              text="Claim 1 Of The 30 Free Charters Now"
              variant="orange"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.open(
                    "https://www.campspot.com/book/americas-outdoor-adventure-park",
                    "_blank",
                    "noopener,noreferrer"
                  );
                }
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClockTiking;
