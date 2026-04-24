"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

type WhatsIncludedItem = {
  title: string;
  image: string;
  details: {
    title: string;
    description: string;
  };
};

type WhatsIncludedSectionProps = {
  items: WhatsIncludedItem[];
  isMobile?: boolean;
};

export default function WhatsIncludedSection({
  items,
  isMobile = false,
}: WhatsIncludedSectionProps) {
  const t = useTranslations("Listings");
  const [isExpanded, setIsExpanded] = useState(false);
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const header = (
    <div
      className="whats-included-section__header-container flex items-center justify-center flex-col cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="whats-included-section__header-title-wrapper">
        <p className="whats-included-section__header-text">
          {t("whatsIncluded")}
        </p>
        <Image
          src="/images/marker-lines-2.gif"
          alt="Marker Lines"
          width={50}
          height={50}
          className="whats-included-section__marker-gif"
          unoptimized
        />
      </div>
      <Image
        src="/images/svg/arrow-circle-down.svg"
        alt="Arrow Circle Down"
        width={20}
        height={20}
        className={cn(
          "transition-transform duration-300",
          isMobile
            ? isExpanded
              ? ""
              : "rotate-180"
            : isExpanded
              ? "rotate-180"
              : ""
        )}
      />
    </div>
  );

  const content = isExpanded ? (
    <div className="whats-included-section__content">
      {isMobile && (
        <button
          className="whats-included-section__close-btn"
          onClick={() => setIsExpanded(false)}
          aria-label="Close"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="14" cy="14" r="13" fill="#F1F1F1" />
            <path
              d="M18 10L10 18"
              stroke="#494745"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M10 10L18 18"
              stroke="#494745"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
      <div className="whats-included-section__banner">
        <Image
          src="/icons/four-edge-star.svg"
          alt="Star"
          width={14}
          height={14}
          className="whats-included-section__star"
        />
        <span className="whats-included-section__banner-text">
          {t("vipPackageIncludes")}
        </span>
        <Image
          src="/icons/four-edge-star.svg"
          alt="Star"
          width={14}
          height={14}
          className="whats-included-section__star"
        />
      </div>
      <div className="whats-included-section__grid">
        {items.map((item, index) => (
          <div
            key={index}
            className="whats-included-section__card"
            onClick={
              isMobile
                ? () => setFlippedCard(flippedCard === index ? null : index)
                : undefined
            }
          >
            <div
              className={cn(
                "whats-included-section__card-inner",
                isMobile &&
                  flippedCard === index &&
                  "whats-included-section__card-inner--flipped"
              )}
            >
              <div className="whats-included-section__card-front">
                <div className="whats-included-section__card-image">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="whats-included-section__card-text">
                  {item.title}
                </p>
              </div>
              <div className="whats-included-section__card-back">
                <div className="whats-included-section__card-back-content">
                  <h3 className="whats-included-section__card-back-title">
                    {item.details.title}:{" "}
                    <span className="whats-included-section__card-back-description">
                      {item.details.description}
                    </span>
                  </h3>
                </div>
                <p className="whats-included-section__card-text">
                  {item.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : null;

  if (isMobile) {
    return (
      <div className="whats-included-section--mobile-wrapper">
        {/* Content panel floats above the header */}
        {content}
        {/* Header bar always stays the same shape at the bottom */}
        <div className="whats-included-section whats-included-section--mobile-header">
          {header}
        </div>
      </div>
    );
  }

  return (
    <div className="whats-included-section min-w-0 w-full max-w-full">
      {header}
      {content}
    </div>
  );
}
