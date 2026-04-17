import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { COLORS } from "@/constants/colors";
import { LOCK_IN_STEPS } from "@/lib/constants/shooting-highlights-data";

import Image from "next/image";
import React from "react";
const StepCard = ({
  card,
  isMobile,
}: {
  card: (typeof LOCK_IN_STEPS)[number];
  isMobile: boolean;
}) => (
  <div className="flex flex-col relative">
    {/* Step Number Icon */}
    <div className={`absolute ${isMobile ? "-top-12" : "-top-13"} left-0 z-20`}>
      <Image
        src={`/images/invest-with-us-images/${
          card.step === 1
            ? "one"
            : card.step === 2
              ? "two"
              : card.step === 3
                ? "three"
                : "four"
        }-icon.png`}
        alt={`Step ${card.step}`}
        width={45}
        height={45}
        className="object-contain"
      />
    </div>

    {/* Top Border */}
    <Image
      src="/images/invest-with-us-images/top-grunge-border.png"
      alt=""
      width={420}
      height={56}
      className="w-full h-auto absolute top-0 left-0 object-cover pointer-events-none select-none z-10"
    />

    {/* Card Content */}
    <div
      className={`flex-1 px-4 pt-8`}
      style={{ backgroundColor: COLORS.lightOrange200 }}
    >
      <div className="flex justify-center">{renderIcon(card.icon)}</div>

      <h3
        className="text-[var(--brand-black)] text-center mb-4"
        style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "1rem",
          fontWeight: 900,
          WebkitTextStroke: "0.2px",
          textShadow: "0.2px 0.2px 0px rgba(0,0,0,0.1)",
          letterSpacing: "0.01em",
        }}
      >
        {card.heading}
      </h3>

      {/* Gradient Divider */}
      <div
        className="h-[1px] my-4"
        style={{
          background: `linear-gradient(to right, ${COLORS.lightOrange200}, ${COLORS.brandOrange}, ${COLORS.lightOrange200})`,
        }}
      />

      {/* Instruction */}
      <div className="flex items-start gap-1 mb-6">
        <div className="flex-shrink-0 mt-1">
          <div className="w-6 h-6 flex items-center justify-center">
            <Image
              src="/icons/orange-tick.svg"
              alt=""
              width={40}
              height={40}
              className="object-contain w-6 h-6"
            />
          </div>
        </div>
        <p className="text-base md:text-xs 2xl:text-base flex-1">
          {card.instruction}
        </p>
      </div>
    </div>

    {/* Bottom Border */}
    <Image
      src="/images/invest-with-us-images/bottom-grunge-border.png"
      alt=""
      width={420}
      height={56}
      className="w-full h-auto absolute bottom-0 left-0 object-cover pointer-events-none select-none z-10"
    />
  </div>
);

const renderIcon = (icon: React.ReactNode | string) => {
  if (typeof icon === "string") {
    return (
      <Image
        src={icon}
        alt=""
        width={40}
        height={40}
        className="object-contain w-10 h-10"
      />
    );
  }
  return icon;
};

{
  /* ─── Lock In Your Offer ─── */
}

const ShootingStepCard = () => {
  const CAMPSPOT_URL =
    "https://www.campspot.com/book/americas-outdoor-adventure-park";

  const handleBookClick = () => {
    if (typeof window !== "undefined") {
      window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
    }
  };
  return (
    <>
      <section
        className="max-sm:mx-2 max-sm:mr-8 max-w-5xl mx-auto mt-20 p-0 rounded-3xl pl-3 pb-3"
        style={{ backgroundColor: COLORS.accent2 }}
      >
        <div>
          <div
            className="rounded-3xl border-[1px] px-6 md:px-14 py-10 md:py-14 -mr-4 shadow-2xl"
            style={{
              backgroundColor: COLORS.white,
              borderColor: COLORS.accent2,
            }}
          >
            <div className="text-center mb-10 md:mb-14">
              <h2
                className="text-2xl md:text-3xl lg:text-4xl font-bold"
                style={{ color: COLORS.brandBlack }}
              >
                3 Simple Steps to{" "}
                <span style={{ color: COLORS.brandOrange }}>
                  Lock&nbsp;In Your Offer.
                </span>
              </h2>
              <p
                className="mt-2 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
                style={{ color: COLORS.textMuted }}
              >
                We&apos;ve simplified the process so you can focus on the fight.
                As long as you see this page, spots are still available!
              </p>
            </div>

            {/* Steps Grid – 1 column mobile, 3 columns desktop */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-20">
              {LOCK_IN_STEPS.map((card, index) => (
                <StepCard key={index} card={card} isMobile={false} />
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex justify-center mt-14 md:mt-16">
              <CTAButtonV2
                text="Claim My $1,000 Free Range Experience"
                variant="orange"
                className="!text-sm md:!text-base"
                onClick={handleBookClick}
              />
            </div>
            <p className="mt-2 text-base md:text-lg font-semibold text-white flex items-center justify-center">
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
    </>
  );
};

export default ShootingStepCard;
