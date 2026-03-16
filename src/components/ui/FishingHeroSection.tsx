"use client";

import Image from "next/image";
import React from "react";
import CTAButtonV2 from "../common/CTAButtonV2";

const FISHING_CARDS = [
  {
    image: "/images/offers/spoonbill-fish.webp",
    imageAlt: "Spoonbill fish caught on Grand Lake",
    label: "The Legend",
    title: "The Spoonbill",
    description:
      "The Spoonbill is a giant fish that has been around since the time of the dinosaurs! They can grow up to 100 pounds and have a very cool \u201Cpaddle\u201D snout. They are massive, they are strong, and they are one of the most unique creatures in the water.",
  },
  {
    image: "/images/activities/pond-fishing.webp",
    imageAlt: "Grand Lake Oklahoma scenic waterfront",
    label: "The Location",
    title: "Grand Lake, Oklahoma",
    description:
      "People travel from across the globe to visit Grand Lake. Why? Because it is the Spoonbill Capital of the World. With 46,000 acres of water and 1,300 miles of shoreline, it is the perfect place for these giants to hide.",
  },
] as const;

const ADVANTAGE_ITEMS = [
  {
    icon: "/images/megaphone.gif",
    iconAlt: "Megaphone animation",
    heading: "The AOAP Advantage:",
    headingColor: "text-gray-800",
    text: "From our docks at AOAP, you are just minutes away from the deep channels where these monsters live. You don\u2019t have to travel far to find the adventure of a lifetime. You\u2019re already there.",
  },
  {
    icon: "/images/marker-lines.gif",
    iconAlt: "Map marker animation",
    heading: "Fun fact",
    headingColor: "",
    text: "Catching a Spoonbill is a team effort. When you finally pull that 80-pound giant to the boat, it\u2019s a victory for everyone on board.",
  },
] as const;

const CAMPSPOT_URL =
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

const brandOrangeColor = { color: "var(--brand-orange)" } as const;
const headingAccentReadableTone = { color: "#e48109" } as const;
const brandOrangeBorder = { borderColor: "var(--brand-orange)" } as const;
const accentGreenBg = { backgroundColor: "var(--accent-green)" } as const;
const creamBg = { backgroundColor: "#F5F1E6" } as const;
const dividerBg = { backgroundColor: "#D8D2C6" } as const;
const noLineHeight = { lineHeight: 0 } as const;

const topoLinesBg = {
  backgroundImage: "url('/images/svg/itineraries/lines.svg')",
  backgroundRepeat: "repeat",
} as const;

const markerGifDesktop = {
  left: "calc(-2.5rem - 4px)",
  top: "-2.5rem",
} as const;

const markerGifMobile = {
  left: "calc(-2rem - 4px)",
  top: "-2rem",
} as const;

const SCOPED_STYLES = `
  .fishing-hero { min-height: 1660px; }
  .fishing-hero-cloud { height: 60vh; }
  @media (min-width: 768px) {
    .fishing-hero { min-height: 1100px; }
    .fishing-hero-cloud { height: 30vh; }
  }
  @media (min-width: 1024px) {
    .fishing-hero { min-height: 1020px; }
    .fishing-hero-cloud { height: 75vh; }
  }
`;

interface OverlayCardProps {
  label: string;
  title: string;
  description: string;
  labelSize?: string;
  titleSize?: string;
  descSize?: string;
  padding?: string;
}

function GreenOverlayCard({
  label,
  title,
  description,
  labelSize = "text-lg md:text-base 2xl:text-base",
  titleSize = "text-lg md:text-base 2xl:text-base",
  descSize = "text-base  md:text-base 2xl:text-base leading-relaxed",
  padding = "px-5 py-5",
}: OverlayCardProps) {
  return (
    <>
      <Image
        src="/images/offers/top-vector-border.webp"
        alt=""
        width={310}
        height={28}
        className="w-full"
        aria-hidden="true"
      />

      <div className={`relative ${padding} text-left`} style={accentGreenBg}>
        <div
          className="absolute inset-0 bg-repeat opacity-60 pointer-events-none"
          style={topoLinesBg}
          aria-hidden="true"
        />
        <div className="relative z-10 text-white">
          <p className={`${labelSize} uppercase text-white/70 tracking-wider`}>
            {label}
          </p>
          <h3
            className={`${titleSize} font-semibold mt-1`}
            style={brandOrangeColor}
          >
            {title}
          </h3>
          <p className={`mt-2 ${descSize} text-white/90`}>{description}</p>
        </div>
      </div>

      <Image
        src="/images/offers/bottom-vector-border.webp"
        alt=""
        width={310}
        height={28}
        className="w-full"
        aria-hidden="true"
      />
    </>
  );
}

