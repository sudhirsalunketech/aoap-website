"use client";

import Image from "next/image";
import { useState } from "react";
import ReadMoreLink from "../news-listing/ReadMoreLink";

type AccommodationType = {
  id: string;
  name: string;
  subtitle: string;
  title: string;
  guests: string;
  description: string;
  image: string;
  href: string;
  amenities: {
    icon: string;
    label: string;
  }[];
};

const accommodations: AccommodationType[] = [
  {
    id: "camping",
    name: "Luxury One Bedroom",
    subtitle: "Under the Stars",
    title: "Luxury One Bedroom",
    guests: "2 to 6",
    description:
      "Experience the great outdoors with our scenic camping sites. Whether you prefer tent camping or need space for your camper, our sites offer beautiful views and easy access to trails and activities.",
    image: "/images/luxury-one-bedroom.png",
    href: "/stays/luxury-one-bedrooms",
    amenities: [
      {
        icon: "/icons/private-bathroom.svg",
        label: "SHARED BATHROOM",
      },
      {
        icon: "/icons/bed.svg",
        label: "BUNK BEDS",
      },
      {
        icon: "/icons/power-cable.svg",
        label: "COMMON AREA",
      },
    ],
  },
  {
    id: "bunkhouse",
    name: "Family Cabins",
    subtitle: "BRAND NEW!",
    title: "Family Cabins",
    guests: "Maximum 2",
    description:
      "Unwind in elevated comfort in our brand new Luxury 1-Bedroom Cabin, thoughtfully designed for guests who value both space and style. This private retreat features two beautifully appointed bedrooms and a modern, spa-inspired bathroom, offering the perfect blend of relaxation, functionality, and sophistication.",
    image: "/images/family-cabin.png",
    href: "/stays/family-cabins",
    amenities: [
      {
        icon: "/icons/private-bathroom.svg",
        label: "SHARED BATHROOM",
      },
      {
        icon: "/icons/bed.svg",
        label: "BUNK BEDS",
      },
      {
        icon: "/icons/power-cable.svg",
        label: "COMMON AREA",
      },
    ],
  },
  {
    id: "modern",
    name: "Lakehouse Cabin",
    subtitle: "Simple, Rustic, & Serence",
    title: "Lakehouse Cabin",
    guests: "Maximum 2",
    description:
      "Discover the perfect blend of relaxation and convenience in our Lakehouse. Ideal for couples, each unit offers a cozy retreat with all the essentials. Enjoy peaceful surroundings, comfortable accommodations, and a true home-away-from-home.",
    image: "/images/lakehouse-cabin.png",
    href: "/stays/lakehouse-cabin",
    amenities: [
      {
        icon: "/icons/private-bathroom.svg",
        label: "SHARED BATHROOM",
      },
      {
        icon: "/icons/bed.svg",
        label: "BUNK BEDS",
      },
      {
        icon: "/icons/power-cable.svg",
        label: "COMMON AREA",
      },
    ],
  },
  {
    id: "rv",
    name: "Trackside Cabins",
    subtitle: "Simple, Rustic, & Serence",
    title: "Trackside Cabins",
    guests: "Maximum 4",
    description:
      "Cabin A7 offers a peaceful and private retreat surrounded by nature. Perfect for couples or solo travelers, it&apos;s equipped with cozy furnishings and essential amenities for a comfortable stay. Relax, recharge, and enjoy the serenity that Cabin A7 provides.",
    image: "/images/trackside-cabins.png",
    href: "/stays/trackside-cabin",
    amenities: [
      {
        icon: "/icons/private-bathroom.svg",
        label: "SHARED BATHROOM",
      },
      {
        icon: "/icons/bed.svg",
        label: "BUNK BEDS",
      },
      {
        icon: "/icons/power-cable.svg",
        label: "COMMON AREA",
      },
    ],
  },
  {
    id: "duplex-one-bedrooms",
    name: "Duplex One Bedrooms",
    subtitle: "Cozy Comfort Meets Rustic Charm",
    title: "Duplex One Bedrooms",
    guests: "6 to 8",
    description:
      "Duplex F Cabins offers a peaceful and private retreat surrounded by nature. Perfect for couples or solo travelers, it&apos;s equipped with cozy furnishings and essential amenities for a comfortable stay. Relax, recharge, and enjoy the serenity that F Cabins provides.",
    image: "/images/stays/duplex-one-bedroom.png",
    href: "/stays/duplex-one-bedrooms",
    amenities: [
      {
        icon: "/images/svg/bathtub.svg",
        label: "PRIVATE BATHROOM",
      },
      {
        icon: "/images/svg/fridge.svg",
        label: "MINI FRIDGE",
      },
      {
        icon: "/images/svg/microwave.svg",
        label: "MICROWAVE",
      },
    ],
  },
];

