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
    id: "bunkhouse",
    name: "Family Cabins",
    subtitle: "Vacation With The Whole Crew",
    title: "Family Cabins",
    guests: "Up to 6 guests",
    description:
      "Bring the whole crew together for the ultimate family retreat. Our 2-bedroom, 2-bathroom cabins offer the perfect balance of shared space and private comfort. With custom-designed convertible sleeper sofas, you can comfortably sleep up to six guests, making your world-class adventure both memorable and affordable.",
    image: "/images/stays/family-cabin-1.jpg",
    href: "/stays/family-cabins",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "2 Bedrooms",
      },
      {
        icon: "/icons/bed.svg",
        label: "Sleeper Sofa",
      },
      {
        icon: "/images/svg/fridge.svg",
        label: "Full Fridge",
      },
      {
        icon: "/icons/monitor.svg",
        label: "TV/Wi-Fi",
      },
    ],
  },
  {
    id: "camping",
    name: "Luxury One Bedroom",
    subtitle: "Sleep in Comfort",
    title: "Luxury One Bedroom",
    guests: "Maximun 2 guests",
    description:
      "Experience the thrill of the track without sacrificing luxury. Our modern-rustic one-bedroom units offer easy access to every adventure while providing a peaceful, private sanctuary to recharge after a day of play.",
    image: "/images/luxury-one-bedroom.png",
    href: "/stays/luxury-one-bedrooms",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "King Size Bed",
      },
      {
        icon: "/images/svg/fridge.svg",
        label: "Full sized fridge",
      },
      {
        icon: "/icons/monitor.svg",
        label: "TV/Wifi",
      },
      {
        icon: "/icons/private-bathroom.svg",
        label: "Full Bathroom",
      },
    ],
  },
  {
    id: "rv",
    name: "Trackside Cabins",
    subtitle: "Be in the Middle of the Action",
    title: "Trackside Cabins",
    guests: "Up to 4 guests",
    description:
      " Great for groups of couples or friend circles looking to stay close to the action. These cabins provide a comfortable, private retreat for four, perfectly situated so your whole group can get right into the action.",
    image: "/images/stays/track-cabin-1.png",
    href: "/stays/trackside-cabin",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "2 King Beds",
      },
      {
        icon: "/images/svg/fridge.svg",
        label: "Full Fridge",
      },
      {
        icon: "/icons/location-pin.svg",
        label: "Pool Access",
      },
      {
        icon: "/icons/private-bathroom.svg",
        label: "Full Bathroom",
      },
    ],
  },
  {
    id: "duplex-one-bedrooms",
    name: "Standard One Bedroom",
    subtitle: " Adventure with Your Inner Circle",
    title: "Standard One Bedroom",
    guests: "Maximum 2 guests",
    description:
      "The most affordable way to experience AOAP without compromising on comfort. These duplex style units are the perfect choice for couples or large groups of friends who want to stay together while maintaining their own private space. Each room offers a refined, hotel style layout with a premium king sized bed and modern essentials, serving as the ultimate basecamp for your all-inclusive journey.",
    image: "/images/stays/duplex-one-bedroom-1.jpg",
    href: "/stays/standard-one-bedrooms",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "King Size Bed",
      },
      {
        icon: "/icons/private-bathroom.svg",
        label: "Full Bathroom",
      },
      {
        icon: "/images/svg/fridge.svg",
        label: "Mini Fridge",
      },
      {
        icon: "/icons/monitor.svg",
        label: "TV/Wi-Fi",
      },
    ],
  },
  {
    id: "Private Deck Over the Water",
    name: "Pond Cabin",
    subtitle: "The Ultimate Romantic Getaway",
    title: "Pond Cabin",
    guests: "Maximum 2 guests",
    description:
      "The perfect escape for couples seeking privacy and scenery. Enjoy your own personal pond and a spacious deck that offers both serene water views and exciting glimpses of the track. This modern-rustic retreat features a king-sized bed and a full kitchen, providing everything you need for an intimate, self-contained adventure.",
    image: "/images/lakehouse-cabin.png",
    href: "/stays/pond-cabin",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "King Size Bed",
      },
      {
        icon: "/icons/location-pin.svg",
        label: "Personal Pond",
      },
      {
        icon: "/images/svg/kitchen.svg",
        label: "Full Kitchen",
      },
      {
        icon: "/icons/private-bathroom.svg",
        label: "Full Bathroom",
      },
    ],
  },
];

