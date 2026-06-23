"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

import MediaCarousel from "@/components/common/MediaCarousel";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { AddonCarouselVariant, type AddonCarouselProps } from "@/types/addon";

import styles from "./styles/AddonCarousel.module.scss";

function AddonCarouselDetails({
  images,
  alt,
  initialIndex = 0,
  className = "",
}: AddonCarouselProps) {
  const mediaItems = useMemo(
    () =>
      images.map((src) => ({
        src,
        type: "image" as const,
        alt,
      })),
    [images, alt]
  );

  if (!mediaItems.length) return null;

  return (
    <div className={styles.wrapper}>
      <MediaCarousel
        isEmbedded
        mediaItems={mediaItems}
        initialIndex={initialIndex}
        className={cn(styles.viewport, className)}
      />
    </div>
  );
}

function AddonCarouselCard({
  images,
  alt,
  isMobile = false,
  className,
}: AddonCarouselProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const [mouseStart, setMouseStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [mouseEnd, setMouseEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const [isDragging, setIsDragging] = useState(false);
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const minSwipeDistance = 30;

  const showLogo = images.length === 0;

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [images.join(",")]);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  const goToNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const goToPrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart) return;
    const currentX = e.targetTouches[0].clientX;
    const currentY = e.targetTouches[0].clientY;
    const distanceX = Math.abs(touchStart.x - currentX);
    const distanceY = Math.abs(touchStart.y - currentY);
    const totalDistance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    if (totalDistance >= 10) {
      setTouchEnd({
        x: currentX,
        y: currentY,
      });
      if (distanceX > distanceY) {
        e.preventDefault();
      }
    }
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const totalDistance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    if (totalDistance < minSwipeDistance) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

    const isLeftSwipe = distanceX > 0;
    const isRightSwipe = distanceX < 0;
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

    if (!isVerticalSwipe) {
      if (isLeftSwipe) {
        goToNextImage();
      } else if (isRightSwipe) {
        goToPrevImage();
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const onDesktopMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    setMouseEnd(null);
    setMouseStart({
      x: e.clientX,
      y: e.clientY,
    });
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseStart) return;
      setMouseEnd({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleMouseUp = () => {
      if (!mouseStart) {
        setIsDragging(false);
        return;
      }

      if (!mouseEnd) {
        setIsDragging(false);
        setMouseStart(null);
        return;
      }

      const distanceX = mouseStart.x - mouseEnd.x;
      const distanceY = mouseStart.y - mouseEnd.y;
      const totalDistance = Math.sqrt(
        distanceX * distanceX + distanceY * distanceY
      );

      if (totalDistance >= minSwipeDistance) {
        const isLeftSwipe = distanceX > 0;
        const isRightSwipe = distanceX < 0;
        const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

        if (!isVerticalSwipe) {
          if (isLeftSwipe) {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
          } else if (isRightSwipe) {
            setCurrentImageIndex((prev) =>
              prev === 0 ? images.length - 1 : prev - 1
            );
          }
        }
      }

      setIsDragging(false);
      setMouseStart(null);
      setMouseEnd(null);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, mouseStart, mouseEnd, images.length]);

  useEffect(() => {
    return () => {
      if (wheelTimer.current) {
        clearTimeout(wheelTimer.current);
      }
    };
  }, []);

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isMobile || images.length <= 1) return;

    const isHorizontalScroll = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!isHorizontalScroll || Math.abs(e.deltaX) < 5) return;

    e.preventDefault();

    if (wheelTimer.current) return;
    wheelTimer.current = setTimeout(() => {
      wheelTimer.current = null;
    }, 300);

    if (e.deltaX > 0) {
      goToNextImage();
    } else {
      goToPrevImage();
    }
  };

  return (
    <div
      className={cn(
        "relative h-56 w-full overflow-hidden bg-off-white",
        className
      )}
      style={{ touchAction: "pan-y" }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onWheel={onWheel}
    >
      {showLogo ? (
        <div className="flex h-full items-center justify-center">
          <Logo variant="dark" className="h-12 w-30" wrapInLink={false} />
        </div>
      ) : (
        <>
          <div
            className="relative h-full w-full cursor-pointer select-none active:cursor-grabbing"
            onMouseDown={onDesktopMouseDown}
          >
            <Image
              src={images[currentImageIndex] || images[0]}
              alt={alt}
              fill
              className="object-cover"
            />
          </div>

          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-3 md:bottom-3 md:gap-2 2xl:bottom-4 2xl:gap-3">
              <button
                type="button"
                onClick={(e) => goToPrevImage(e)}
                className={cn(
                  "rounded-full bg-white text-[var(--brand-black)] shadow-md transition-colors hover:bg-[var(--brand-orange)] hover:text-white",
                  isMobile ? "p-1.5" : "md:p-1.5 2xl:p-2"
                )}
                aria-label="Previous image"
              >
                <ChevronLeft size={isMobile ? 18 : 14} />
              </button>
              <button
                type="button"
                onClick={(e) => goToNextImage(e)}
                className={cn(
                  "rounded-full bg-white text-[var(--brand-black)] shadow-md transition-colors hover:bg-[var(--brand-orange)] hover:text-white",
                  isMobile ? "p-1.5" : "md:p-1.5 2xl:p-2"
                )}
                aria-label="Next image"
              >
                <ChevronRight size={isMobile ? 18 : 14} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function AddonCarousel({
  variant = AddonCarouselVariant.Card,
  ...props
}: AddonCarouselProps) {
  if (variant === AddonCarouselVariant.Details) {
    return (
      <AddonCarouselDetails {...props} variant={AddonCarouselVariant.Details} />
    );
  }

  return <AddonCarouselCard {...props} variant={AddonCarouselVariant.Card} />;
}
