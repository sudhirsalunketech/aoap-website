import { COLORS } from "@/constants/colors";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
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

  const isCarouselLeft = carouselPosition === "left";
  const direction = carouselPosition === "right" ? -1 : 1;

  useEffect(() => {
    if (!autoScroll || !carouselRef.current) return;
    const container = carouselRef.current;
    const animate = () => {
      if (!isPaused) {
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
  }, [autoScroll, scrollSpeed, direction, isPaused]);

  return (
    <section className="w-full">
      <div
        className={`flex flex-col items-center gap-12 lg:flex-row ${
          isCarouselLeft ? "" : "lg:flex-row-reverse"
        }`}
      >
        {/* Description Card */}
        <div className="lg:w-1/2 w-full px-6">
          <div className="p-8">
            <h2 className="text-3xl font-semibold text-gray-900">{title}</h2>

            {subtitle && (
              <p
                className={`mt-2 font-medium`}
                style={{ color: COLORS.brandOrange }}
              >
                {subtitle}
              </p>
            )}

            <p className="mt-4 text-gray-600 leading-relaxed">{description}</p>

            <h2 className="text-2xl font-semibold text-gray-900 py-3">
              {hilightsTitle}
            </h2>

            <ul className="mt-6 space-y-2 list-disc list-outside pl-5 text-gray-700">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-gray-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Auto-scroll Carousel */}
        <div className="lg:w-1/2 w-full px-6">
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Duplicate images for infinite scrolling */}
            {[...images, ...images].map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative aspect-square w-[calc(50%-12px)] flex-shrink-0"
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
