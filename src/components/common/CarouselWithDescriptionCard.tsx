import styles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type CarouselHighlightItem = string | { label: string; href: string };

export interface CarouselWithDescriptionCardProps {
  title: string;
  subtitle?: string;
  description: string;
  hilightsTitle: string;
  highlights: CarouselHighlightItem[];
  images: string[];
  carouselPosition: "left" | "right";
  autoScroll?: boolean;
  scrollSpeed?: number; // pixels per frame (default ~0.5)
}

export const CarouselWithDescriptionCard = ({
  title,
  subtitle,
  description,
  hilightsTitle,
  highlights,
  images,
  carouselPosition,
  autoScroll = true,
  scrollSpeed = 0.5,
}: CarouselWithDescriptionCardProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const isCarouselLeft = carouselPosition === "left";
  const direction = carouselPosition === "right" ? -1 : 1;

  const paused = isPaused || isHovered || isTouching;

  const updateScrollButtons = useCallback(() => {
    const container = carouselRef.current;
    if (!container) return;
    const tolerance = 2;
    setCanScrollLeft(container.scrollLeft > tolerance);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth <
        container.scrollWidth - tolerance
    );
  }, []);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;
    container.addEventListener("scroll", updateScrollButtons, {
      passive: true,
    });
    updateScrollButtons();
    return () => container.removeEventListener("scroll", updateScrollButtons);
  }, [updateScrollButtons]);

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
                <li key={index} className={`text-sm`}>
                  {typeof item === "string" ? (
                    item
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-semibold`}
                    >
                      <span className="hover:underline"> {item.label}</span>
                    </a>
                  )}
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
          onTouchStart={() => setIsTouching(true)}
          onTouchEnd={() => setIsTouching(false)}
        >
          {/* Left Arrow — hidden on mobile, hover-only on desktop, disabled at start */}
          <button
            onClick={() => scrollByAmount("left")}
            disabled={!canScrollLeft}
            className={`hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 shadow-lg w-8 h-8 rounded-full items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white ${
              !canScrollLeft
                ? "!opacity-0 cursor-default pointer-events-none"
                : "cursor-pointer"
            }`}
            aria-label="Scroll left"
          >
            <Image
              src="/icons/back-arrow.svg"
              alt="Prev"
              width={14}
              height={14}
              style={{
                filter:
                  "invert(48%) sepia(92%) saturate(747%) hue-rotate(2deg) brightness(101%) contrast(101%)",
              }}
            />
          </button>

          {/* Right Arrow — hidden on mobile, hover-only on desktop, disabled at end */}
          <button
            onClick={() => scrollByAmount("right")}
            disabled={!canScrollRight}
            className={`hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 shadow-lg w-8 h-8 rounded-full items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white ${
              !canScrollRight
                ? "!opacity-0 cursor-default pointer-events-none"
                : "cursor-pointer"
            }`}
            aria-label="Scroll right"
          >
            <Image
              src="/icons/arrow-forward.svg"
              alt="Next"
              width={14}
              height={14}
            />
          </button>

          <div
            ref={carouselRef}
            className="flex gap-2 rounded-xl overflow-x-auto scrollbar-hide touch-pan-x"
            style={{ WebkitOverflowScrolling: "touch" }}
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