export default function DiscoverWaysToStay() {
  const [selectedId, setSelectedId] = useState("camping");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const selected =
    accommodations.find((acc) => acc.id === selectedId) || accommodations[0];

  return (
    <section className="w-full bg-white py-24 px-0 sm:px-0 lg:px-0">
      <div className="mx-auto max-w-[1800px]">
        <h2 className="mb-12 text-center pb-6 text-3xl font-semibold text-gray-800">
          Discover Ways to Stay
        </h2>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-[1fr_2fr_1.5fr] lg:grid-cols-[1fr_1.8fr_1.5fr] items-center">
          {/* LEFT COLUMN */}
          <div className="bg-[var(--surface-light)] rounded-3xl w-full relative overflow-visible self-center">
            <nav className="flex flex-col h-full relative">
              {accommodations.map((acc, index) => {
                const isSelected = acc.id === selectedId;

                return (
                  <div
                    key={acc.id}
                    className="flex-1 flex flex-col relative overflow-visible"
                  >
                    <button
                      onClick={() => {
                        setSelectedId(acc.id);
                        setCurrentImageIndex(0);
                      }}
                      className={`relative w-full h-full flex items-center px-6 ${
                        isSelected
                          ? "bg-[var(--brand-orange)] pointer-events-none"
                          : "bg-[#F5F5ED] hover:bg-[#EDEDDC]"
                      }`}
                    >
                      <span
                        className={`flex-1 text-md lg:text-lg text-left left-label py-6 font-semibold lg:pl-3 ${
                          isSelected ? "text-white" : "text-gray-800"
                        }`}
                      >
                        {acc.name}
                      </span>
                    </button>

                    {/* Arrow for selected */}
                    {isSelected && (
                      <div
                        className="absolute -right-6 top-1/2 -translate-y-1/2 z-30 pointer-events-none"
                        aria-hidden
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-orange)] transition-none">
                          <Image
                            src="/images/svg/book-your-section-image/arrow_forward.svg"
                            alt="Arrow forward"
                            width={15}
                            height={15}
                            className="w-5 h-5 booking-arrow-animation transition-none"
                          />
                        </div>
                      </div>
                    )}

                    {index < accommodations.length - 1 && (
                      <div className="h-px bg-gray-300" />
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* MIDDLE COLUMN (IMAGE) */}
          <div className="relative">
            <div className="relative h-[400px] w-full overflow-hidden rounded-3xl">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {accommodations.map((acc) => {
                const isActive = acc.id === selectedId;

                return (
                  <button
                    key={acc.id}
                    onClick={() => {
                      setSelectedId(acc.id);
                      setCurrentImageIndex(0);
                    }}
                    className={`h-2 w-2 rounded-full transition-all ${
                      isActive
                        ? "bg-black scale-110"
                        : "bg-white hover:bg-white"
                    }`}
                    aria-label={acc.name}
                  />
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="bg-[#F1F2E4] px-6 py-5 flex flex-col lg:gap-3 justify-between md:h-[300px] lg:h-[350px] overflow-auto w-full items-start text-left self-center">
            <p className="text-xs">{selected.subtitle}</p>

            <h3 className="text-3xl !font-thin tracking-wider">
              {selected.title}
            </h3>

            <p className="text-[10px] font-bold text-gray-800">
              GUESTS: {selected.guests}
            </p>

            <p className="text-[10px] text-[var(--text-muted-dark)] leading-relaxed md:line-clamp-3 lg:line-clamp-5">
              {selected.description}
            </p>

            <div className="grid grid-cols-3 items-center md:gap-3 lg:gap-0">
              {selected.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className={`flex flex-col lg:px-3 items-center justify-center text-center ${
                    index !== 0 ? "border-l border-gray-300" : ""
                  }`}
                >
                  <div className="mb-2 flex md:h-6 md:w-6 lg:h-8 lg:w-8 items-center justify-center">
                    <div
                      className="md:h-6 md:w-6 lg:h-8 lg:w-8"
                      style={{
                        backgroundColor: "#AC8D56",
                        maskImage: `url(${amenity.icon})`,
                        WebkitMaskImage: `url(${amenity.icon})`,
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                        maskPosition: "center",
                        WebkitMaskPosition: "center",
                      }}
                    />
                  </div>

                  <span className="text-[10px] md:text-[8px] lg:text-[10px] whitespace-nowrap">
                    {amenity.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-md bg-[#EDE3CA] px-2 w-fit text-center mx-auto">
              <span className="text-[10px] font-semibold text-[var(--text-muted-dark)]">
                INCLUDES: 20+ Amenities
              </span>
            </div>

            <div className="text-center mx-auto">
              <ReadMoreLink
                href={selected.href}
                label="VIEW DETAILS"
                labelClassName="text-[var(--brand-orange)] text-[10px] font-medium"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
