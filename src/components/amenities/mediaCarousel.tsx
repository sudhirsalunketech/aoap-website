import { Play, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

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
      <video
        src={mediaItem.src}
        controls
        className="w-full h-full object-cover rounded-xl"
      />
    );
  }

  return (
    <Image
      src={mediaItem.src}
      alt={mediaItem.alt}
      className="w-full h-full object-cover rounded-xl"
      width="900"
      height="800"
    />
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

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  if (!isEmbedded && !isOpen) return null;
  if (!mediaItems.length) return null;

  const goToNext = () => setCurrentIndex((i) => (i + 1) % mediaItems.length);
  const goToPrev = () =>
    setCurrentIndex((i) => (i - 1 + mediaItems.length) % mediaItems.length);

  const currentMedia = mediaItems[currentIndex];

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* CLOSE BUTTON */}
      {!isEmbedded && onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/50 text-white p-2 rounded-full"
        >
          <X className="size-6" />
        </button>
      )}

      {/* MAIN IMAGE CARD */}
      <div className="relative w-full max-w-5xl mt-15 md:mt-0">
        {/* FIXED HEIGHT CONTAINER */}
        <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] rounded-2xl overflow-hidden">
          <MediaContent mediaItem={currentMedia} />

          {/* LEFT ARROW */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all duration-200 w-5 h-5 rounded-full flex items-center justify-center"
            aria-label="Previous"
          >
            <Image
              src="/icons/back-arrow.svg"
              alt="Previous"
              className="w-3 h-3"
              width="100"
              height="100"
              style={{
                filter:
                  "invert(48%) sepia(92%) saturate(747%) hue-rotate(2deg) brightness(101%) contrast(101%)",
              }}
            />
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all duration-200 w-5 h-5 rounded-full flex items-center justify-center"
            aria-label="Next"
          >
            <Image
              src="/icons/arrow-forward.svg"
              alt="Next"
              className="w-3 h-3"
              width="5"
              height="5"
              style={{
                filter:
                  "invert(48%) sepia(92%) saturate(747%) hue-rotate(2deg) brightness(101%) contrast(101%)",
              }}
            />
          </button>

          {/* CAPTION (MOBILE SAFE) */}
          <p className="absolute bottom-3 md:bottom-15 lg:bottom-20 left-1/2 -translate-x-1/2 text-xs text-white">
            {currentMedia.title || currentMedia.alt}
          </p>
        </div>
      </div>

      {/* THUMBNAILS */}
      <div className="rounded-xl px-4 py-2 md:py-3 flex gap-3 overflow-x-auto">
        {mediaItems.map((media, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`relative w-16 h-12 rounded-md overflow-hidden border-2 shrink-0 ${
              index === currentIndex
                ? "border-orange-500"
                : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <Image
              src={media.thumbnailSrc || media.src}
              alt={media.alt}
              className="w-full h-full object-cover"
              width="500"
              height="400"
            />

            {media.type === "video" && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <Play className="size-4 text-white" fill="white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
