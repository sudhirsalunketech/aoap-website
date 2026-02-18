"use client";

import Image, { StaticImageData } from "next/image";
import React, { useEffect, useRef, useState } from "react";

type MediaItem = string | StaticImageData;

type HeroCarouselProps = {
  media: MediaItem[];
  onImageClick?: (index: number) => void;
  overlayContent?: React.ReactNode;
};

const HeroCarousel = ({
  media,
  onImageClick,
  overlayContent,
}: HeroCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const firstChild = container.firstElementChild as HTMLElement | null;
      const itemWidth = firstChild
        ? firstChild.offsetWidth + 8
        : container.clientWidth;
      const newIndex = Math.round(scrollLeft / itemWidth);
      setActiveIndex(Math.min(newIndex, media.length - 1));
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [media.length]);

  return (
    <div className="relative w-full mt-18 md:mt-0">
      {/* Overlay buttons (Back, Heart, Share) */}
      {overlayContent && (
        <div className="absolute inset-x-0 top-0 z-10 px-4 pt-3">
          {overlayContent}
        </div>
      )}

      {/* Carousel Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-2 px-2"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {media.map((img, index) => (
          <div
            key={index}
            className="flex-shrink-0 snap-start cursor-pointer w-[92vw]"
            onClick={() => onImageClick?.(index)}
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src={img}
                alt={`Cabin image ${index + 1}`}
                fill
                className="object-cover"
                sizes="92vw"
                priority={index === 0}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots - Overlaid on image, above white card overlap */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {media.slice(0, Math.min(5, media.length)).map((_, index) => (
          <button
            key={index}
            className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${activeIndex === index ? "bg-white w-4" : "bg-white/50"}
            `}
            onClick={() => {
              if (!scrollRef.current) return;
              const firstChild = scrollRef.current
                .firstElementChild as HTMLElement | null;
              const itemWidth = firstChild
                ? firstChild.offsetWidth + 8
                : scrollRef.current.clientWidth;
              scrollRef.current.scrollTo({
                left: index * itemWidth,
                behavior: "smooth",
              });
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
