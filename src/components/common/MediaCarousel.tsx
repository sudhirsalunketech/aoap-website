import { Play, X } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import RightArrow from "../../../public/images/svg/arrow-forward.svg";
import LeftArrow from "../../../public/images/svg/back-arrow.svg";

// --- TYPES ---
export type MediaType = "image" | "video";

export type Media = {
  src: string | StaticImageData;
  type: MediaType;
  alt: string;
  thumbnailSrc?: string | StaticImageData;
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
export type MediaCarouselProps = {
  mediaItems: Media[];
  initialIndex?: number;
} & (LightboxProps | EmbeddedProps);

// --- HELPER COMPONENT: MEDIA CONTENT ---
const MediaContent = ({
  mediaItem,
  isEmbedded,
}: {
  mediaItem: Media;
  isEmbedded: boolean;
}) => {
  // Extract string URL for the video tag
  const srcUrl =
    typeof mediaItem.src === "string" ? mediaItem.src : mediaItem.src.src;

  if (mediaItem.type === "video") {
    return (
      <div className="relative w-full h-full bg-black flex items-center justify-center">
        <video
          src={srcUrl}
          controls
          className={`w-full h-full ${isEmbedded ? "object-cover" : "object-contain"}`}
        >
          Your browser does not support the video tag.
        </video>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <Image
        src={mediaItem.src}
        alt={mediaItem.alt}
        fill
        priority
        quality={95}
        sizes={isEmbedded ? "(max-width: 768px) 100vw, 600px" : "100vw"}
        // Logic: Embedded mode covers the box (no black bars), Lightbox mode shows full image
        className={`transition-all duration-500 ${isEmbedded ? "object-cover" : "object-contain"}`}
      />
    </div>
  );
};

// --- MAIN COMPONENT ---
export default function MediaCarousel(props: MediaCarouselProps) {
  const {
    mediaItems,
    isOpen = false,
    onClose,
    initialIndex = 0,
    isEmbedded = false,
  } = props;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Sync index when opening or changing props
  useEffect(() => {
    if (isOpen || isEmbedded) {
      setCurrentIndex(initialIndex);
    }
  }, [initialIndex, isOpen, isEmbedded]);

  if (!isEmbedded && !isOpen) return null;
  if (!mediaItems || mediaItems.length === 0) return null;

  const goToNext = () =>
    setCurrentIndex((prev) => (prev + 1) % mediaItems.length);
  const goToPrev = () =>
    setCurrentIndex(
      (prev) => (prev - 1 + mediaItems.length) % mediaItems.length
    );

  return (
    <div
      className={
        isEmbedded
          ? "relative w-full h-96 overflow-hidden bg-neutral-900 rounded-2xl group"
          : "fixed inset-0 z-[100] flex flex-col items-center justify-between bg-black/95 backdrop-blur-md p-4 md:p-8"
      }
    >
      {/* 1. Header Area (Close Button) */}
      {!isEmbedded && onClose && (
        <div className="w-full flex justify-end">
          <button
            onClick={onClose}
            className="p-3 text-white/70 hover:text-white hover:bg-white transition-colors bg-white/10 rounded-full"
          >
            <X size={24} className="bg-blck/70 " />
          </button>
        </div>
      )}

      {/* 2. Main Stage Area */}
      <div className="relative w-full flex-grow flex items-center justify-center overflow-hidden">
        {/* Navigation Arrows (Visible on hover in embedded, always in lightbox) */}
        <button
          onClick={goToPrev}
          className={`absolute left-4 z-20 p-2 md:p-3 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-opacity border border-white/10 ${
            isEmbedded ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          }`}
        >
          <Image
            src={LeftArrow}
            alt="rightIcon"
            height={28}
            width={28}
            className="text-yellow-400"
          />
        </button>

        {/* Content Container */}
        <div className="w-full h-full flex items-center justify-center">
          <MediaContent
            mediaItem={mediaItems[currentIndex]}
            isEmbedded={isEmbedded}
          />
        </div>

        <button
          onClick={goToNext}
          className={`absolute right-4 z-20 p-2 md:p-3 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-opacity border border-white/10 ${
            isEmbedded ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          }`}
        >
          <Image
            src={RightArrow}
            alt="rightIcon"
            height={28}
            width={28}
            className="text-yellow-400"
          />
        </button>
      </div>

      {/* 3. Thumbnails (Only show if multiple items) */}
      {mediaItems.length > 1 && (
        <div
          className={`w-full ${isEmbedded ? "absolute bottom-4 left-0" : "py-6"}`}
        >
          <div className="flex justify-center gap-2 px-4">
            {mediaItems.map((media, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`relative flex-shrink-0 rounded-md overflow-hidden transition-all duration-300 ${
                  isEmbedded ? "w-12 h-12" : "w-16 h-16 md:w-20 md:h-20"
                } ${
                  index === currentIndex
                    ? "ring-2 ring-yellow-400 scale-105"
                    : "opacity-50 hover:opacity-100 shadow-lg"
                }`}
              >
                <Image
                  src={media.thumbnailSrc || media.src}
                  alt={media.alt}
                  fill
                  className="object-cover"
                />
                {media.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play size={16} fill="white" className="text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
          {!isEmbedded && (
            <div className="text-center text-white/40 text-[10px] mt-4 tracking-[0.2em] uppercase">
              {currentIndex + 1} / {mediaItems.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
