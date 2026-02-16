"use client";

import Image from "next/image";
import React from "react";
import CTAButtonV2 from "@/components/common/CTAButtonV2";

export default function OfferSection() {
  return (
    <section className="w-full bg-white py-14 md:py-10 px-4">
      <div className="max-w-[850px] mx-auto text-center">
        {/* ===== Stop Icon ===== */}
        <div className="flex flex-col items-center mb-5">
          <Image
            src="/images/offers/stop-icon-offer.png"
            alt="Stop"
            width={56}
            height={56}
            className="w-14 h-14 object-contain"
          />
          <p className="text-[#F5A623] font-semibold text-lg mt-2">Stop</p>
        </div>

        {/* ===== Heading ===== */}
        <h2 className="text-xl sm:text-2xl md:text-[28px] font-medium text-[#2F2F2F] leading-snug mb-3 px-2">
          Two reasons you need to <span className="font-bold">book</span> in the
          next <span className="font-bold">48 hours</span>.
        </h2>

        {/* ===== Subtitle ===== */}
        <p className="text-xs sm:text-sm text-[#777] max-w-[520px] mx-auto mb-10 leading-relaxed px-2">
          We want to keep every trip special, high-end, and high-quality.
          Because of that, we cannot offer this $1,000 bonus to everyone.
        </p>

        {/* ===== Two Reason Cards ===== */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="flex items-start gap-4">
            {/* Icon outside card */}
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-white shrink-0 shadow-sm">
              <Image
                src="/images/offers/offer-clock.png"
                alt="Clock Icon"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            {/* Content Card */}
            <div className="bg-[#FFEBD2] px-4 py-2 rounded-md text-left flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-semibold text-black mb-2">
                The 30&#8211;Booking Limit
              </h3>
              <p className="text-sm text-gray-800 leading-relaxed">
                We are only giving away 30 of these Free Fishing Charters. Once
                the 30th spot is taken, this $1,000 gift disappears from our
                website forever.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex items-start gap-4">
            {/* Icon outside card */}
            <div className="flex items-center  justify-center w-14 h-14 rounded-full bg-white shrink-0 shadow-sm">
              <Image
                src="/images/offers/increase-dollar.png"
                alt="Dollar Increase Icon"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            {/* Content Card */}
            <div className="bg-[#FFEBD2] px-4 py-5 rounded-md text-left flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-semibold text-black mb-2">
                The 10% Price Increase
              </h3>
              <p className="text-sm text-gray-800 leading-relaxed">
                Our resort rates are officially increasing by 10% on May 1st.
              </p>
            </div>
          </div>
        </div>

        {/* ===== Bottom Strip ===== */}

        <div className="relative mt-15 mx-auto max-w-5xl">
          {/* ===== Top Border ===== */}
          <Image
            src="/images/offers/brown-top-border.png"
            alt=""
            width={1600}
            height={80}
            className="w-full h-auto"
          />

          {/* ===== Brown Content Wrapper ===== */}
          <div className="relative overflow-hidden">
            {/* Base Brown Background */}
            <div className="absolute inset-0 bg-[#8C6B57] z-0" />

            {/* Topographic Texture */}
            <div
              className="absolute inset-0 opacity-20 z-0"
              style={{
                backgroundImage: "url('/images/svg/itineraries/lines.svg')",
                backgroundRepeat: "repeat",
                backgroundSize: "580px 460px",
              }}
            />

            {/* Content */}
            <div className="relative z-20 text-center text-white px-6 py-10 md:py-12 flex flex-col items-center gap-6">
              <p className="text-sm md:text-base font-bold max-w-3xl leading-relaxed">
                If you book today, you lock in the lower price AND get the
                $1,000 fishing trip for free.
              </p>

              <CTAButtonV2
                text="Secure my spot & Save 10%"
                variant="orange"
                onClick={() =>
                  window.open(
                    "https://www.campspot.com/book/americas-outdoor-adventure-park",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              />
            </div>
          </div>

          {/* ===== Bottom Border ===== */}
          <Image
            src="/images/offers/brown-bottom-border.png"
            alt=""
            width={1600}
            height={80}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
