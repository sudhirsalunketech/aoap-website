"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Media = {
  src: string;
  alt: string;
};

export default function IntroCarousel({ mediaItems }: { mediaItems: Media[] }) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const hasMultiple = mediaItems.length > 1;

  const next = () => setCurrentIndex((i) => (i + 1) % mediaItems.length);

  const prev = () =>
    setCurrentIndex((i) => (i - 1 + mediaItems.length) % mediaItems.length);

  return (
    <div className="relative w-full">
      {/* IMAGE */}
      <div className="relative h-80 w-full overflow-hidden rounded-2xl md:h-96 lg:h-96">
        {mediaItems.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}

        {/* ARROWS */}
        {hasMultiple && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 rounded-full bg-primary-foreground/35 hover:bg-primary-foreground/50 backdrop-blur-sm text-foreground p-1.5 shadow-md transition-colors duration-300 lg:left-5 lg:p-2"
              aria-label="Previous image"
            >
              <ChevronLeft
                strokeWidth={2.5}
                className="h-4 w-4 text-foreground lg:h-5 lg:w-5"
              />
            </button>

            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 rounded-full bg-primary-foreground/35 hover:bg-primary-foreground/50 backdrop-blur-sm text-foreground p-1.5 shadow-md transition-colors duration-300 lg:right-5 lg:p-2"
              aria-label="Next image"
            >
              <ChevronRight
                strokeWidth={2.5}
                className="h-4 w-4 text-foreground lg:h-5 lg:w-5"
              />
            </button>
          </>
        )}

        {/* DOTS */}
        {hasMultiple && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 lg:bottom-6 lg:gap-4">
            {mediaItems.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "h-4 w-4 bg-primary-foreground lg:h-5 lg:w-5"
                    : "h-3 w-3 bg-primary-foreground/60 lg:h-4 lg:w-4"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
