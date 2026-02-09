import styles from "@/styles/scss/foodSection.module.scss";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";

export interface CarouselWithDescriptionCardProps {
  title: string;
  subtitle?: string;
  description: string;
  hilightsTitle: string;
  highlights: string[];
  images: string[];
  carouselPosition: "left" | "right";
  autoScroll?: boolean;
  scrollSpeed?: number; // pixels per frame (default ~0.5)
}

export const CarouselWithDescriptionCard: React.FC<
  CarouselWithDescriptionCardProps
> = ({
  title,
  subtitle,
  description,
  hilightsTitle,
  highlights,
  images,
  carouselPosition,
  autoScroll = true,
  scrollSpeed = 0.5,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isCarouselLeft = carouselPosition === "left";
  const direction = carouselPosition === "right" ? -1 : 1;

  const paused = isPaused || isHovered;

  useEffect(() => {
    if (!autoScroll || !carouselRef.current) return;
    const container = carouselRef.current;
    const animate = () => {
      if (!paused) {
        container.scrollLeft += scrollSpeed * direction;

        // Infinite loop effect
        if (
          direction === 1 &&
          container.scrollLeft >= container.scrollWidth / 2
        ) {
          container.scrollLeft = 0;
        }
        if (direction === -1 && container.scrollLeft <= 0) {
          container.scrollLeft = container.scrollWidth / 2;
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [autoScroll, scrollSpeed, direction, paused]);

  const scrollByAmount = useCallback((dir: "left" | "right") => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const scrollAmount = container.clientWidth * 0.5;
    container.scrollBy({
      left: dir === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  }, []);

  return (
    <section className="w-full">
      <div
        className={`flex flex-col items-center gap-12 lg:flex-row ${
          isCarouselLeft ? "" : "lg:flex-row-reverse"
        }`}
      >
        {/* Description Card */}
        <div className="lg:w-[40%] w-full md:px-8 px-2">
          <div className="px-0 py-2 md:p-12">
            <h2
              className={`text-3xl md:font-semibold ${styles.brandBlackText}`}
            >
              {title}
            </h2>

            {subtitle && (
              <p className={`mt-2 font-medium ${styles.brandOrange200Text}`}>
                {subtitle}
              </p>
            )}

            <p className={`mt-4 leading-relaxed text-sm ${styles.blackText}`}>
              {description}
            </p>

            <h2 className={`text-2xl py-3 ${styles.blackText}`}>
              {hilightsTitle}
            </h2>

            <ul
              className={`mt-6 space-y-2 pl-5 ${styles.blackText} ${styles.decimalList}`}
            >
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Auto-scroll Carousel */}
        <div
          className="lg:w-[60%] w-full relative group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {/* Left Arrow — always visible on mobile, hover-only on desktop */}
          <button
            onClick={() => scrollByAmount("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </button>

          {/* Right Arrow — always visible on mobile, hover-only on desktop */}
          <button
            onClick={() => scrollByAmount("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 text-gray-800" />
          </button>

          <div
            ref={carouselRef}
            className="flex gap-2 overflow-hidden rounded-xl"
          >
            {/* Duplicate images for infinite scrolling */}
            {[...images, ...images].map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative aspect-square w-[calc(50%-12px)] flex-shrink-0 rounded-xl"
              >
                <Image
                  src={src}
                  alt={`carousel-${index}`}
                  fill
                  className="object-cover rounded-xl shadow-md"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
