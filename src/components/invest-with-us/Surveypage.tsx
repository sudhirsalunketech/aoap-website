"use client";

import Image from "next/image";
import React from "react";
import GreenCard from "@/components/common/GreenCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { usePathname, useRouter } from "next/navigation";
import {
  SURVEY_BENEFITS,
  SURVEY_GREEN_CARDS,
  SURVEY_PAGE_COPY,
} from "@/lib/constants/surveypage";

export default function Surveypage() {
  const router = useRouter();
  const pathname = usePathname();

  const handleBookCallClick = () => {
    const segments = pathname.split("/").filter(Boolean);
    const locale = segments[0];
    const targetPath = locale ? `/contact-us` : "/contact-us";
    router.push(targetPath);
  };

  return (
    <>
      {/* Mobile */}
      <section className="w-full bg-[var(--very-light-peach)] px-4 py-8 lg:hidden">
        <div className="mx-auto w-full max-w-md">
          <header className="text-center">
            <h2 className="font-syne text-3xl font-semibold leading-tight text-black">
              {SURVEY_PAGE_COPY.heading}
            </h2>
            <p className="mt-2 text-sm leading-5 text-black/60">
              {SURVEY_PAGE_COPY.subheading}
            </p>
          </header>

          {/* Mobile benefits list (was desktop-only before) */}
          <div className="mt-8 space-y-6">
            {SURVEY_BENEFITS.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 transition-transform duration-200 ease-out hover:translate-x-1 hover:-translate-y-0.5"
              >
                <Image
                  src="/icons/arrow_forward.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="mt-1 h-4 w-4"
                />
                <div className="min-w-0">
                  <p className="">{item.title}</p>
                  <p className="mt-1 text-sm leading-5 text-black/60">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Square image with brush-style border (from asset) */}
          <div className="relative mx-auto mt-8 w-full max-w-sm">
            <Image
              src="/images/invest-with-us-images/survey-page-bg.png"
              alt="Luxury wooden cabin near a lake"
              width={120}
              height={120}
              priority
              className="aspect-square w-full object-cover"
            />
          </div>

          {/* Full-width green cards */}
          <div className="mt-6 space-y-4">
            {SURVEY_GREEN_CARDS.map((card) => (
              <GreenCard
                key={card.title}
                className="mx-0 w-full max-w-none overflow-hidden rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-7 w-7 place-items-center rounded-full border border-white/70">
                    <Image
                      src={card.iconSrc}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 opacity-90"
                    />
                  </div>
                  <h3 className="text-base font-semibold leading-tight">
                    {card.title}
                  </h3>
                </div>

                <ul className="mt-4 list-disc list-inside pl-4 space-y-2 text-sm leading-5 text-white/90 marker:text-white marker:opacity-100 marker:text-base">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </GreenCard>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="mt-6 flex flex-col items-center">
            <CTAButtonV2
              text={SURVEY_PAGE_COPY.ctaTextMobile}
              variant="orange"
              iconSrc="/images/invest-with-us-images/arrow-white.png"
              onClick={handleBookCallClick}
              className="w-full max-w-sm"
              textClassName="text-sm font-semibold"
              iconWrapperClassName="w-7 h-7"
              iconClassName="w-3.5 h-3.5"
            />

            <p className="mt-3 text-center text-xs font-medium text-black/60">
              {SURVEY_PAGE_COPY.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Desktop */}
      <section className="hidden w-full bg-[var(--very-light-peach)] py-16 lg:block">
        <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-16">
          {/* Heading */}
          <header className="text-center">
            <h2 className="font-syne text-4xl font-semibold leading-tight text-black">
              {SURVEY_PAGE_COPY.heading}
            </h2>
            <p className="mt-2 text-lg leading-6 text-black/60">
              {SURVEY_PAGE_COPY.subheading}
            </p>
          </header>

          {/* Main content */}
          <div className="mt-10 grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left image */}
            <div className="relative lg:col-span-5">
              <Image
                src="/images/invest-with-us-images/survey-page-bg.png"
                alt="Luxury wooden cabin near a lake"
                width={900}
                height={1000}
                priority
                className="w-full rounded-xl object-cover"
              />
            </div>

            {/* Right grid of items */}
            <div className="grid grid-cols-2 gap-x-10 gap-y-6 lg:col-span-7">
              {SURVEY_BENEFITS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 transition-transform duration-200 ease-out hover:translate-x-1 hover:-translate-y-0.5"
                >
                  <Image
                    src="/icons/arrow_forward.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-1 h-4 w-4"
                  />
                  <div>
                    <h4 className="font-poppins text-sm font-normal leading-5 text-black">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-5 text-black/60">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Green cards */}
          <div className="mt-10 grid w-full grid-cols-2 gap-10">
            {SURVEY_GREEN_CARDS.map((card) => (
              <GreenCard
                key={card.title}
                className="mx-0 w-full max-w-none overflow-hidden rounded-xl"
              >
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-3 flex items-center justify-center gap-2">
                    <Image
                      src={card.iconSrc}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 opacity-90"
                    />
                    <h5 className="text-base font-semibold">{card.title}</h5>
                  </div>
                  <ul className="!list-disc list-outside pl-5 space-y-2 text-left text-sm leading-5 text-white/90 marker:text-white marker:text-base marker:opacity-100">
                    {card.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </GreenCard>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex w-full items-center justify-center">
            <CTAButtonV2
              text={SURVEY_PAGE_COPY.ctaTextDesktop}
              variant="orange"
              iconSrc="/icons/arrow_forward.svg"
              onClick={handleBookCallClick}
              className="w-full max-w-sm"
              textClassName="text-sm font-medium"
            />
          </div>

          <p className="mt-3 text-center text-xs font-medium text-muted-foreground">
            {SURVEY_PAGE_COPY.disclaimer}
          </p>
        </div>
      </section>
    </>
  );
}
