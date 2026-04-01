"use client";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { useRef, useState } from "react";
import backArrow from "../../../public/images/svg/back-arrow-icon.svg";
import nextArrow from "../../../public/images/svg/next-arrow-icon.svg";

type CabinDescriptionProps = {
  overview?: string;
  description?: string;
  imageUrls?: string[];
};

const CabinDescription = ({
  overview,
  description,
  imageUrls = [],
}: CabinDescriptionProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const text =
    overview || description || "Description is not available for this cabin.";
  const safeImages = Array.isArray(imageUrls) ? imageUrls : [];
  const shouldTruncate = text.length > 220;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="mt-3 space-y-4 md:space-y-6 bg-white rounded-md shadow-sm p-4 md:p-6">
      <div>
        <h1 className={`${styles.sectionLabel} !text-xl md:!text-2xl`}>
          About this cabin
        </h1>

        <p
          className={`
              text-sm md:text-base text-gray-700 leading-relaxed mt-4
              ${!isExpanded ? "line-clamp-3 md:line-clamp-4" : ""}
            `}
        >
          {text}
        </p>

        {shouldTruncate && (
          <button
            type="button"
            onClick={() => setIsExpanded((v) => !v)}
            className="mt-3 px-5 py-2 text-sm font-medium text-black border border-[var(--pale-gray)] rounded-full hover:bg-gray-50 transition-colors"
          >
            {isExpanded ? "Show Less" : "Read More"}
          </button>
        )}
      </div>

      <div>
        <div className="w-full">
          <div className="flex mb-3 md:mb-4 justify-between items-center">
            <h1 className={`${styles.sectionLabel} !text-base md:!text-[18px]`}>
              Where you&apos;ll sleep
            </h1>
            <div className="flex gap-2 md:gap-3">
              <button
                type="button"
                onClick={() => scroll("left")}
                className="hover:opacity-75 transition p-1"
                aria-label="Previous room"
              >
                <Image
                  src={backArrow}
                  width={24}
                  height={24}
                  alt="back"
                  className="w-5 h-5 md:w-6 md:h-6"
                />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                className="hover:opacity-75 transition p-1"
                aria-label="Next room"
              >
                <Image
                  src={nextArrow}
                  width={24}
                  height={24}
                  alt="next"
                  className="w-5 h-5 md:w-6 md:h-6"
                />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x -mx-4 px-4 md:mx-0 md:px-0"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {safeImages.map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className="w-[240px] md:min-w-[300px] snap-start flex-shrink-0"
              >
                <div className="relative rounded-xl overflow-hidden shadow-sm">
                  <div className="relative w-full h-48 md:h-64">
                    <Image
                      src={src}
                      alt="Cabin image"
                      fill
                      sizes="(min-width: 768px) 300px, 240px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CabinDescription;
