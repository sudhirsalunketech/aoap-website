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
};

export default function WhatsIncludedSection({
  items,
}: WhatsIncludedSectionProps) {
  const t = useTranslations("Listings");
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="whats-included-section">
      <div className="whats-included-section__header-container flex items-center justify-center flex-col">
        <p className="whats-included-section__header-text">
          {t("whatsIncluded")}
        </p>
        <Image
          src="/images/svg/arrow-circle-down.svg"
          alt="Arrow Circle Down"
          width={19}
          height={19}
          className={cn(
            "transition-transform duration-300 cursor-pointer",
            isExpanded ? "rotate-180" : ""
          )}
          onClick={() => setIsExpanded(!isExpanded)}
        />
      </div>
      {isExpanded && (
        <div className="whats-included-section__content">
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
              <div key={index} className="whats-included-section__card">
                <div className="whats-included-section__card-inner">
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
      )}
    </div>
  );
}
