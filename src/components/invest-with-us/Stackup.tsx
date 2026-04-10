"use client";

import Image from "next/image";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { COLORS } from "@/constants/colors";
import {
  HOW_IT_WORKS_STEPS,
  STACKUP_SECTIONS,
  STACKUP_COPY,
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
            src="/icons/chevron-down.svg"
            alt="chevron-down"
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
                  <div className="mb-1 inline-flex rounded-md bg-[var(--brand-orange)] px-2 py-0.5 text-xs font-semibold text-white">
                    Best Value
                  </div>
                ) : null}
                <div className="font-poppins text-basefont-semibold leading-5 text-[var(--color-white)]">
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
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const handleBookCallClick = () => {
    router.push("/contact-us");
  };

  const sections: StackupSection[] = STACKUP_SECTIONS;

  const toggleIndex = (idx: number) => {
    setOpenIndexes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const steps = HOW_IT_WORKS_STEPS;

  return (
    <>
      {/* How it works section */}
      <section className="relative w-full py-10 md:py-16">
        <div className="max-w-[1200px] md:px-10 mx-auto px-4">
          <h2 className="text-center text-xl md:text-4xl font-semibold md:mb-24 leading-relaxed text-[var(--brand-black)]">
            Four Steps. That’s it.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch mt-8 md:mt-12">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col h-full mt-8 md:mt-0"
              >
                {/* Step number icon (replaces large numeral), top-left */}
                <div className="absolute -top-15 left-0 z-20 mb-3">
                  <Image
                    src={step.numberIcon}
                    alt={`Step ${step.number}`}
                    width={45}
                    height={45}
                    className="object-contain"
                  />
                </div>

                <div className="relative z-10 h-full min-h-72 md:min-h-80 px-4 md:px-6 pt-8 pb-5 flex flex-col items-center bg-[var(--light-orange-200)]">
                  {/* Icon inside the card, centered */}
                  <div className="mt-2 flex justify-center">
                    <Image
                      src={step.icon}
                      alt={`Step ${step.number}`}
                      width={42}
                      height={42}
                    />
                  </div>
                  <h3 className="mt-3 text-base md:text-xl font-bold font-sans leading-tight text-center text-[var(--brand-black)]">
                    {step.title}
                  </h3>

                  {/* subtle divider to match UI */}
                  <div className="mt-3 h-px w-full max-w-[360px] bg-[var(--color-black-10)]" />

                  <div className="space-y-4 text-sm md:text-base leading-relaxed mt-6 text-black font-normal w-full">
                    {step.bullets.map((bullet, i) => (
                      <p key={i} className="text-sm text-center">
                        {bullet}
                      </p>
                    ))}
                  </div>

                  {step.disclaimer ? (
                    <p className="mt-4 text-black md:mt-auto mb-6 text-xs md:text-sm font-normal italic leading-relaxed text-center">
                      {step.disclaimer}
                    </p>
                  ) : null}
                </div>

                <Image
                  src="/images/invest-with-us-images/bottom-grunge-border.png"
                  alt="bottom-border"
                  width={420}
                  height={56}
                  className="absolute bottom-0 left-0 w-full z-10 pointer-events-none"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA and disclaimer should overlap the background image below */}
        <div className="relative mt-6 md:mt-4 flex flex-col items-center z-10">
          <CTAButtonV2
            text="Start With Step 1 — Book Your Call"
            variant="orange"
            iconSrc="/icons/arrow_forward.svg"
            onClick={handleBookCallClick}
            className="w-full max-w-sm"
            textClassName="text-sm font-semibold"
            iconWrapperClassName="w-7 h-7"
            iconClassName="w-3.5 h-3.5"
          />
        </div>
        <p className="relative z-10 mt-2 md:mt-1 text-center text-sm font-medium text-muted-foreground">
          Accredited investors only · $250K minimum
        </p>
        {/* Background image that overlaps upward under the cards and the CTA/disclaimer */}
        <div className="relative">
          <Image
            src="/images/how-it-work-bg.png"
            alt="card-bottom-bg"
            width={1600}
            height={220}
            className="block w-screen max-w-none relative left-1/2 -translate-x-1/2 object-contain -mt-10 md:-mt-72"
          />
        </div>
      </section>
    </>
  );
}
