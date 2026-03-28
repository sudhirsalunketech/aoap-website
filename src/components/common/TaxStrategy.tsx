"use client";

import Image from "next/image";
import React, { useState } from "react";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  textStyles,
  sectionContent,
  strategyCards,
  valuePanelContent,
  valuePoints,
  type StrategyCard,
} from "./TaxStrategy.constants";

function StrategyItemCard({
  card,
  isSelected,
  onSelect,
}: {
  card: StrategyCard;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl md:rounded-2xl border bg-[var(--very-light-peach)] p-4 md:p-2 md:shadow-sm transition-colors transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.99] ${
        card.isHighlighted
          ? "border-[var(--brand-orange)]"
          : "border-transparent hover:border-[var(--brand-orange)] active:border-[var(--brand-orange)]"
      } ${isSelected ? "-translate-y-1 scale-[1.01] border-[var(--brand-orange)]" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={() => onSelect(card.id)}
      onFocus={() => onSelect(card.id)}
    >
      <div className="mb-3 md:mb-1 flex items-center gap-3 text-left md:flex-col md:items-start md:gap-2">
        <div className="flex h-8 w-8 md:h-6 md:w-6 items-center justify-center rounded-lg bg-[var(--light-orange-100)]">
          <Image src={card.icon} alt={card.title} width={18} height={18} />
        </div>
        <h4 className="text-xl md:text-xs font-semibold text-foreground md:mt-1">
          {card.title}
        </h4>
      </div>
      <p className="mt-2 md:mt-1 flex-1 text-left text-sm md:text-xs leading-relaxed md:leading-tight text-[var(--gray-200)]">
        {card.description}
      </p>
    </article>
  );
}

export default function TaxStrategy() {
  const router = useRouter();
  const pathname = usePathname();
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  // CSS variable typing for local font-size bump
  type SectionStyle = React.CSSProperties & { ["--ts-bump"]: string };
  const sectionStyle: SectionStyle = { ["--ts-bump"]: "5px" };

  const handleBookCallClick = () => {
    const segments = pathname.split("/").filter(Boolean);
    const locale = segments[0];
    const targetPath = locale ? `/${locale}/contact-us` : "/contact-us";
    router.push(targetPath);
  };

  return (
    <section
      className="mx-auto w-full max-w-sm bg-background px-4 py-6 md:max-w-7xl md:px-8 md:py-12"
      // Local CSS custom property to control the bump amount without global edits
      style={sectionStyle}
    >
      <style jsx>{`
        /* Scope the font bump to only this component */
        section {
          font-size: calc(1em + var(--ts-bump));
        }
      `}</style>
      <div className="space-y-5 md:space-y-8">
        <h2
          className={`${textStyles.title} w-full text-center text-h2 leading-h2`}
        >
          {sectionContent.title}
        </h2>

        <p
          className={`${textStyles.highlight} mt-4 md:mx-auto md:mt-6 md:max-w-4xl md:text-h3 md:leading-h3`}
        >
          {sectionContent.highlight}
        </p>

        <div className="mt-4 space-y-4 md:mt-8 md:grid md:grid-cols-3 md:gap-10 md:space-y-0 md:text-left">
          <p
            className={`${textStyles.bodyMuted} md:text-body-15 md:leading-body`}
          >
            {sectionContent.intro}
          </p>

          <div className="space-y-2">
            <h3
              className={`${textStyles.label} text-lg md:text-h3 font-semibold font-sans leading-tight md:leading-h3`}
            >
              {sectionContent.noStrategyTitle}
            </h3>
            <p
              className={`${textStyles.bodyMuted} md:text-body-15 md:leading-body`}
            >
              {sectionContent.noStrategyBody}
            </p>
          </div>

          <div className="space-y-2">
            <h3
              className={`${textStyles.label} text-lg md:text-h3 font-semibold font-sans leading-tight md:leading-h3`}
            >
              {sectionContent.triedStrategyTitle}
            </h3>
            <p
              className={`${textStyles.bodyMuted} md:text-body-15 md:leading-body`}
            >
              {sectionContent.triedStrategyBody}
            </p>
          </div>
        </div>
      </div>
      <p className="font-poppins mt-5 text-base italic leading-6 text-center text-[var(--brand-orange)]">
        What you&apos;ve likely tried
      </p>
      <div className="mt-6 space-y-3 md:mt-10 md:grid md:grid-cols-3 md:auto-rows-fr md:items-stretch md:gap-3 md:space-y-0 lg:gap-4">
        {strategyCards.map((card) => (
          <StrategyItemCard
            key={card.id}
            card={card}
            isSelected={selectedCardId === card.id}
            onSelect={setSelectedCardId}
          />
        ))}
      </div>

      <div className="mt-6 rounded-3xl bg-[var(--accent-green)] p-4 md:mt-10 md:p-8 md:flex md:flex-col md:items-center md:text-center">
        <h3 className={textStyles.panelTitle}>{valuePanelContent.title}</h3>

        <div className="mt-4 space-y-3 md:mt-6 md:grid md:grid-cols-4 md:gap-4 md:space-y-0 md:w-fit md:mx-auto">
          {valuePoints.map((point) => (
            <article
              key={point.id}
              className={`rounded-xl bg-white/5 md:bg-white/10 border px-2 py-2 md:px-4 md:py-4 flex flex-col justify-between md:justify-center md:items-start md:gap-1 md:min-h-28 md:text-left transition-colors transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.99] ${
                point.isHighlighted
                  ? "border-[var(--accent-green)] md:bg-white/12"
                  : "border-white/10 hover:border-[var(--accent-green)] active:border-[var(--accent-green)]"
              }`}
            >
              <h4 className={textStyles.pointTitle}>{point.title}</h4>
              <p className={textStyles.pointBody}>{point.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center md:mt-10">
        {/* <CTAButtonV2
          text="See What Checks The Boxes-Book Your Call"
          variant="orange"
          iconSrc="/icons/arrow_forward.svg"
          className="w-full md:w-auto md:min-w-80 md:py-2 md:px-4 md:min-h-9"
          textClassName="text-center text-xs md:text-sm md:font-semibold"
          onClick={handleBookCallClick}
          showAnimation
        /> */}
        <Link href="/contact-us">
          <CTAButtonV2
            text="See What Checks The Boxes-Book Your Call"
            variant="orange"
            iconSrc="/icons/arrow_forward.svg"
            className="w-full md:w-auto md:min-w-80 md:py-2 md:px-4 md:min-h-9"
            textClassName="text-center text-xs md:text-sm md:font-semibold"
            onClick={handleBookCallClick}
            showAnimation
          />
        </Link>
        <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
          Accredited investors only · $250K minimum
        </p>
      </div>
    </section>
  );
}
