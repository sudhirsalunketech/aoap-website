"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type MediaItem = string | StaticImageData;

type HeroCarouselProps = {
  media: MediaItem[];
  onImageClick?: (index: number) => void;
};

const HeroCarousel = ({ media, onImageClick }: HeroCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Handle scroll to detect active slide
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const containerWidth = container.clientWidth;
      const newIndex = Math.round(scrollLeft / (containerWidth * 0.9));
      setActiveIndex(Math.min(newIndex, media.length - 1));
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [media.length]);

  return (
    <div className="relative w-full">
      {/* Carousel Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-2"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {media.map((img, index) => (
          <div
            key={index}
            className={`
              flex-shrink-0 snap-start cursor-pointer
              ${index === 0 ? "w-[90vw]" : "w-[75vw]"}
              ${index === media.length - 1 ? "mr-4" : ""}
            `}
            onClick={() => onImageClick?.(index)}
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src={img}
                alt={`Cabin image ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 75vw"
                priority={index === 0}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-1.5 mt-3">
        {media.slice(0, Math.min(5, media.length)).map((_, index) => (
          <button
            key={index}
            className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${activeIndex === index ? "bg-gray-800 w-4" : "bg-gray-300"}
            `}
            onClick={() => {
              scrollRef.current?.scrollTo({
                left: index * scrollRef.current.clientWidth * 0.9,
                behavior: "smooth",
              });
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
        {media.length > 5 && (
          <span className="text-xs text-gray-500 ml-1">
            +{media.length - 5}
          </span>
        )}
      </div>

      {/* View All Photos Button */}
      <button
        onClick={() => onImageClick?.(0)}
        className="absolute bottom-12 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium shadow-md"
      >
        View all {media.length} photos
      </button>
    </div>
  );
};

export default HeroCarousel;
