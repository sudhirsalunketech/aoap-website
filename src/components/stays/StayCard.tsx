import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import ReadMoreLink from "@/components/news-listing/ReadMoreLink";
import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { type Media } from "@/components/amenities/mediaCarousel";

export type StayCardData = {
  id: string;
  image: string;
  imageAlt: string;
  images?: Media[];
  subtitle: string;
  title: string;
  guests: string;
  description: string;
  amenities: {
    icon?: ReactNode;
    imagePath?: string;
    imageAlt?: string;
    label: string;
  }[];
  link: string;
  layout: "image-left" | "image-right";
};

const SCROLLBAR_HIDE_STYLES = {
  scrollbarWidth: "none" as const,
  msOverflowStyle: "none" as const,
};

export default function StayCard({ data }: { data: StayCardData }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const isImageLeft = data.layout === "image-left";
  const imageOrder = isImageLeft ? "order-1 md:order-1" : "order-1 md:order-2";
  const contentOrder = isImageLeft
    ? "order-2 md:order-2"
    : "order-2 md:order-1";
  const contentRoundedClasses = isImageLeft
    ? "md:rounded-l-none md:rounded-r-lg"
    : "md:rounded-r-none md:rounded-l-lg";

  const images =
    data.images && data.images.length > 0
      ? data.images.filter((img) => img.type === "image")
      : [{ src: data.image, type: "image" as const, alt: data.imageAlt }];

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  const goToNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToPrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr]  md:gap-0 items-center">
      <div className={`${imageOrder} relative z-10`}>
        <Link
          href={data.link}
          className="block w-full h-[300px] md:h-[400px] relative rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity md:mb-0 -mb-8"
        >
          <div className="relative w-full h-full">
            {images.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt || data.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
            ))}
          </div>
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2 md:gap-3">
              <button
                onClick={(e) => goToPrevImage(e)}
                className="p-1.5 md:p-2 rounded-full bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white transition-colors flex items-center justify-center shadow-md"
                aria-label="Previous image"
              >
                <ChevronLeft size={14} className="md:w-4 md:h-4" />
              </button>
              <button
                onClick={(e) => goToNextImage(e)}
                className="p-1.5 md:p-2 rounded-full bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white transition-colors flex items-center justify-center shadow-md"
                aria-label="Next image"
              >
                <ChevronRight size={14} className="md:w-4 md:h-4" />
              </button>
            </div>
          )}
        </Link>
      </div>
      <div className={`${contentOrder} relative z-0 md:z-auto`}>
        <div
          className={`bg-[#F1F2E4] px-3 md:px-6 py-5 flex flex-col gap-2 lg:gap-2 justify-between md:h-[350px] md:overflow-y-auto overflow-y-visible h-auto w-full items-center text-left self-center rounded-lg scrollbar-hide ${contentRoundedClasses} md:pt-5 pt-12`}
          style={{
            ...SCROLLBAR_HIDE_STYLES,
            backgroundImage: 'url("/images/stay-bg.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <p className="text-xs text-[var(--brand-orange)] font-medium self-start">
            {data.subtitle}
          </p>
          <h3 className="md:text-3xl text-2xl !font-thin tracking-wider self-start">
            {data.title}
          </h3>
          <p className="text-[10px] font-bold text-var(--brand-black) self-start">
            GUESTS: {data.guests}
          </p>

          <p className="text-[10px] text-[var(--text-muted-dark)] leading-relaxed md:line-clamp-3 lg:line-clamp-5">
            {data.description}
          </p>

          <div className="grid grid-cols-3 md:grid-cols-4 items-center md:gap-3 lg:gap-0">
            {data.amenities.slice(0, 3).map((amenity, index) => (
              <div
                key={index}
                className={`flex flex-col lg:px-3 items-center justify-center text-center ${
                  index !== 0
                    ? "border-l border-gray-300 ml-2 md:ml-3 pl-2 md:pl-3"
                    : ""
                }`}
              >
                <div className="mb-2 flex items-center justify-center">
                  {amenity.imagePath ? (
                    <Image
                      src={amenity.imagePath}
                      alt={amenity.imageAlt || amenity.label}
                      width={32}
                      height={32}
                      className="object-contain"
                      style={{
                        filter:
                          "brightness(0) saturate(100%) invert(67%) sepia(23%) saturate(1094%) hue-rotate(5deg) brightness(96%) contrast(92%)",
                      }}
                    />
                  ) : (
                    <div className="[&_svg]:stroke-[#AC8D56] [&_svg]:fill-[#AC8D56]">
                      {amenity.icon}
                    </div>
                  )}
                </div>
                <span className="text-[10px] md:text-[8px] lg:text-[10px] whitespace-nowrap">
                  {amenity.label}
                </span>
              </div>
            ))}
            {data.amenities.slice(3).map((amenity, index) => (
              <div
                key={index + 3}
                className="hidden md:flex flex-col lg:px-3 items-center justify-center text-center border-l border-gray-300 ml-3 pl-3"
              >
                <div className="mb-2 flex items-center justify-center">
                  {amenity.imagePath ? (
                    <Image
                      src={amenity.imagePath}
                      alt={amenity.imageAlt || amenity.label}
                      width={32}
                      height={32}
                      className="object-contain"
                      style={{
                        filter:
                          "brightness(0) saturate(100%) invert(67%) sepia(23%) saturate(1094%) hue-rotate(5deg) brightness(96%) contrast(92%)",
                      }}
                    />
                  ) : (
                    <div className="[&_svg]:stroke-[#AC8D56] [&_svg]:fill-[#AC8D56]">
                      {amenity.icon}
                    </div>
                  )}
                </div>
                <span className="text-[10px] md:text-[8px] lg:text-[10px] whitespace-nowrap">
                  {amenity.label}
                </span>
              </div>
            ))}
          </div>

          {/* <div className="rounded-md bg-[#EDE3CA] px-2 w-fit text-center mx-auto">
            <span className="text-[10px] font-semibold text-[var(--text-muted-dark)]">
              INCLUDES: 10+ Amenities
            </span>
          </div> */}

          <div className="text-center mx-auto">
            <ReadMoreLink
              href={data.link}
              label="VIEW DETAILS"
              labelClassName="text-[var(--brand-orange)] text-[10px] font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
