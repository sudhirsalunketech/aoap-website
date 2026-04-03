"use client";

import Image from "next/image";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import IntroCarousel from "@/components/invest-with-us/IntroCarousel";
import {
  INTRO_CALL_MEDIA,
  INTRO_CALL_STAR_COUNT,
  INTRO_CALL_STAR_ICON,
} from "@/constants/introCall";
import { useParams, useRouter } from "next/navigation";

export default function IntroCall() {
  const router = useRouter();
  const params = useParams<{ locale?: string }>();
  const contactUsPath = params?.locale
    ? `/${params.locale}/contact-us`
    : "/contact-us";

  return (
    <section className="w-full">
      <div className="mx-auto w-full px-4 py-8">
        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          <div className="absolute inset-0 bg-[url('/images/invest-with-us-images/intro-call-bg.png')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-brand-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 via-brand-black/50 to-transparent" />

          <div className="relative flex min-h-96 flex-col items-center justify-center gap-4 px-4 py-8 text-center text-primary-foreground">
            <p className="font-syne text-sm font-semibold leading-loose tracking-normal text-primary-foreground">
              Paying over 37% in taxes?
            </p>

            <h2 className="font-syne text-2xl font-semibold leading-tight text-primary-foreground">
              Invest $250k. Write off up to $1M. Get paid every month.
            </h2>

            <p className="max-w-sm text-sm font-normal text-muted-foreground text-center leading-snug">
              Build long-term wealth through direct ownership in a revenue-
              generating resort. Get potential tax advantages and monthly cash
              flow while your investment is backed by real operating assets.
            </p>

            <div className="pt-1">
              <CTAButtonV2
                text="Book An Intro Call"
                variant="orange"
                onClick={() => router.push(contactUsPath)}
                className="h-8 min-h-8 w-full rounded-full shadow-lg"
                textClassName="font-poppins text-xs font-medium leading-tight tracking-normal normal-case"
                iconSrc="/icons/arrow-forward.svg"
                showAnimation
              />
            </div>

            <p className="font-poppins text-xs font-medium leading-tight tracking-normal text-center text-primary-foreground pt-4 ">
              Accredited investors only · $250K minimum
            </p>
          </div>

          {/* <div className="-mt-10 rounded-2xl overflow-hidden px-3 pt-8 shadow-xl"> */}
          <div className="mt-4 rounded-2xl overflow-hidden px-3 shadow-2xl">
            <div className="relative">
              <div className="absolute left-0 top-0 z-20 m-3 w-44 rounded-xl bg-primary-foreground p-3 shadow-lg">
                <p className="font-poppins text-xs font-medium leading-tight tracking-normal text-foreground">
                  &quot;Direct asset ownership in an operating resort.&quot;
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

            <div className="-mx-3 mt-4 relative overflow-visible border-t-2 border-[var(--accent-green)]">
              <div className="relative bg-[var(--accent-green)] px-4 py-5 text-primary-foreground">
                <div className="flex items-center justify-between text-center gap-2">
                  <div className="flex-1">
                    <p className="font-syne text-2xl font-semibold leading-tight tracking-normal">
                      $1M
                    </p>
                    <p className="font-poppins text-xs font-normal leading-tight tracking-normal text-primary-foreground">
                      Year-one offset
                    </p>
                  </div>

                  <div className="h-8 w-px bg-border" />

                  <div className="flex-1">
                    <p className="font-syne text-2xl font-semibold leading-tight tracking-normal">
                      23.96%
                    </p>
                    <p className="font-poppins text-xs font-normal leading-tight tracking-normal text-primary-foreground">
                      Target IRR
                    </p>
                  </div>

                  <div className="h-8 w-px bg-border" />

                  <div className="flex-1">
                    <p className="font-syne text-2xl font-semibold leading-tight tracking-normal">
                      7%
                    </p>
                    <p className="font-poppins text-xs font-normal leading-tight tracking-normal text-primary-foreground">
                      Cash-on-cash
                    </p>
                  </div>

                  <div className="h-8 w-px bg-border" />

                  <div className="flex-1">
                    <p className="font-syne text-2xl font-semibold leading-tight tracking-normal">
                      4:1
                    </p>
                    <p className="font-poppins text-xs font-normal leading-tight tracking-normal text-primary-foreground">
                      Tax leverage
                    </p>
                  </div>
                </div>
              </div>

              <Image
                src="/images/about-us-icons/bottom-green-grunge.png"
                alt=""
                aria-hidden="true"
                width={1100}
                height={40}
                className="pointer-events-none absolute -bottom-2 left-0 z-30 w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
