import { cn } from "@/lib/utils";
import styles from "@/styles/scss/carousel.module.scss";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
export type MediaType = "image" | "video";

export type Media = {
  src: string;
  type: MediaType;
  alt: string;
  title?: string;
  thumbnailSrc?: string;
};

type LightboxProps = {
  isEmbedded?: false;
  isOpen: boolean;
  onClose: () => void;
};

type EmbeddedProps = {
  isEmbedded: true;
  isOpen?: boolean;
  onClose?: () => void;
};

export type MediaCarouselLightboxProps = {
  mediaItems: Media[];
  initialIndex?: number;
  className?: string;
} & (LightboxProps | EmbeddedProps);

const MediaContent = ({ mediaItem }: { mediaItem: Media }) => {
  if (mediaItem.type === "video") {
    return (
      <div className="relative w-full h-full bg-black flex items-center justify-center">
        <video
          src={mediaItem.src}
          controls
          className="max-w-full max-h-full object-contain z-10"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black">
      <div className="relative w-full h-full z-10 flex items-center justify-center">
        <Image
          src={mediaItem.src}
          alt={mediaItem.alt}
          className="object-cover"
          fill
          priority
          quality={90}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1024px"
        />
      </div>
    </div>
  );
};

export default function MediaCarousel({
  mediaItems,
  isOpen,
  onClose,
  className = "",
  initialIndex = 0,
  isEmbedded = false,
}: MediaCarouselLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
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
  const minSwipeDistance = 30;

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Auto-scroll active thumbnail into view on mobile
  const scrollActiveThumbnail = useCallback(() => {
    const container = thumbnailsRef.current;
    if (!container) return;
    const activeThumb = container.children[currentIndex] as
      | HTMLElement
      | undefined;
    if (!activeThumb) return;

    const containerLeft = container.scrollLeft;
    const containerWidth = container.clientWidth;
    const thumbLeft = activeThumb.offsetLeft;
    const thumbWidth = activeThumb.offsetWidth;

    // Center the active thumbnail within the container
    const scrollTo = thumbLeft - containerWidth / 2 + thumbWidth / 2;
    container.scrollTo({ left: scrollTo, behavior: "smooth" });
  }, [currentIndex]);

  const hasMultiple = mediaItems.length > 1;
  const lastIndex = mediaItems.length - 1;
  const canGoPrev = hasMultiple && currentIndex > 0;
  const canGoNext = hasMultiple && currentIndex < lastIndex;

  const goToNext = useCallback(() => {
    setCurrentIndex((i) => (i < lastIndex ? i + 1 : i));
  }, [lastIndex]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((i) => (i > 0 ? i - 1 : i));
  }, []);

  const currentMedia = mediaItems[currentIndex];

  // Touch swipe handlers (mobile)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart) return;
    const currentX = e.targetTouches[0].clientX;
    const currentY = e.targetTouches[0].clientY;
    const distanceX = Math.abs(touchStart.x - currentX);
    const distanceY = Math.abs(touchStart.y - currentY);
    const totalDistance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    // Only set touchEnd if movement is significant (at least 10px) to avoid accidental taps
    if (totalDistance >= 10) {
      setTouchEnd({
        x: currentX,
        y: currentY,
      });
      // Prevent scrolling if horizontal swipe
      if (distanceX > distanceY) {
        e.preventDefault();
      }
    }
  };

  const handleTouchEnd = () => {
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

    // Require a minimum swipe distance
    if (totalDistance < minSwipeDistance) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

    const isLeftSwipe = distanceX > 0;
    const isRightSwipe = distanceX < 0;
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

    // Only trigger if horizontal swipe is more significant than vertical
    if (!isVerticalSwipe) {
      if (isLeftSwipe) {
        goToNext();
      } else if (isRightSwipe) {
        goToPrev();
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Mouse drag handlers (desktop)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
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

    const handleMouseUp = (e: MouseEvent) => {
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

      // Require a minimum swipe distance
      if (totalDistance >= minSwipeDistance) {
        const isLeftSwipe = distanceX > 0;
        const isRightSwipe = distanceX < 0;
        const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

        if (!isVerticalSwipe) {
          if (isLeftSwipe) {
            goToNext();
          } else if (isRightSwipe) {
            goToPrev();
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
  }, [isDragging, mouseStart, mouseEnd, hasMultiple, goToNext, goToPrev]);

  useEffect(() => {
    if (!hasMultiple) return;
    scrollActiveThumbnail();
  }, [scrollActiveThumbnail, hasMultiple]);

  if (!isEmbedded && !isOpen) return null;
  if (!mediaItems.length) return null;

  return (
    <div className="relative w-full flex flex-col items-center">
      {!isEmbedded && onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
        >
          <X className="size-6" />
        </button>
      )}

      {/* MAIN VIEWPORT */}
      <div className="relative w-full max-w-5xl ">
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-3xl h-75 md:h-100 2xl:h-136",
            styles["custom-shadow"],
            className
          )}
        >
          <div
            className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
            style={{ touchAction: "pan-y" }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
          >
            <MediaContent mediaItem={currentMedia} />
          </div>

          {canGoPrev && (
            <button
              type="button"
              onClick={goToPrev}
              className="absolute group left-4 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-colors bg-white hover:bg-(--brand-orange)"
              aria-label="Previous image"
            >
              <ArrowLeft
                className="size-3.5 text-(--brand-orange) w-6 group-hover:text-white"
                aria-hidden
              />
            </button>
          )}

          {canGoNext && (
            <button
              type="button"
              onClick={goToNext}
              className="absolute group right-4 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-colors bg-white hover:bg-(--brand-orange)"
              aria-label="Next image"
            >
              <ArrowRight
                className="size-3.5 text-(--brand-orange) w-6 group-hover:text-white"
                aria-hidden
              />
            </button>
          )}

          {currentMedia.title && (
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/70 to-transparent px-4 py-3 sm:px-6 sm:py-4">
              <p className="text-white text-xs sm:text-sm md:text-base font-medium text-center truncate">
                {currentMedia.title}
              </p>
            </div>
          )}
        </div>
      </div>

      {hasMultiple && (
        <div className="mt-4 flex w-full justify-center">
          <div
            ref={thumbnailsRef}
            className="mx-auto flex max-w-11/12 gap-3 overflow-x-scroll pb-2 scrollbar-hide"
          >
            {mediaItems.map((media, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                  index === currentIndex
                    ? "border-(--brand-orange)"
                    : "border-transparent opacity-100"
                )}
              >
                <Image
                  src={media.thumbnailSrc || media.src}
                  alt={media.alt}
                  className="h-full w-full object-cover"
                  width={160}
                  height={112}
                  quality={80}
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
