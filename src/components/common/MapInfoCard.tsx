import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

type Props = {
  title: string;
  images: string[];
  amenities: string[];
  path?: string;
  onClose: () => void;
};

export default function MapInfoCard({
  title,
  images,
  amenities,
  path,
  onClose,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMouseDragging, setIsMouseDragging] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const mouseStartX = useRef(0);
  const mouseEndX = useRef(0);
  const hasMouseMoved = useRef(false);

  const validImages = images.filter(
    (img): img is string => typeof img === "string" && img.startsWith("/")
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const goToNext = () => {
    setActiveIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (validImages.length <= 1) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 30;

    if (Math.abs(diff) < threshold) return;

    if (diff > 0) {
      // Swiped left → next image
      goToNext();
    } else {
      // Swiped right → previous image
      goToPrev();
    }
  };

  // Horizontal mouse-scroll cycles images
  const wheelTimer = useRef<NodeJS.Timeout | null>(null);
  const handleWheel = (e: React.WheelEvent) => {
    if (validImages.length <= 1) return;
    // Only react to horizontal scroll (deltaX)
    if (Math.abs(e.deltaX) < 5) return;
    e.preventDefault();

    // Debounce so one scroll gesture = one image change
    if (wheelTimer.current) return;
    wheelTimer.current = setTimeout(() => {
      wheelTimer.current = null;
    }, 300);

    if (e.deltaX > 0) goToNext();
    else goToPrev();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (validImages.length <= 1) return;
    if (e.button !== 0) return;
    setIsMouseDragging(true);
    hasMouseMoved.current = false;
    mouseStartX.current = e.clientX;
    mouseEndX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDragging) return;
    mouseEndX.current = e.clientX;
    if (Math.abs(mouseStartX.current - mouseEndX.current) > 4) {
      hasMouseMoved.current = true;
    }
  };

  const handleMouseDragEnd = () => {
    if (!isMouseDragging) return;

    const diff = mouseStartX.current - mouseEndX.current;
    const threshold = 30;
    setIsMouseDragging(false);

    if (Math.abs(diff) < threshold) return;
    if (diff > 0) goToNext();
    else goToPrev();
  };

  useEffect(() => {
    if (!isMouseDragging) return;

    const handleWindowMouseUp = () => {
      const diff = mouseStartX.current - mouseEndX.current;
      const threshold = 30;
      setIsMouseDragging(false);

      if (Math.abs(diff) < threshold) return;
      if (diff > 0) goToNext();
      else goToPrev();
    };

    window.addEventListener("mouseup", handleWindowMouseUp);
    return () => window.removeEventListener("mouseup", handleWindowMouseUp);
  }, [isMouseDragging, validImages.length]);

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (validImages.length <= 1) return;
    if (hasMouseMoved.current) {
      hasMouseMoved.current = false;
      return;
    }

    const target = e.target as HTMLElement;
    if (target.closest("button")) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const isLeftHalf = clickX < rect.width / 2;

    if (isLeftHalf) goToPrev();
    else goToNext();
  };

  return (
    <div className="relative w-[260px] sm:w-[320px] flex flex-col items-stretch">
      <Image
        src="/images/maps-and-directions-images/white-pin-top.png"
        alt="map-pin"
        width={280}
        height={18}
        className="absolute -top-[26px] sm:-top-8 left-0 w-full translate-y-0 sm:-translate-y-[2px] pointer-events-none select-none z-20"
      />

      <div
        className={`relative px-3 sm:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4 bg-white flex flex-col gap-2 sm:gap-3 font-poppins ${
          path ? "h-[320px] sm:h-[397px]" : "h-[280px] sm:h-[350px]"
        }`}
      >
        <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
          <h3 className="text-[17px] sm:text-[20px] font-black text-gray-800 leading-tight">
            {title}
          </h3>

          <button onClick={onClose} className="p-1 hover:opacity-70 transition">
            <Image
              src="/images/maps-and-directions-images/close.png"
              alt="Close"
              width={16}
              height={16}
            />
          </button>
        </div>

        <div
          className={`relative w-full h-[100px] sm:h-[140px] overflow-hidden rounded-[8px] touch-pan-y select-none ${
            validImages.length > 1
              ? isMouseDragging
                ? "cursor-grabbing"
                : "cursor-grab"
              : ""
          }`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseDragEnd}
          onMouseLeave={handleMouseDragEnd}
          onClick={handleImageClick}
        >
          <Image
            src={validImages[activeIndex] ?? "/images/default-booking.webp"}
            alt={title}
            fill
            className="object-cover transition-opacity duration-300"
            priority
            draggable={false}
          />

          {validImages.length > 1 && (
            <>
              <button
                onClick={goToPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 shadow-lg w-8 h-8 rounded-full flex items-center justify-center z-10 hover:bg-white transition-colors"
              >
                <Image
                  src="/icons/back-arrow.svg"
                  alt="Previous image"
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
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 shadow-lg w-8 h-8 rounded-full flex items-center justify-center z-10 hover:bg-white transition-colors"
              >
                <Image
                  src="/icons/arrow-forward.svg"
                  alt="Next image"
                  width={14}
                  height={14}
                />
              </button>
            </>
          )}
        </div>

        <div className="flex-1 overflow-y-auto pr-2 amenities-scroll">
          <p className="text-[11px] font-semibold text-black mb-2">AMENITIES</p>

          <ul className="space-y-1.5 text-[13px] text-[#374151]">
            {amenities.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-[#F97316] mt-[1px]">●</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {path && (
          <Link
            href={path}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            View Details →
          </Link>
        )}
      </div>

      <Image
        src="/images/maps-and-directions-images/white-pin-bottom.png"
        alt="img"
        width={280}
        height={26}
        className="absolute -bottom-[18px] sm:-bottom-2 left-0 w-full translate-y-0 sm:translate-y-[12px] pointer-events-none select-none z-20"
      />

      <style jsx>{`
        /* Chrome / Edge / Safari */
        .amenities-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .amenities-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .amenities-scroll::-webkit-scrollbar-thumb {
          background: #9a6b43; /* Figma-like brown */
          border-radius: 10px;
        }

        .amenities-scroll::-webkit-scrollbar-thumb:hover {
          background: #7f5534;
        }

        /* Firefox */
        .amenities-scroll {
          scrollbar-width: thin;
          scrollbar-color: #9a6b43 transparent;
        }
      `}</style>
    </div>
  );
}
