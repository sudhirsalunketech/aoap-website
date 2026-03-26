"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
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
  /** Exact scrollport width — %/min-w-full in flex rows often peeks the next slide */
  const [slideWidthPx, setSlideWidthPx] = useState(0);
  const hasMultiple = media.length > 1;

  useEffect(() => {
    const node = scrollRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;

    const measure = () => {
      setSlideWidthPx(node.getBoundingClientRect().width);
    };
    measure();

    const ro = new ResizeObserver(() => measure());
    ro.observe(node);
    window.addEventListener("orientationchange", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", measure);
    };
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const w = slideWidthPx || container.getBoundingClientRect().width;
      if (!w) return;
      const newIndex = Math.round(scrollLeft / w);
      setActiveIndex(Math.min(newIndex, media.length - 1));
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [media.length, slideWidthPx]);

  useEffect(() => {
    if (!hasMultiple) return;
    const container = scrollRef.current;
    if (!container) return;

    const interval = window.setInterval(() => {
      const w = slideWidthPx || container.getBoundingClientRect().width;
      if (!w) return;
      const nextIndex = (activeIndex + 1) % media.length;

      container.scrollTo({
        left: nextIndex * w,
        behavior: "smooth",
      });
      setActiveIndex(nextIndex);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [activeIndex, hasMultiple, media.length, slideWidthPx]);

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const w = slideWidthPx || scrollRef.current.getBoundingClientRect().width;
    if (!w) return;
    scrollRef.current.scrollTo({
      left: index * w,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  const goToNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    scrollToIndex((activeIndex + 1) % media.length);
  };

  const goToPrev = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    scrollToIndex((activeIndex - 1 + media.length) % media.length);
  };

  return (
    <div className="relative w-full mt-18 md:mt-0">
      {/* Overlay buttons (Back, Heart, Share) */}
      {overlayContent && (
        <div className="absolute inset-x-0 top-0 z-10 px-4 pt-3">
          {overlayContent}
        </div>
      )}

      {/* Side inset without padding on the scroller — padding breaks % slide widths */}
      <div
        ref={scrollRef}
        className="flex w-full snap-x snap-mandatory overflow-x-auto"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {media.map((img, index) => (
          <div
            key={index}
            className="shrink-0 cursor-pointer snap-start"
            style={{
              width: slideWidthPx ? `${slideWidthPx}px` : "100%",
              flex: "0 0 auto",
            }}
            onClick={() => onImageClick?.(index)}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={img}
                alt={`Cabin image ${index + 1}`}
                fill
                className="object-cover"
                sizes="100vw"
                priority={index === 0}
              />
            </div>
          </div>
        ))}
      </div>

      {hasMultiple && (
        <>
          <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-1.5">
            {media.slice(0, Math.min(5, media.length)).map((_, index) => (
              <button
                key={index}
                type="button"
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-4 bg-white" : "w-2 bg-white/50"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  scrollToIndex(index);
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goToPrev}
            className="absolute left-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg"
            aria-label="Previous image"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg"
            aria-label="Next image"
          >
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </>
      )}
    </div>
  );
};

export default HeroCarousel;
