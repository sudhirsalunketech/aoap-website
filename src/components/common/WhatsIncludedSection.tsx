"use client";

import { WhatsIncludedItem } from "@/data/whatsIncludedData";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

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
      className="whats-included-section__header-container flex items-center justify-center flex-col cursor-pointer !bg-[var(--accent-green)]"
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
      <div className="whats-included-section__banner !bg-green-100 font-normal">
        <div className="whats-included-section__star" /> {/* starIcon */}
        <span className="whats-included-section__banner-text !text-xs !text-[var(--accent-green)] ">
          {t("vipPackageIncludes")}
        </span>
        {/* starIcon */}
        <div className="whats-included-section__star" />
      </div>
      <div className="">
        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-7 gap-4 py-2">
            <div className="col-span-6 flex gap-2">
              <div className="flex items-center justify-center bg-gray-200 size-10 rounded-md min-h-10 p-2 flex-shrink-0">
                <div
                  className="item-icon-green w-full h-full"
                  style={{
                    maskImage: `url(${item.icon})`,
                    WebkitMaskImage: `url(${item.icon})`,
                  }}
                />
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-black font-bold">{item.title}</p>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
            <div className="flex items-center size-6 flex-shrink-0 ">
              <Image
                src="icons/green-tick-icon.svg"
                alt=""
                width={100}
                height={100}
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : null;

  if (isMobile) {
    return (
      <div className="whats-included-section--mobile-wrapper whats-included-section--listing-wave-accent">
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
    <div className="whats-included-section whats-included-section--listing-wave-accent min-w-0 w-full max-w-full">
      {header}
      {content}
    </div>
  );
}
