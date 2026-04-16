"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { CAMPSPOT_URL } from "@/constants/common";
import Image from "next/image";
import React from "react";

export default function OfferSection() {
  const CAMPSPOT__URL =
    CAMPSPOT_URL ||
    "https://www.campspot.com/book/americas-outdoor-adventure-park";
  return (
    <section className="w-full bg-white px-4 py-14 md:py-10 lg:py-0 lg:min-h-screen lg:flex lg:items-center">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-1 text-center">
        {/* ===== Stop Icon ===== */}
        <div className="flex flex-col items-center mb-3">
          <Image
            src="/images/offers/stop.gif"
            alt="Stop"
            width={56}
            height={56}
            className="h-14 w-14 object-contain lg:h-16 lg:w-16"
          />
          <h2 className="mt-2 text-4xl font-semibold text-[var(--brand-black)] md:text-5xl lg:text-5xl lg:leading-tight">
            Stop
          </h2>
        </div>

        {/* ===== Heading ===== */}
        <p className="mb-3 max-w-5xl px-2 text-3xl font-semibold leading-tight md:text-4xl lg:mb-2 lg:text-3xl">
          <span className="text-[var(--brand-orange)]">
            Two reasons you need to
          </span>{" "}
          <span className="text-[var(--brand-black)]">
            {" "}
            book in the next 48 hours.
          </span>
        </p>

        {/* ===== Subtitle ===== */}
        <p className="mx-auto mb-4 max-w-5xl px-2 text-sm leading-relaxed text-[var(--brand-black)] md:text-base lg:mb-8 lg:text-lg">
          We want to keep every trip special, high-end, and high-quality.
          Because of that, we cannot offer this <br /> $1,000 bonus to everyone.
        </p>

        {/* ===== Two Reason Cards ===== */}
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {/* Card 1 */}
          <div className="mx-auto flex w-full flex-col items-center justify-center">
            {/* Icon outside card */}
            <div className="flex h-14 w-14 items-center justify-center lg:h-12 lg:w-12">
              <Image
                src="/images/offers/offer-clock.png"
                alt="Clock Icon"
                height={32}
                width={32}
                className="h-12 w-12 object-contain lg:h-12 lg:w-12"
              />
            </div>
            {/* Content Card */}
            <div className="flex h-full w-full flex-1 flex-col justify-center rounded-lg bg-[var(--light-orange-200)] px-4 py-6 text-left lg:px-6">
              <p className="mb-2 text-center text-xl font-bold leading-normal text-black">
                The 30&#8211;Booking Limit
              </p>
              <p className="mx-auto max-w-md text-center text-sm leading-relaxed md:text-base">
                We are only giving away 30 of these Free Shooting Range
                Experiences. Once the 30th spot is taken, this $1,000 gift
                disappears from our website forever.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="mx-auto flex w-full flex-col items-center justify-center">
            {/* Icon outside card */}
            <div className="flex h-14 w-14 items-center justify-center lg:h-12 lg:w-12">
              <Image
                src="/images/offers/increase-dollar.png"
                alt="Dollar Increase Icon"
                height={32}
                width={32}
                className="h-12 w-12 object-contain lg:h-12 lg:w-12"
              />
            </div>
            {/* Content Card */}
            <div className="flex h-full w-full flex-1 flex-col justify-center rounded-lg bg-[var(--light-orange-200)] px-4 py-6 text-left lg:px-6">
              <p className="mb-2 text-center text-xl font-bold leading-normal text-black">
                A $1,000 Experience. Completely Free
              </p>
              <p className="mx-auto max-w-md text-center text-sm leading-relaxed md:text-base">
                Book a 4-night stay and we&apos;ll throw in the entire
                3&#8209;Gun Shooting Experience at no extra charge &#8209; guns,
                ammo, instructor, and all. That&apos;s a $1,000 bonus added to
                your stay just for booking. But only for the next 30 guests who
                claim it.
              </p>
            </div>
          </div>
        </div>

        {/* ===== Booking CTA Row ===== */}
        <div className="mt-8 flex flex-col items-center pb-4 lg:mt-10">
          <p className="max-w-3xl text-sm font-semibold leading-relaxed text-[var(--brand-black)] md:text-base lg:text-lg">
            If you book today, you lock in the lower price and get the $1,000
            shooting range experience for free.”
          </p>

          <div className="mt-6 flex flex-col items-center gap-3">
            <CTAButtonV2
              text="Claim My $1,000 Free Range Experience"
              variant="orange"
              className="!text-base"
              onClick={() =>
                window.open(CAMPSPOT__URL, "_blank", "noopener,noreferrer")
              }
            />
            <p className="text-base font-semibold text-[var(--brand-black)] md:text-lg">
              <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="home-heading-bg"
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">
                  Just use code &apos;BANG&apos; at checkout
                </span>
              </span>
            </p>
          </div>
        </div>

        {/* ===== Bottom Strip ===== */}
      </div>
    </section>
  );
}
