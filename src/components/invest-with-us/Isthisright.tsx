"use client";

import Image from "next/image";
import React from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import {
  IS_THIS_RIGHT_COPY,
  IS_THIS_RIGHT_NOT_FOR_YOU_POINTS,
  IS_THIS_RIGHT_POINTS,
} from "@/lib/constants/isthisright";
import {
  INVEST_AMENITIES_ASSETS,
  INVEST_AMENITIES_COPY,
} from "@/lib/constants/investamenities";

const heading =
  "font-syne font-semibold text-h3 leading-h3 text-center text-[var(--black)]";
const subheading =
  "font-poppins italic text-card-title leading-card-title text-[var(--black)]";
const bodyText =
  "font-poppins text-body-15 font-normal leading-body text-[var(--black)]";
const bodyTextMuted =
  "font-poppins text-body-15 font-normal leading-body text-[var(--black)]/60";

const POINTS_VARIANT_CONFIG = {
  forYou: {
    cardClassName:
      "mt-8 relative mx-auto w-full max-w-xl rounded-2xl border border-[var(--brand-orange)] border-t-4 bg-[var(--light-orange-100)] p-4",
    renderIcon: () => (
      <Image
        src="/icons/arrow_forward.svg"
        alt="arrow forward"
        width={18}
        height={18}
        className="mt-0.5 h-4 w-4"
      />
    ),
    textClassName: bodyText,
  },
  notForYou: {
    cardClassName:
      "mt-8 mx-auto w-full max-w-xl rounded-2xl border border-[var(--black)]/20 bg-white p-4",
    renderIcon: () => (
      <X className="mt-0.5 h-4 w-4 text-[var(--black)]/40" aria-hidden="true" />
    ),
    textClassName: bodyTextMuted,
  },
} as const;

function PointsCard({
  title,
  points,
  variant,
}: {
  title: string;
  points: { text: string }[];
  variant: "forYou" | "notForYou";
}) {
  const config = POINTS_VARIANT_CONFIG[variant];

  return (
    <div className={config.cardClassName}>
      <h3 className={subheading}>{title}</h3>

      <div className="mt-4">
        {points.map((point, idx) => (
          <div
            key={`${point.text}-${idx}`}
            className={`flex items-start gap-3 py-4 ${
              idx === points.length - 1
                ? ""
                : "border-b border-[var(--black)]/10"
            }`}
          >
            {config.renderIcon()}
            <p className={config.textClassName}>{point.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Isthisright() {
  const router = useRouter();

  const handleBookCallClick = () => {
    router.push("/contact-us");
  };

  return (
    <section className="w-full py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <header className="text-center">
          <h2 className={heading}>{IS_THIS_RIGHT_COPY.title}</h2>
        </header>

        <PointsCard
          title={IS_THIS_RIGHT_COPY.subtitle}
          points={IS_THIS_RIGHT_POINTS}
          variant="forYou"
        />

        <PointsCard
          title={IS_THIS_RIGHT_COPY.notForYouSubtitle}
          points={IS_THIS_RIGHT_NOT_FOR_YOU_POINTS}
          variant="notForYou"
        />

        <div className="mt-10 flex flex-col items-center">
          <CTAButtonV2
            text="Find Out If This Fits — Book Your Call"
            variant="orange"
            iconSrc={INVEST_AMENITIES_ASSETS.ctaArrowIconSrc}
            onClick={handleBookCallClick}
            className="w-full max-w-xs origin-center scale-75 rounded-full font-poppins text-sm font-medium transition-all duration-200"
          />

          <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
            Accredited investors only · $250K minimum
          </p>
        </div>
      </div>
    </section>
  );
}