export default function FishingHeroSection() {
  const handleBookNow = () => {
    if (typeof window !== "undefined") {
      window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      className="fishing-hero relative w-full overflow-hidden"
      aria-label="Fishing hero section"
    >
      <style>{SCOPED_STYLES}</style>

      <Image
        src="/images/offers/fishing-bg.webp"
        alt="Scenic lake background"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

      <div
        className="absolute -top-1 md:top-0 left-0 w-full pointer-events-none z-10"
        aria-hidden="true"
      >
        <Image
          src="/images/contactus-page-images/cloudbg.webp"
          alt=""
          width={1600}
          height={200}
          className="fishing-hero-cloud w-full object-cover"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 lg:pt-8 lg:pb-0 text-center text-white">
        <div className="lg:hidden mt-16 flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl text-[var(--brand-black)] font-semibold">
            Catch a Real-Life Monster in the{" "}
            <span style={headingAccentReadableTone}>
              Best
              <br />
              Spot on Earth.
            </span>
          </h1>

          <p className="mt-5 text-base font-normal text-black text-center px-6 leading-relaxed">
            You aren&apos;t just going fishing; you are going on a hunt for a
            prehistoric legend.
          </p>

          <div className="flex flex-col sm:flex-row sm:justify-center items-center sm:items-start gap-44 sm:gap-6 mt-10 w-full px-2">
            {FISHING_CARDS.map((card, i) => (
              <article
                key={card.title}
                className={`relative w-full max-w-xs sm:max-w-none sm:w-1/2 ${
                  i === 0 ? "pb-52" : "pb-60"
                } group`}
              >
                <div
                  className="relative z-10 overflow-hidden rounded-xl border-2"
                  style={brandOrangeBorder}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    width={380}
                    height={220}
                    className="w-full h-44 sm:h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div
                  className="absolute left-1/2 -translate-x-1/2 top-28 sm:top-36 w-64 sm:w-11/12 z-20"
                  style={noLineHeight}
                >
                  <GreenOverlayCard
                    label={card.label}
                    title={card.title}
                    description={card.description}
                  />
                </div>
              </article>
            ))}
          </div>

          <div className="w-full max-w-sm sm:max-w-lg mt-30 px-2">
            <div
              className="rounded-2xl border px-5 py-5"
              style={{ ...creamBg, ...brandOrangeBorder }}
            >
              <div className="flex flex-col">
                {ADVANTAGE_ITEMS.map((item, i) => (
                  <React.Fragment key={item.heading}>
                    {i > 0 && (
                      <div className="w-full h-px my-4" style={dividerBg} />
                    )}
                    <div className="text-left">
                      {i === 0 ? (
                        <div className="flex items-center gap-2">
                          <Image
                            src={item.icon}
                            alt={item.iconAlt}
                            width={40}
                            height={40}
                            className="w-10 h-10"
                            unoptimized
                          />
                          <h4
                            className={`text-lg 2xl:text-base font-semibold ${item.headingColor}`}
                          >
                            {item.heading}
                          </h4>
                        </div>
                      ) : (
                        <div className="relative inline-block overflow-visible">
                          <h4
                            className="text-lg font-semibold"
                            style={brandOrangeColor}
                          >
                            {item.heading}
                          </h4>
                          <Image
                            src={item.icon}
                            alt={item.iconAlt}
                            width={64}
                            height={64}
                            className="absolute w-16 h-16 z-20 pointer-events-none"
                            style={markerGifMobile}
                            unoptimized
                          />
                        </div>
                      )}
                      <p
                        className={`text-base 2xl:text-base font-semibold text-gray-800 mt-2 leading-relaxed ${
                          i === 0 ? "ml-12" : ""
                        }`}
                      >
                        {item.text}
                      </p>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-nowrap justify-center items-start mt-20 gap-10 xl:gap-14">
          <article className="relative w-80 pb-60 mt-38 group">
            <div
              className="relative z-10 overflow-hidden rounded-xl border-2 h-48 w-full"
              style={brandOrangeBorder}
            >
              <Image
                src={FISHING_CARDS[0].image}
                alt={FISHING_CARDS[0].imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div
              className="absolute left-1/2 -translate-x-1/2 top-32 w-60 z-20"
              style={noLineHeight}
            >
              <GreenOverlayCard
                label={FISHING_CARDS[0].label}
                title={FISHING_CARDS[0].title}
                description={FISHING_CARDS[0].description}
                labelSize="text-sm"
                titleSize="text-lg"
                descSize="text-sm leading-relaxed"
                padding="px-5 py-5"
              />
            </div>
          </article>

          <div className="flex flex-col items-center justify-start text-center max-w-md -mt-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-[var(--brand-black)] font-semibold leading-tight">
              <span className="whitespace-nowrap">
                Catch a Real-Life Monster in
              </span>
              <br />
              the{" "}
              <span style={headingAccentReadableTone}>Best Spot on Earth.</span>
            </h1>
            <p className="mt-3 text-xs font-light tracking-wide text-black whitespace-nowrap">
              You aren&apos;t just going fishing &mdash; you&apos;re going on a
              hunt for a prehistoric legend.
            </p>
          </div>

          <article className="relative w-80 pb-60 mt-38 group">
            <div
              className="relative z-10 overflow-hidden rounded-xl border-2 h-48 w-full"
              style={brandOrangeBorder}
            >
              <Image
                src={FISHING_CARDS[1].image}
                alt={FISHING_CARDS[1].imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div
              className="absolute left-1/2 -translate-x-1/2 top-32 w-60 z-20"
              style={noLineHeight}
            >
              <GreenOverlayCard
                label={FISHING_CARDS[1].label}
                title={FISHING_CARDS[1].title}
                description={FISHING_CARDS[1].description}
                labelSize="text-sm"
                titleSize="text-lg"
                descSize="text-sm leading-relaxed"
                padding="px-5 py-5"
              />
            </div>
          </article>
        </div>

        <div className="hidden lg:flex mt-30 justify-center px-4">
          <div
            className="w-full max-w-5xl rounded-2xl border px-10 py-5 transition-shadow duration-300 hover:shadow-lg"
            style={{ ...creamBg, ...brandOrangeBorder }}
          >
            <div className="flex items-start gap-8">
              {ADVANTAGE_ITEMS.map((item, i) => (
                <React.Fragment key={item.heading}>
                  {i > 0 && (
                    <div
                      className="w-px self-stretch shrink-0"
                      style={dividerBg}
                    />
                  )}

                  <div className={`${i === 0 ? "w-5/12" : "w-7/12"} text-left`}>
                    {i === 0 ? (
                      <div className="flex items-center gap-3">
                        <Image
                          src={item.icon}
                          alt={item.iconAlt}
                          width={40}
                          height={40}
                          className="w-8 h-8"
                          unoptimized
                        />
                        <h4
                          className={`text-sm font-semibold ${item.headingColor}`}
                        >
                          {item.heading}
                        </h4>
                      </div>
                    ) : (
                      <div className="relative inline-block overflow-visible ml-6">
                        <h4
                          className="text-lg font-semibold"
                          style={brandOrangeColor}
                        >
                          {item.heading}
                        </h4>
                        <Image
                          src={item.icon}
                          alt={item.iconAlt}
                          width={80}
                          height={80}
                          className="absolute w-20 h-20 z-20 pointer-events-none"
                          style={markerGifDesktop}
                          unoptimized
                        />
                      </div>
                    )}
                    <p
                      className={`text-sm font-semibold text-gray-800 mt-1 max-w-md leading-relaxed ${
                        i === 0 ? "ml-11" : "ml-6"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <CTAButtonV2
            text="Claim my $1,000 Free Charter"
            variant="orange"
            className="!text-base"
            onClick={() =>
              window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer")
            }
          />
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
                Just use code &apos;FISH&apos; at checkout
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
