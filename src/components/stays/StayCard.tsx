import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import ReadMoreLink from "@/components/news-listing/ReadMoreLink";

export type StayCardData = {
  id: string;
  image: string;
  imageAlt: string;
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
  const isImageLeft = data.layout === "image-left";
  const imageOrder = isImageLeft ? "order-1 md:order-1" : "order-1 md:order-2";
  const contentOrder = isImageLeft
    ? "order-2 md:order-2"
    : "order-2 md:order-1";
  const contentRoundedClasses = isImageLeft
    ? "md:rounded-l-none md:rounded-r-lg"
    : "md:rounded-r-none md:rounded-l-lg";

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-5 md:gap-0 items-center">
      <div className={imageOrder}>
        <Link
          href={data.link}
          className="block w-full h-[300px] md:h-[400px] relative rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
        >
          <Image
            src={data.image}
            alt={data.imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </Link>
      </div>
      <div className={contentOrder}>
        <div
          className={`bg-[#F1F2E4] px-6 py-5 flex flex-col lg:gap-2 justify-between h-[350px] overflow-y-auto w-full items-center text-left self-center rounded-lg scrollbar-hide ${contentRoundedClasses}`}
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
          <h3 className="text-3xl !font-thin tracking-wider self-start">
            {data.title}
          </h3>
          <p className="text-[10px] font-bold text-gray-800 self-start">
            GUESTS: {data.guests}
          </p>

          <p className="text-[10px] text-[var(--text-muted-dark)] leading-relaxed md:line-clamp-3 lg:line-clamp-5">
            {data.description}
          </p>

          <div className="grid grid-cols-4 items-center md:gap-3 lg:gap-0">
            {data.amenities.map((amenity, index) => (
              <div
                key={index}
                className={`flex flex-col lg:px-3 items-center justify-center text-center ${
                  index !== 0 ? "border-l border-gray-300" : ""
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
          </div>

          <div className="rounded-md bg-[#EDE3CA] px-2 w-fit text-center mx-auto">
            <span className="text-[10px] font-semibold text-[var(--text-muted-dark)]">
              INCLUDES: 10+ Amenities
            </span>
          </div>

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
