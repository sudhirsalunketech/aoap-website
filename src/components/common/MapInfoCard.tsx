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
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const validImages = images.filter(
    (img): img is string => typeof img === "string" && img.startsWith("/")
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 30;

    if (Math.abs(diff) < threshold) return;

    if (diff > 0) {
      // Swiped left → next image
      setActiveIndex((prev) =>
        prev === validImages.length - 1 ? 0 : prev + 1
      );
    } else {
      // Swiped right → previous image
      setActiveIndex((prev) =>
        prev === 0 ? validImages.length - 1 : prev - 1
      );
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

    if (e.deltaX > 0) {
      setActiveIndex((prev) =>
        prev === validImages.length - 1 ? 0 : prev + 1
      );
    } else {
      setActiveIndex((prev) =>
        prev === 0 ? validImages.length - 1 : prev - 1
      );
    }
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
          className="relative w-full h-[100px] sm:h-[140px] overflow-hidden rounded-[8px] touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
        >
          <Image
            src={validImages[activeIndex] ?? "/images/placeholder.jpg"}
            alt={title}
            fill
            className="object-cover transition-opacity duration-300"
            priority
          />

          {validImages.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? validImages.length - 1 : prev - 1
                  )
                }
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/50 text-white w-7 h-7 rounded-full flex items-center justify-center"
              >
                ‹
              </button>

              <button
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === validImages.length - 1 ? 0 : prev + 1
                  )
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/50 text-white w-7 h-7 rounded-full flex items-center justify-center"
              >
                ›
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
