"use client";

import {
  SHOOTING_ADVANTAGE_ITEMS,
  SHOOTING_CARDS,
} from "@/lib/constants/shootingHeroContent";
import Image from "next/image";
import React from "react";
import CTAButtonV2 from "../common/CTAButtonV2";
import styles from "./ShootingHeroSection.module.scss";

const CAMPSPOT_URL =
  "https://www.campspot.com/book/americas-outdoor-adventure-park";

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
  labelSize,
  titleSize,
  descSize,
  padding,
}: OverlayCardProps) {
  return (
    <>
      <Image
        src="/images/offers/top-vector-border.webp"
        alt="top vector border"
        width={310}
        height={28}
        className="w-full"
        aria-hidden="true"
      />

      <div className={`relative ${padding} text-left ${styles.overlayCardBg}`}>
        <div
          className={`absolute inset-0 bg-repeat opacity-60 pointer-events-none ${styles.topoLines}`}
          aria-hidden="true"
        />
        <div className="relative z-10 text-white">
          <p className={`${labelSize} uppercase tracking-wider`}>{label}</p>
          <h3
            className={`${titleSize} font-semibold mt-1 ${styles.brandOrangeText}`}
          >
            {title}
          </h3>
          <p className={`mt-2 ${descSize}`}>{description}</p>
        </div>
      </div>

      <Image
        src="/images/offers/bottom-vector-border.webp"
        alt="bottom vector border"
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
      className={`${styles.heroSection} relative w-full overflow-hidden`}
      aria-label="Fishing hero section"
    >
      <Image
        src="/images/offers/shooting-range-background.webp"
        alt="Shooting range background"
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
          alt="cloud background"
          width={1600}
          height={200}
          className={`${styles.heroCloud} w-full object-cover`}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 lg:pt-8 lg:pb-0 text-center text-white">
        <div className="lg:hidden mt-16 flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl text-[var(--brand-black)] font-semibold">
            Shoot the Best Range in{" "}
            <span className={styles.headingAccent}>
              Best
              <br />
              the Best Spot on Earth.
            </span>
          </h1>

          <p className="mt-5 text-base font-normal text-[var(--brand-black)] text-center px-6 leading-relaxed">
            You aren&apos;t just going to a gun range — you&apos;re stepping
            into Oklahoma&apos;s most unforgettable outdoor shooting experience.
          </p>

          <div className="flex flex-col sm:flex-row sm:justify-center items-center sm:items-start gap-44 sm:gap-6 mt-10 w-full px-2">
            {SHOOTING_CARDS.map((card, i) => (
              <article
                key={card.title}
                className={`relative w-full max-w-[434px] sm:max-w-none sm:w-1/2 ${
                  i === 0 ? "pb-52" : "pb-60"
                } group`}
              >
                <div
                  className={`relative z-10 overflow-hidden rounded-xl border-2 ${styles.brandBorder}`}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    width={380}
                    height={220}
                    className="w-full h-52 sm:h-60 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-32 sm:top-40 w-72 sm:w-[92%] z-20 ${styles.overlayNoLineHeight}`}
                >
                  <GreenOverlayCard
                    label={card.label}
                    title={card.title}
                    description={card.description}
                    labelSize="text-lg md:text-base 2xl:text-base"
                    titleSize="text-lg md:text-base 2xl:text-base"
                    descSize="text-base  md:text-base 2xl:text-base leading-relaxed"
                    padding="px-5 py-5"
                  />
                </div>
              </article>
            ))}
          </div>

          <div className="w-full max-w-sm sm:max-w-lg mt-50 px-2">
            <div
              className={`rounded-2xl border px-5 py-5 ${styles.creamPanel}`}
            >
              <div className="flex flex-col">
                {SHOOTING_ADVANTAGE_ITEMS.map((item, i) => (
                  <React.Fragment key={item.heading}>
                    {i > 0 && (
                      <div className={`w-full h-px my-4 ${styles.dividerBg}`} />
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
                            className={`text-lg font-semibold ${styles.brandOrangeText}`}
                          >
                            {item.heading}
                          </h4>
                          <Image
                            src={item.icon}
                            alt={item.iconAlt}
                            width={64}
                            height={64}
                            className={`absolute w-16 h-16 z-20 pointer-events-none ${styles.markerMobile}`}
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
          <article className="relative w-[320px] min-w-[320px] shrink-0 pb-60 mt-38 group">
            <div
              className={`relative z-10 overflow-hidden rounded-xl border-2 h-56 w-full ${styles.brandBorder}`}
            >
              <Image
                src={SHOOTING_CARDS[0].image}
                alt={SHOOTING_CARDS[0].imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div
              className={`absolute left-1/2 -translate-x-1/2 top-36 w-72 z-20 ${styles.overlayNoLineHeight}`}
            >
              <GreenOverlayCard
                label={SHOOTING_CARDS[0].label}
                title={SHOOTING_CARDS[0].title}
                description={SHOOTING_CARDS[0].description}
                labelSize="text-sm"
                titleSize="text-lg"
                descSize="text-sm leading-relaxed"
                padding="px-5 py-5"
              />
            </div>
          </article>

          <div className="flex flex-col items-center justify-start text-center max-w-xl -mt-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-[var(--brand-black)] font-semibold leading-tight">
              <span className="whitespace-nowrap">Shoot the Best Range in</span>
              <br />
              <span className={styles.headingAccent}>
                the Best Spot on Earth.
              </span>
            </h1>
            <p className="mt-3 text-sm font-light tracking-wide text-black whitespace-nowrap">
              You aren&apos;t just going to a gun range — you&apos;re stepping
              into Oklahoma&apos;s most unforgettable outdoor shooting
              experience.
            </p>
          </div>

          <article className="relative w-[320px] min-w-[320px] shrink-0 pb-60 mt-38 group">
            <div
              className={`relative z-10 overflow-hidden rounded-xl border-2 h-56 w-full ${styles.brandBorder}`}
            >
              <Image
                src={SHOOTING_CARDS[1].image}
                alt={SHOOTING_CARDS[1].imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div
              className={`absolute left-1/2 -translate-x-1/2 top-36 w-72 z-20 ${styles.overlayNoLineHeight}`}
            >
              <GreenOverlayCard
                label={SHOOTING_CARDS[1].label}
                title={SHOOTING_CARDS[1].title}
                description={SHOOTING_CARDS[1].description}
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
            className={`w-full max-w-5xl rounded-2xl border px-10 py-5 transition-shadow duration-300 hover:shadow-lg ${styles.creamPanel}`}
          >
            <div className="flex items-start gap-8">
              {SHOOTING_ADVANTAGE_ITEMS.map((item, i) => (
                <React.Fragment key={item.heading}>
                  {i > 0 && (
                    <div
                      className={`w-px self-stretch shrink-0 ${styles.dividerBg}`}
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
                          className={`text-lg font-semibold ${styles.brandOrangeText}`}
                        >
                          {item.heading}
                        </h4>
                        <Image
                          src={item.icon}
                          alt={item.iconAlt}
                          width={80}
                          height={80}
                          className={`absolute w-20 h-20 z-20 pointer-events-none ${styles.markerDesktop}`}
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
            text="Claim My $1,000 Free Range Experience"
            variant="orange"
            className="!text-base"
            onClick={handleBookNow}
          />
          <p className="mt-2 text-base md:text-lg font-semibold text-white mb-6">
            <span className="relative inline-block px-3 py-1 md:px-4 md:py-2">
              <Image
                src="/icons/home-heading-bg.svg"
                alt="home-heading-bg"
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
}
