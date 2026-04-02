import { X } from "lucide-react";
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

  const goToNext = () => setCurrentIndex((i) => (i + 1) % mediaItems.length);
  const goToPrev = () =>
    setCurrentIndex((i) => (i - 1 + mediaItems.length) % mediaItems.length);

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
    scrollActiveThumbnail();
  }, [scrollActiveThumbnail]);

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
        <div className="relative w-full h-[300px] md:h-[450px] lg:h-[500px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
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

          {/* PREV / NEXT BUTTONS */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 shadow-lg w-8 h-8 rounded-full flex items-center justify-center z-10 hover:bg-white transition-colors"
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

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 shadow-lg w-8 h-8 rounded-full flex items-center justify-center z-10 hover:bg-white transition-colors"
          >
            <Image
              src="/icons/arrow-forward.svg"
              alt="Next"
              width={14}
              height={14}
            />
          </button>

          {/* BOTTOM LABEL — hidden for now (avoid showing generic alt e.g. "Main view" from gallery) */}
          {/* {currentMedia.title && (
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/70 to-transparent px-4 py-3 sm:px-6 sm:py-4">
              <p className="text-white text-xs sm:text-sm md:text-base font-medium text-center truncate">
                {currentMedia.title}
              </p>
            </div>
          )} */}
        </div>
      </div>

      {/* THUMBNAILS STRIP */}
      <div
        className={`mt-4 w-full flex justify-center ${isEmbedded ? "hidden" : ""}`}
      >
        {" "}
        <div
          ref={thumbnailsRef}
          className="flex gap-3 overflow-x-auto md:overflow-x-visible pb-2 scrollbar-hide max-w-[calc(3*80px+2*12px)] md:max-w-none"
        >
          {mediaItems.map((media, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                index === currentIndex
                  ? "border-[#F5A039]"
                  : "border-transparent opacity-100"
              }`}
            >
              <Image
                src={media.thumbnailSrc || media.src}
                alt={media.alt}
                className="w-full h-full object-cover"
                width={160}
                height={112}
                quality={80}
                sizes="80px"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
