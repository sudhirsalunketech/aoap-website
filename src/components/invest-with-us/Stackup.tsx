"use client";

import Image from "next/image";
import React, { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { COLORS } from "@/constants/colors";
import {
  HOW_IT_WORKS_STEPS,
  STACKUP_SECTIONS,
  STACKUP_COPY,
  type HowItWorksStep,
  type StackupSection,
  type StackupOption,
} from "@/lib/constants/stackup";

// Types and constants now imported from @/lib/constants/stackup

function StackupAccordionSection({
  title,
  isOpen,
  onToggle,
  options,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  options: StackupOption[];
}) {
  return (
    <div className="rounded-2xl border border-[var(--color-white-10)] bg-[var(--color-white-05)]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-poppins text-base font-semibold text-[var(--color-white)]">
          {title}
        </span>
        <span
          className={`shrink-0 transition-transform duration-200 ease-out ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          <Image
            src="/images/invest-with-us-images/chevon-down.svg"
            alt=""
            width={18}
            height={18}
            className="h-4 w-4"
          />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-2 gap-3 px-4 pb-4">
            {options.map((opt) => (
              <div
                key={`${opt.title}-${opt.value}`}
                className={`rounded-xl border px-3 py-3 ${
                  opt.highlight
                    ? "border-[var(--brand-orange)] bg-[var(--brand-orange)]/10"
                    : "border-[var(--color-white-20)]"
                }`}
              >
                {opt.highlight ? (
                  <div className="mb-1 inline-flex rounded-md bg-[var(--brand-orange)] px-2 py-0.5 text-[10px] font-semibold text-white">
                    Best Value
                  </div>
                ) : null}
                <div className="font-poppins text-[16px] font-semibold leading-5 text-[var(--color-white)]">
                  {opt.title}
                </div>
                <div className="mt-1 text-sm text-[var(--color-white-70)]">
                  {opt.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Stackup() {
  const router = useRouter();
  const pathname = usePathname();
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const handleBookCallClick = () => {
    const segments = pathname.split("/").filter(Boolean);
    const locale = segments[0];
    const targetPath = locale ? `/contact-us` : "/contact-us";
    router.push(targetPath);
  };

  const sections: StackupSection[] = useMemo(() => STACKUP_SECTIONS, []);

  const toggleIndex = (idx: number) => {
    setOpenIndexes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const steps: HowItWorksStep[] = useMemo(() => HOW_IT_WORKS_STEPS, []);

  return (
    <>
      <section className="lg:hidden w-full">
        {/* Top border */}
        <Image
          src="/images/invest-with-us-images/dark-top-border.png"
          alt=""
          width={1200}
          height={120}
          className="w-full h-auto"
        />

        <div className="relative mx-auto w-full max-w-md px-4 py-10 bg-[var(--color-brand-bg)]">
          <Image
            src="/images/svg/itineraries/lines.svg"
            alt=""
            width={800}
            height={800}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          />

          <div className="relative">
            <h2 className="font-syne font-semibold text-[24px] text-center text-[var(--color-white)]">
              How This Stacks Up Against Everything Else.
            </h2>
            <p className="mt-3 font-syne text-[13px] text-center text-[var(--color-white-70)]">
              Every strategy on this chart solves part of the problem. Only one
              clears every row.
            </p>

            <div className="mt-8 space-y-3">
              {sections.map((section, idx) => (
                <StackupAccordionSection
                  key={section.title}
                  title={section.title}
                  options={section.options}
                  isOpen={openIndexes.includes(idx)}
                  onToggle={() => toggleIndex(idx)}
                />
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center">
              <CTAButtonV2
                text={STACKUP_COPY.ctaTextMobile}
                variant="orange"
                iconSrc="/icons/arrow_forward.svg"
                onClick={handleBookCallClick}
                className="w-full max-w-sm drop-shadow-[0_10px_24px_rgba(0,0,0,0.25)] shadow-[0_0_22px_rgba(228,129,9,0.35)]"
                textClassName="text-sm font-semibold"
                iconWrapperClassName="w-7 h-7"
                iconClassName="w-3.5 h-3.5"
              />
              <p className="mt-3 text-center text-xs font-medium text-[var(--color-white-60)]">
                {STACKUP_COPY.disclaimer}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom border */}
        <Image
          src="/images/invest-with-us-images/dark-bottom-border.png"
          alt=""
          width={1200}
          height={120}
          className="w-full h-auto"
        />
      </section>

      {/* How it works section */}
      <section className="relative w-full py-10 md:py-16">
        <div className="max-w-[1200px] md:px-10 mx-auto px-4">
          <h2
            className="text-center text-xl md:text-4xl font-semibold md:mb-24 leading-[4]"
            style={{ color: COLORS.textMain }}
          >
            Four Steps. That’s it.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-12 items-stretch mt-12 sm:mt-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col mt-8 md:mt-0 "
              >
                {/* Step number icon (replaces large numeral), top-left */}
                <div className="absolute -top-15 left-0 z-20 mb-3">
                  <Image
                    src={
                      step.number === 1
                        ? "/images/invest-with-us-images/one-icon.png"
                        : step.number === 2
                          ? "/images/invest-with-us-images/two-icon.png"
                          : step.number === 3
                            ? "/images/invest-with-us-images/three-icon.png"
                            : "/images/invest-with-us-images/four-icon.png"
                    }
                    alt={`Step ${step.number}`}
                    width={45}
                    height={45}
                    className="object-contain"
                  />
                </div>

                {/* Centered step icon will render inside the card */}

                <Image
                  src="/images/invest-with-us-images/top-grunge-border.png"
                  alt=""
                  width={420}
                  height={56}
                  className="absolute top-0 left-0 w-full z-10 pointer-events-none"
                />

                <div
                  className="relative z-10 h-full min-h-[280px] md:min-h-[450px] px-4 md:px-6 pt-[36px] pb-6 flex flex-col items-center"
                  style={{ backgroundColor: COLORS.lightOrange200 }}
                >
                  {/* Icon inside the card, centered */}
                  <div className="mt-2 flex justify-center">
                    <Image
                      src={step.icon}
                      alt={`Step ${step.number}`}
                      width={42}
                      height={42}
                    />
                  </div>
                  <h3
                    className="mt-3 text-base md:text-xl font-bold font-sans leading-tight text-center"
                    style={{ color: COLORS.textMain }}
                  >
                    {step.title}
                  </h3>

                  {/* subtle divider to match UI */}
                  <div className="mt-3 h-px w-full max-w-[360px] bg-[var(--color-black-10)]" />

                  <div className="space-y-4 text-base leading-relaxed mt-6 text-black font-regular w-full">
                    {step.bullets.map((bullet, i) => (
                      <p key={i} className="text-sm text-center">
                        {bullet}
                      </p>
                    ))}
                  </div>

                  {step.disclaimer ? (
                    <p className="mt-4 text-black md:mt-auto mb-6 text-[9px] md:text-sm font-regular italic leading-relaxed text-center">
                      {step.disclaimer}
                    </p>
                  ) : null}
                </div>

                <Image
                  src="/images/invest-with-us-images/bottom-grunge-border.png"
                  alt=""
                  width={420}
                  height={56}
                  className="absolute bottom-0 left-0 w-full z-10 pointer-events-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center">
          <CTAButtonV2
            text="Start With Step 1 — Book Your Call"
            variant="orange"
            iconSrc="/icons/arrow_forward.svg"
            onClick={handleBookCallClick}
            className="w-full max-w-sm drop-shadow-[0_10px_24px_rgba(0,0,0,0.25)] shadow-[0_0_22px_rgba(228,129,9,0.35)]"
            textClassName="text-sm font-semibold"
            iconWrapperClassName="w-7 h-7"
            iconClassName="w-3.5 h-3.5"
          />
        </div>
        <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
          Accredited investors only · $250K minimum
        </p>
      </section>
      <h1>Is This Right for You?</h1>
    </>
  );
}
