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
        icon: "/icons/bed.svg",
        label: "2 King-Sized Beds",
      },
    ],
  },
  {
    id: "bunkhouse",
    name: "Family Cabins",
    subtitle: "All-Inclusive Family Getaway",
    title: "Family Cabins",
    guests: "Up to 4 guests",
    description:
      "Nowhere else delivers an all inclusive off-road resort experience built to thrill the whole family. At first light, the kids press up to the windows to watch the sun skim across five freshly groomed dirt tracks then, just minutes later (after fixing one helmet that somehow went on sideways), you're rolling out together and the first laughs and screams of the day fill the air.",
    image: "/images/stays/family-cabin-1.jpg",
    href: "/stays/family-cabins",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "2 King-Sized Beds",
      },
      {
        icon: "/icons/air-conditioning.svg",
        label: "Air Conditioning",
      },
      {
        icon: "/icons/private-bathroom.svg",
        label: "Private Bathroom",
      },
    ],
  },
  {
    id: "Private Deck Over the Water",
    name: "Lake Cabin",
    subtitle: "Private Deck Over the Water",
    title: "Lake Cabin",
    guests: "Maximum 2 guests",
    description:
      "Begin your day on a private deck overlooking the water as the sun rises across the lake, calm and still while just beyond, the curves and jumps of AOA Park's race tracks hint at the adrenaline ahead. This lakeside cabin offers a rare balance: a peaceful, secluded retreat paired with one of the most immersive all-inclusive off-road experiences in the country.",
    image: "/images/lakehouse-cabin.png",
    href: "/stays/lakehouse-cabin",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "1 King-Sized Bed",
      },
      {
        icon: "/icons/air-conditioning.svg",
        label: "Air Conditioning",
      },
      {
        icon: "/images/svg/kitchen.svg",
        label: "Kitchen",
      },
    ],
  },
  {
    id: "rv",
    name: "Trackside Standard Cabin",
    subtitle: "Steps From The Start Lines",
    title: "Trackside Standard Cabin",
    guests: "Up to 4 guests",
    description:
      "Wake up to the sound of engines and the first light brushing across five freshly groomed dirt race tracks just steps from your door. This is the only cabin at AOA Park located trackside, designed for guests who want to maximize ride time without giving up comfort. Step outside, gear up, and roll straight onto the track before most resorts have finished brewing coffee.",
    image: "/images/stays/track-cabin-1.png",
    href: "/stays/trackside-cabin",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "2 King-Sized Beds",
      },
      {
        icon: "/icons/air-conditioning.svg",
        label: "Air Conditioning",
      },
      {
        icon: "/icons/private-bathroom.svg",
        label: "Private Bathroom",
      },
    ],
  },
  {
    id: "duplex-one-bedrooms",
    name: "Duplex One Bedrooms",
    subtitle: "All-Inclusive Adventure Getaway",
    title: "Duplex One Bedrooms",
    guests: "Maximum 2 guests",
    description:
      "Everything you need for an unforgettable off-road getaway, wrapped into one smart, all inclusive stay. As morning light filters through the trees, the sound of warm up laps sets the tone for the day. Coffee, a hot all you can eat breakfast, and within minutes you're geared up visor down, gloves tight, and launching your first jump in a Polaris RZR.",
    image: "/images/stays/duplex-one-bedroom-1.jpg",
    href: "/stays/duplex-one-bedrooms",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "2 King-Sized Beds",
      },
      {
        icon: "/icons/private-bathroom.svg",
        label: "Private Bathroom",
      },
      {
        icon: "/images/svg/fridge.svg",
        label: "Mini Fridge",
      },
    ],
  },
];

export default function DiscoverWaysToStay() {
  const [selectedId, setSelectedId] = useState("camping");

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
    <section className="mt-12 py-14 w-full bg-white md:py-24 px-0 sm:px-0 lg:px-0">
      <div className="mx-auto max-w-[1800px] px-3">
        <h2 className="mb-12 text-center pb-6 text-3xl font-semibold text-[var(--brand-black)]">
          Discover Ways to Stay
        </h2>

        {/* ================= MOBILE ACCORDION (SAME UI) ================= */}
        <div className="block md:hidden bg-[#F5F5ED] rounded-xl mx-3">
          {accommodations.map((acc, index) => {
            const isOpen = acc.id === selectedId;

            return (
              <div key={acc.id}>
                {/* Title Button */}
                {!isOpen && (
                  <button
                    onClick={() => setSelectedId(acc.id)}
                    className={`py-6 w-full text-lg font-semibold text-center text-black ${
                      index !== accommodations.length - 1
                        ? "border-b border-[#DEDCCF]"
                        : ""
                    }`}
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontWeight: "var(--font-weight-semibold)",
                    }}
                  >
                    {acc.title}
                  </button>
                )}

                {/* SAME FEATURED CARD – NOW INSIDE ACCORDION */}
                {isOpen && (
                  <div className="overflow-hidden transition-all duration-500 ease-in-out mt-4">
                    <div className="relative  h-[65px] bg-[var(--brand-orange)] text-white py-4 text-center rounded-t-xl">
                      <p className="font-semibold">{acc.title}</p>

                      <div className="absolute left-1/2 -bottom-5 -translate-x-1/2 z-20">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-orange)]">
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

                    <div className="relative h-[240px] w-full">
                      <Image
                        src={acc.image}
                        alt={acc.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="-mt-10 mx-3 bg-[#F1F2E4] rounded-xl p-4 relative z-10 space-y-2">
                      <p className="text-xs">{acc.subtitle}</p>
                      <h3 className="text-4xl font-light">{acc.title}</h3>
                      <p className="text-xs font-bold">GUESTS: {acc.guests}</p>
                      <p className="text-xs leading-[18px]">
                        {acc.description}
                      </p>

                      <div className="grid grid-cols-3 pt-3">
                        {acc.amenities.map((a, i) => (
                          <div
                            key={i}
                            className={`flex flex-col items-center ${
                              i !== 0 ? "border-l border-gray-300" : ""
                            }`}
                          >
                            <div
                              className="h-7 w-7 mb-1"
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
                            <span className="text-xs text-center">
                              {a.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="bg-[#EDE3CA] rounded-full px-4 py-1 w-fit mx-auto text-xs font-semibold">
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
                )}
              </div>
            );
          })}
        </div>

        {/* DESKTOP VERSION */}
        <div className="hidden md:grid grid-cols-1 gap-0 md:grid-cols-[1fr_2fr_1.5fr] lg:grid-cols-[1fr_1.8fr_1.5fr] items-center">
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
                      }}
                      className={`relative w-full h-full flex items-center px-6 ${
                        isSelected
                          ? "bg-[var(--brand-orange)] pointer-events-none"
                          : "bg-[#F5F5ED] hover:bg-[#EDEDDC]"
                      }`}
                    >
                      <span
                        className={`pl-8 flex-1 text-md lg:text-lg text-center left-label py-6 font-semibold lg:pl-3 ${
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
          <div className="bg-[#F1F2E4] px-6 py-5 flex flex-col lg:gap-3 justify-between md:h-[300px] lg:h-[350px] overflow-auto w-full items-center text-left self-center">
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

            <div className="grid grid-cols-3 items-center md:gap-3">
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
