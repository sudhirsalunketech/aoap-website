"use client";

import Image from "next/image";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import IntroCarousel from "@/components/invest-with-us/IntroCarousel";
import {
  INTRO_CALL_MEDIA,
  INTRO_CALL_STAR_COUNT,
  INTRO_CALL_STAR_ICON,
  INTRO_CALL_REVIEW_BADGE_TEXT,
  INTRO_CALL_STATS,
} from "@/lib/constants/introCall";
import { useParams, useRouter } from "next/navigation";

// All display data moved to src/constants/introCall.ts

export default function IntroCall() {
  const router = useRouter();
  const params = useParams<{ locale?: string }>();
  const contactUsPath = params?.locale
    ? `/${params.locale}/contact-us`
    : "/contact-us";

  return (
    <section className="w-full">
      <div className="mx-auto w-full px-4 py-8 bg-[url('/images/invest-with-us-images/intro-call-bg.png')]">
        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          {/* <div className="absolute inset-0 bg-brand-black/60" /> */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 via-brand-black/50 to-transparent" />

          {/* Desktop: two-column grid (text left, carousel right). Mobile: stacked. */}
          <div className="relative px-4 lg:px-10 lg:py-10 lg:grid lg:grid-cols-12 lg:gap-10 items-center pt-24 md:pt-28 lg:pt-32 lg:max-w-[1200px] lg:mx-auto">
            <div className="flex min-h-96 flex-col items-center justify-center gap-4 text-center text-primary-foreground lg:col-span-6 lg:items-start lg:text-left lg:gap-5">
              <p className="font-syne text-sm font-semibold leading-loose tracking-normal text-primary-foreground lg:text-[24px] lg:leading-[32px]">
                Paying over 37% in taxes?
              </p>

              <h2 className="font-syne text-2xl font-semibold leading-tight text-primary-foreground lg:text-[52px] lg:leading-[70px]">
                Invest $250k. Write off up to $1M. Get paid every month.
              </h2>
              <p className="max-w-sm text-sm text-white text-center leading-snug lg:max-w-[600px] lg:text-[15px] lg:leading-[100%] lg:text-left lg:font-[500]">
                Build long-term wealth through direct ownership in a revenue-
                generating resort. Get potential tax advantages and monthly cash
                flow while your investment is backed by real operating assets.
              </p>

              {/* CTA + Disclaimer: stacked on mobile, inline on desktop */}
              <div className="mt-1 flex flex-col items-center gap-3 lg:flex-row lg:items-center lg:gap-4">
                <div className="w-full lg:w-auto">
                  <CTAButtonV2
                    text="Book An Intro Call"
                    variant="orange"
                    onClick={() => router.push(contactUsPath)}
                    className="h-8 min-h-8 w-full lg:w-auto rounded-full shadow-lg"
                    textClassName="font-poppins text-xs font-medium leading-tight tracking-normal normal-case"
                    iconSrc="/icons/arrow-forward.svg"
                    showAnimation
                  />
                </div>
                <p className="font-poppins text-xs font-medium leading-tight tracking-normal text-center lg:text-left text-primary-foreground">
                  Accredited investors only · $250K minimum
                </p>
              </div>
            </div>

            {/* Right column: media carousel card */}
            <div className="mt-4 rounded-2xl overflow-hidden px-3 shadow-2xl lg:col-span-6 lg:mt-0">
              <div className="relative">
                <div className="absolute left-0 top-0 z-20 m-3 w-44 rounded-xl bg-primary-foreground p-3 shadow-lg">
                  <p className="font-poppins text-xs font-medium leading-tight tracking-normal text-foreground">
                    {INTRO_CALL_REVIEW_BADGE_TEXT}
                  </p>
                  <div className="mt-2 flex items-center gap-0">
                    {Array.from({ length: INTRO_CALL_STAR_COUNT }).map(
                      (_, index) => (
                        <Image
                          key={index}
                          src={INTRO_CALL_STAR_ICON}
                          alt="Star"
                          aria-hidden="true"
                          width={16}
                          height={16}
                          className="h-4 w-4"
                        />
                      )
                    )}
                  </div>
                </div>

                <IntroCarousel mediaItems={INTRO_CALL_MEDIA} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Full-width stats bar (outside the hero container) */}
      <div className="relative z-10 overflow-visible border-t-2 border-[var(--accent-green)]">
        <div className="relative bg-[var(--accent-green)] px-4 py-6 lg:py-8 text-primary-foreground">
          <div className="mx-auto flex items-center justify-between text-center gap-2 lg:max-w-[1200px]">
            {INTRO_CALL_STATS.map((s, i) => (
              <div
                key={s.value}
                className="flex flex-1 items-center justify-center"
              >
                <div>
                  <p className="font-syne text-2xl font-semibold leading-tight tracking-normal">
                    {s.value}
                  </p>
                  <p className="font-poppins text-xs font-normal leading-tight tracking-normal text-primary-foreground">
                    {s.label}
                  </p>
                </div>
                {i < INTRO_CALL_STATS.length - 1 ? (
                  <div className="ml-4 hidden lg:block h-8 w-px bg-border" />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <Image
          src="/images/about-us-icons/bottom-green-grunge.png"
          alt=""
          aria-hidden="true"
          width={1500}
          height={48}
          className="pointer-events-none absolute -bottom-5 left-0 z-0 w-full"
        />
      </div>
      {/* Spacer to prevent overlap with next section, then a clean bottom border on desktop */}
      <div className="hidden lg:block h-10" />
      <div className="hidden lg:block relative z-0 border-b border-[var(--color-black-10)]" />
    </section>
  );
}
