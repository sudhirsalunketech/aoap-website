"use client";

import Image from "next/image";
import React from "react";
import CTAButtonV2 from "@/components/common/CTAButtonV2";

export default function OfferSection() {
  return (
    <section className="w-full bg-white py-14 md:py-4 px-4">
      <div className="max-w-[850px] mx-auto text-center">
        {/* ===== Stop Icon ===== */}
        <div className="flex flex-col items-center mb-3">
          <Image
            src="/images/offers/stop.gif"
            alt="Stop"
            width={56}
            height={56}
            className="w-18 h-18 object-contain"
          />
          <h2 className="text-[var(--brand-black)] !font-semibold text-3xl mt-2">
            Stop
          </h2>
        </div>

        {/* ===== Heading ===== */}
        <p className="text-2xl md:text-3xl font-semibold mb-3 px-2">
          <span className="text-[var(--brand-orange)]">
            Two reasons you need to
          </span>{" "}
          <span className="text-[var(--brand-black)]">book</span> in the next 48
          hours.
        </p>

        {/* ===== Subtitle ===== */}
        <p className="text-sm mx-auto mb-4 text-[var(--brand-black)] px-2">
          We want to keep every trip special, high-end, and high-quality.
          Because of that, we cannot offer this <br /> $1,000 bonus to everyone.
        </p>

        {/* ===== Two Reason Cards ===== */}
        <div className="max-w-6xl mx-auto grid grid-cols-2 gap-2 md:gap-6">
          {/* Card 1 */}
          <div className="flex flex-col justify-center items-center">
            {/* Icon outside card */}
            <div className="flex items-center justify-center w-14 h-14">
              <Image
                src="/images/offers/offer-clock.png"
                alt="Clock Icon"
                height={32}
                width={32}
                className="object-contain w-12 h-12"
              />
            </div>
            {/* Content Card */}
            <div className="bg-[var(--light-orange-200)] py-6 px-2 md:px-20 rounded-md text-left flex-1 flex flex-col">
              <p className="text-md !font-bold text-center text-black mb-2">
                The 30&#8211;Booking Limit
              </p>
              <p className="text-base md:text-sm text-center">
                We are only giving away 30 of these Free Fishing Charters. Once
                the 30th spot is taken, this $1,000 gift disappears from our
                website forever.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col justify-center items-center">
            {/* Icon outside card */}
            <div className="flex items-center justify-center w-14 h-14">
              <Image
                src="/images/offers/increase-dollar.png"
                alt="Dollar Increase Icon"
                height={32}
                width={32}
                className="object-contain w-12 h-12"
              />
            </div>
            {/* Content Card */}
            <div className="bg-[var(--light-orange-200)] flex py-6 px-2 md:px-20 rounded-md text-left flex-1 flex flex-col">
              <p className="text-md !font-bold text-center text-black mb-2">
                The 10% Price Increase
              </p>
              <p className="text-base md:text-sm text-center">
                Our resort rates are officially increasing by 10% on May 1st.
              </p>
            </div>
          </div>
        </div>

        {/* ===== Booking CTA Row ===== */}
        <div className="mt-8 flex flex-col items-center gap-4 pb-4">
          <p className="text-sm md:text-base font-semibold text-[var(--brand-black)]">
            If you book today, you lock in the lower price AND get the $1,000
            fishing trip for free.
          </p>
          <CTAButtonV2
            text="Secure my Spot & Save 10%"
            variant="orange"
            className="!text-sm"
            onClick={() =>
              window.open(
                "https://www.campspot.com/book/americas-outdoor-adventure-park",
                "_blank",
                "noopener,noreferrer"
              )
            }
          />
        </div>

        {/* ===== Bottom Strip ===== */}
      </div>
    </section>
  );
}
