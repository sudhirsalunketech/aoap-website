"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import Image from "next/image";
import React from "react";

export default function OfferSection() {
  return (
    <section className="w-full bg-white px-4 py-14 md:py-10 lg:py-0 lg:min-h-screen lg:flex lg:items-center">
      <div className="w-full max-w-[900px] lg:max-w-[1040px] mx-auto text-center flex flex-col items-center gap-[3px]">
        {/* ===== Stop Icon ===== */}
        <div className="flex flex-col items-center mb-3">
          <Image
            src="/images/offers/stop.gif"
            alt="Stop"
            width={56}
            height={56}
            className="w-14 h-14 lg:w-[70px] lg:h-[68px] object-contain"
          />
          <h2 className="text-[var(--brand-black)] !font-semibold text-[34px] md:text-[40px] lg:text-[42px] mt-2 lg:leading-[58px]">
            Stop
          </h2>
        </div>

        {/* ===== Heading ===== */}
        <p className="max-w-[910px] text-[28px] md:text-[34px] lg:text-[26px] font-semibold mb-3 lg:mb-2 px-2 leading-tight lg:leading-[42px]">
          <span className="text-[var(--brand-orange)]">
            Two reasons you need to
          </span>{" "}
          <span className="text-[var(--brand-black)]">
            {" "}
            book in the next 48 hours.
          </span>
        </p>

        {/* ===== Subtitle ===== */}
        <p className="max-w-[950px] text-[14px] md:text-[17px] lg:text-[18px] mx-auto mb-4 lg:mb-8 text-[var(--brand-black)] px-2 leading-[1.55] lg:leading-[27px]">
          We want to keep every trip special, high-end, and high-quality.
          Because of that, we cannot offer this <br /> $1,000 bonus to everyone.
        </p>

        {/* ===== Two Reason Cards ===== */}
        <div className="w-full max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {/* Card 1 */}
          <div className="w-full md:max-w-[510px] mx-auto flex flex-col justify-center items-center">
            {/* Icon outside card */}
            <div className="flex items-center justify-center w-14 h-14 lg:w-[50px] lg:h-[46px]">
              <Image
                src="/images/offers/offer-clock.png"
                alt="Clock Icon"
                height={32}
                width={32}
                className="object-contain w-12 h-12 lg:w-[50px] lg:h-[46px]"
              />
            </div>
            {/* Content Card */}
            <div className="w-full bg-[var(--light-orange-200)] py-6 lg:py-6 px-4 lg:px-[26px] rounded-[10px] text-left flex-1 flex flex-col justify-center">
              <p className="text-[18px] lg:text-[18px] !font-bold text-center text-black mb-2 leading-[27px]">
                The 30&#8211;Booking Limit
              </p>
              <p className="max-w-[327px] mx-auto text-[14px] md:text-[16px] lg:text-[16px] text-center leading-[24px]">
                We are only giving away 30 of these Free Fishing Charters. Once
                the 30th spot is taken, this $1,000 gift disappears from our
                website forever.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full md:max-w-[510px] mx-auto flex flex-col justify-center items-center">
            {/* Icon outside card */}
            <div className="flex items-center justify-center w-14 h-14 lg:w-[50px] lg:h-[46px]">
              <Image
                src="/images/offers/increase-dollar.png"
                alt="Dollar Increase Icon"
                height={32}
                width={32}
                className="object-contain w-12 h-12 lg:w-[50px] lg:h-[46px]"
              />
            </div>
            {/* Content Card */}
            <div className="w-full bg-[var(--light-orange-200)] flex py-6 lg:py-6 px-4 lg:px-[26px] rounded-[10px] text-left flex-1 flex flex-col justify-center">
              <p className="text-[18px] lg:text-[18px] !font-bold text-center text-black mb-2 leading-[27px]">
                Limited Time Offer For Grand Opening
              </p>
              <p className="max-w-[327px] mx-auto text-[14px] md:text-[16px] lg:text-[16px] text-center leading-[24px]">
                We are officially reopening our resort on April 1st. Once the
                ribbon is cut, this exclusive offer disappears forever. Book
                your stay now to lock in these historic rates!
              </p>
            </div>
          </div>
        </div>

        {/* ===== Booking CTA Row ===== */}
        <div className="mt-8 lg:mt-[38px] flex flex-col items-center pb-4">
          <p className="max-w-[759px] text-[14px] md:text-[17px] lg:text-[18px] font-semibold text-[var(--brand-black)] leading-[27px]">
            If you book today, you lock in the lower price and get the $1,000
            fishing trip for free.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3">
            <CTAButtonV2
              text="Claim my $1,000 Free Charter"
              variant="orange"
              className="!text-base"
              onClick={() =>
                window.open(
                  "https://www.campspot.com/book/americas-outdoor-adventure-park",
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            />
            {/* <p className="text-sm md:text-sm font-semibold text-[var(--brand-black)]">
              Just use code &apos;FISH&apos; at checkout
            </p> */}
            <p className="text-base md:text-lg font-semibold text-[var(--brand-black)]">
              <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt=""
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">
                  Just use code &apos;FISH&apos; at checkout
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