export default function DiscoverWaysToStay() {
  const [selectedId, setSelectedId] = useState("bunkhouse");

  const selected =
    accommodations.find((acc) => acc.id === selectedId) || accommodations[0];

  const handleMobileSelect = (id: string) => {
    setSelectedId(id);

    setTimeout(() => {
      document
        .getElementById("mobile-featured")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  return (
    <section className="pb-14 pt-10 w-full bg-white md:pb-24 lg:pt-0 px-0 sm:px-0 lg:px-0">
      <div className="mx-auto max-w-[1800px] px-3">
        <h2 className="mb-12 text-center pb-6 text-3xl font-semibold text-[var(--brand-black)]">
          Discover Ways to Stay
        </h2>

        {/* ================= MOBILE ACCORDION  ================= */}
        <div className="block md:hidden bg-[var(--surface-bg-2)] mx-3">
          {accommodations.map((acc, index) => {
            const isOpen = acc.id === selectedId;

            return (
              <div key={acc.id}>
                {/* Title Button – always mounted */}
                <button
                  onClick={() => setSelectedId(isOpen ? "" : acc.id)}
                  className={`py-6 w-full text-lg font-semibold text-center transition-colors duration-300
            ${isOpen ? "hidden" : "text-black"}
            ${
              index !== accommodations.length - 1
                ? "border-b border-[var(--surface-border-1)]"
                : ""
            }`}
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: "var(--font-weight-semibold)",
                  }}
                >
                  {acc.title}
                </button>

                {/* Curtain Panel – always mounted */}
                <div
                  className={`overflow-hidden transition-[max-height,opacity,transform] duration-1000 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] transform-gpu ${
                    isOpen
                      ? "max-h-[900px] opacity-100 translate-y-0"
                      : "max-h-0 opacity-0 -translate-y-2"
                  }`}
                >
                  <div className="relative h-[60px] bg-[var(--brand-orange)] text-white py-4 text-center">
                    <p className="font-semibold">{acc.title}</p>

                    <div
                      onClick={() => setSelectedId("")}
                      className="absolute left-1/2 -bottom-8 -translate-x-1/2 z-20 cursor-pointer"
                    >
                      <div className="flex h-15 w-15 items-center justify-center rounded-full bg-[var(--brand-orange)]">
                        <Image
                          src="/images/svg/book-your-section-image/arrow_forward.svg"
                          alt=""
                          width={14}
                          height={14}
                          className="rotate-90"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="relative h-[272px] w-full">
                    <Image
                      src={acc.image}
                      alt={acc.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="-mt-22 mx-4 bg-[var(--surface-bg-2)] rounded-xl p-4 relative z-10 space-y-2">
                    <p className="text-xs">{acc.subtitle}</p>
                    <h3 className="text-3xl font-light">{acc.title}</h3>
                    <p className="text-xs font-semibold">
                      GUESTS: {acc.guests}
                    </p>

                    <p className="text-xs leading-[18px]">{acc.description}</p>

                    <div className="grid grid-cols-4 pt-3 gap-2">
                      {acc.amenities.map((a, i) => (
                        <div
                          key={i}
                          className={`flex flex-col items-center ${
                            i !== 0 ? "border-l border-[#DDD6CA]" : ""
                          }`}
                        >
                          <div
                            className="h-15 w-13 mb-1"
                            style={{
                              backgroundColor: "#AC8D56",
                              maskImage: `url(${a.icon})`,
                              WebkitMaskImage: `url(${a.icon})`,
                              maskRepeat: "no-repeat",
                              WebkitMaskRepeat: "no-repeat",
                              maskPosition: "center",
                              WebkitMaskPosition: "center",
                            }}
                          />
                          <span className="text-xs text-center">{a.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#EDE3CA] rounded-xl px-4 py-2 w-fit mx-auto text-xs font-medium">
                      INCLUDES: 20+ Amenities
                    </div>

                    <div className="text-center justify-center flex pt-1">
                      <ReadMoreLink
                        href={acc.href}
                        label="VIEW DETAILS"
                        labelClassName="text-[var(--brand-orange)] text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP VERSION */}
        <div className="hidden md:grid grid-cols-1 pl-14 gap-0 md:grid-cols-[1fr_2fr_1.5fr] lg:grid-cols-[1fr_1.8fr_1.5fr] items-center">
          {/* LEFT COLUMN */}
          <div className="bg-[var(--surface-bg-2)] rounded-3xl w-full relative overflow-visible self-center">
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
                      }}
                      className={`relative w-full h-full flex items-center px-6 ${
                        isSelected
                          ? "bg-[var(--brand-orange)] pointer-events-none"
                          : "bg-[var(--surface-bg-2)] hover:bg-[#E8E9D8]"
                      }`}
                    >
                      <span
                        className={`pl-8 flex-1 text-md lg:text-lg text-left left-label py-6 font-semibold lg:pl-3 ${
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
          </div>

          {/* RIGHT COLUMN */}
          <div className="bg-[var(--surface-bg-2)] px-6 py-5 flex flex-col lg:gap-3 justify-between md:h-[300px] lg:h-[350px] overflow-auto w-full items-center text-left self-center">
            <p className="text-xs self-start">{selected.subtitle}</p>

            <h3 className="text-3xl !font-thin tracking-wider self-start">
              {selected.title}
            </h3>

            <p className="text-[10px] font-bold text-gray-800 self-start">
              GUESTS: {selected.guests}
            </p>

            <p className="text-[10px] text-[var(--text-muted-dark)] leading-relaxed md:line-clamp-3 lg:line-clamp-5">
              {selected.description}
            </p>

            <div className="grid grid-cols-4 items-center md:gap-3">
              {selected.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center justify-center text-center px-3 ${
                    index !== 0 ? "border-l border-gray-300" : ""
                  }`}
                >
                  <div className="mb-2 mx-auto">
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
                INCLUDES: 10+ Amenities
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
