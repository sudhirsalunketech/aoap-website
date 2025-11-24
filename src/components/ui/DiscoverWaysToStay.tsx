"use client";

import Image from "next/image";
import { useState } from "react";

type AccommodationType = {
  id: string;
  name: string;
  subtitle: string;
  title: string;
  guests: string;
  description: string;
  image: string;
  amenities: {
    icon: React.ReactNode;
    label: string;
  }[];
};

const accommodations: AccommodationType[] = [
  {
    id: "duplex",
    name: "Duplex Cabins",
    subtitle: "Cozy Comfort Meets Rustic Charm",
    title: "Duplex Cabin",
    guests: "6 to 8",
    description:
      "Our Duplex F Cabins offer a peaceful and private retreat surrounded by nature. Perfect for couples or solo travelers seeking a cozy getaway. Each cabin features comfortable furnishings and essential amenities, allowing you to relax, recharge, and enjoy the serenity of the great outdoors.",
    image:
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=1200&auto=format&fit=crop",
    amenities: [
      {
        icon: (
          <Image
            src="/images/svg/bathtub.svg"
            alt="Private Bathroom"
            width={32}
            height={32}
            className="h-8 w-8"
            />
        ),
        label: "PRIVATE BATHROOM",
      },
      {
        icon: (
          <Image
            src="/images/svg/fridge.svg"
            alt="Mini Fridge"
            width={32}
            height={32}
            className="h-8 w-8"
            />
        ),
        label: "MINI FRIDGE",
      },
      {
        icon: (
          <Image
            src="/images/svg/microwave.svg"
            alt="Microwave"
            width={32}
            height={32}
            className="h-8 w-8"
            />
        ),
        label: "MICROWAVE",
      },
    ],
  },
  {
    id: "bunkhouse",
    name: "Bunkhouse Cabins",
    subtitle: "Group-Friendly Accommodations",
    title: "Bunkhouse Cabin",
    guests: "8 to 12",
    description:
      "Perfect for larger groups, our Bunkhouse Cabins provide comfortable shared accommodations with multiple bunk beds. Ideal for families, scout troops, or groups of friends looking for an affordable and fun stay.",
    image:
      "https://images.unsplash.com/photo-1512914890250-353c57f79de6?q=80&w=1200&auto=format&fit=crop",
    amenities: [
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
            />
          </svg>
        ),
        label: "SHARED BATHROOM",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        ),
        label: "BUNK BEDS",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        ),
        label: "COMMON AREA",
      },
    ],
  },
  {
    id: "dry",
    name: "Dry Cabins",
    subtitle: "Rustic Simplicity",
    title: "Dry Cabin",
    guests: "4 to 6",
    description:
      "Experience authentic cabin living with our Dry Cabins. These cozy accommodations offer the essentials for a comfortable stay while maintaining that rustic charm. Perfect for those who want to disconnect and enjoy nature.",
    image:
      "https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1200&auto=format&fit=crop",
    amenities: [
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
            />
          </svg>
        ),
        label: "WOOD STOVE",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
            />
          </svg>
        ),
        label: "WATER ACCESS",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        ),
        label: "COZY BEDS",
      },
    ],
  },
  {
    id: "modern",
    name: "Modern Cabins",
    subtitle: "Contemporary Comfort",
    title: "Modern Cabin",
    guests: "4 to 6",
    description:
      "Our Modern Cabins combine contemporary design with natural surroundings. Featuring sleek interiors, large windows, and modern amenities, these cabins offer a luxurious retreat in the heart of nature.",
    image:
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=1200&auto=format&fit=crop",
    amenities: [
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
            />
          </svg>
        ),
        label: "FULL BATHROOM",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
            />
          </svg>
        ),
        label: "KITCHENETTE",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        ),
        label: "TV & WIFI",
      },
    ],
  },
  {
    id: "rv",
    name: "RV Site",
    subtitle: "Home on Wheels",
    title: "RV Site",
    guests: "2 to 8",
    description:
      "Bring your home on wheels to our spacious RV sites. Each site includes full hookups, level pads, and easy access to all park amenities. Perfect for RV enthusiasts looking for a comfortable base camp.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1200&auto=format&fit=crop",
    amenities: [
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        ),
        label: "FULL HOOKUPS",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
        ),
        label: "LEVEL PADS",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
            />
          </svg>
        ),
        label: "SHADED SITES",
      },
    ],
  },
  {
    id: "camping",
    name: "Camping",
    subtitle: "Under the Stars",
    title: "Camping",
    guests: "2 to 6",
    description:
      "Experience the great outdoors with our scenic camping sites. Whether you prefer tent camping or need space for your camper, our sites offer beautiful views and easy access to trails and activities.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop",
    amenities: [
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
            />
          </svg>
        ),
        label: "FIRE RINGS",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        ),
        label: "PICNIC TABLES",
      },
      {
        icon: (
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="#A08D6B"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
            />
          </svg>
        ),
        label: "NEARBY RESTROOMS",
      },
    ],
  },
];

export default function DiscoverWaysToStay() {
  const [selectedId, setSelectedId] = useState("duplex");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const selected =
    accommodations.find((acc) => acc.id === selectedId) || accommodations[0];

  return (
    <section className="w-full bg-white py-24 px-0 sm:px-0 lg:px-0">
      <div className="mx-auto max-w-[1800px]">
        <h2 className="mb-12 text-center text-3xl font-semibold text-gray-800">
          Discover Ways to Stay
        </h2>

        <div className="grid grid-cols-1 gap-0 lg:grid-cols-[312px_1.2fr_0.9fr]">
          {/* LEFT COLUMN - updated */}
          <div
            className="bg-[#F5F5ED] rounded-3xl h-[350px] w-full mt-9 relative overflow-visible"
            aria-hidden={false}
          >
            {/* make the immediate container relative + overflow-visible */}
            <nav className="flex flex-col h-full justify-between relative overflow-visible">
              {accommodations.map((acc, index) => {
                const isSelected = acc.id === selectedId;
                return (
                  <div
                    key={acc.id}
                    className="flex-1 flex flex-col relative overflow-visible"
                  >
                    {/* button stays normal (no arrow inside) */}
                    <button
                      onClick={() => {
                        setSelectedId(acc.id);
                        setCurrentImageIndex(0);
                      }}
                      className={`group relative w-full h-full px-6 py-3 text-center text-lg font-semibold transition-colors flex items-center ${
                        isSelected
                          ? "bg-[#F7A840] text-white"
                          : "bg-[#F5F5ED] text-gray-800"
                      } hover:bg-[#F7A840] hover:text-white`}
                    >
                      <div className="flex items-center justify-between w-full pr-4">
                        <span className="flex-1 text-lg font-semibold group-hover:text-white">
                          {acc.name}
                        </span>
                      </div>
                    </button>

                    {/* arrow is a SIBLING of the button and absolutely positioned relative to this parent */}
                    {isSelected && (
                      <div
                        className="absolute -right-6 top-1/2 -translate-y-1/2 z-30 pointer-events-none"
                        aria-hidden
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7A840]">
                          <Image
                            src="/images/svg/book-your-section-image/arrow_forward.svg"
                            alt="Arrow forward"
                            width={15}
                            height={15}
                            className="w-5 h-5 booking-arrow-animation"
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

          {/* MIDDLE and RIGHT columns unchanged */}
          <div className="relative">
            <div className="relative h-[413px] w-full overflow-hidden rounded-3xl">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>
            <div className="mt-4 flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    index === currentImageIndex
                      ? "bg-gray-800"
                      : "border border-gray-300 bg-transparent"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="bg-[#F5F5ED] p-6 rounded-3xl flex flex-col justify-start h-[350px] overflow-auto w-full mt-9">
            <p className="mb-1 text-sm font-semibold text-gray-600">
              {selected.subtitle}
            </p>
            <h3 className="mb-2 text-2xl font-bold text-gray-800">
              {selected.title}
            </h3>
            <p className="mb-3 text-sm font-bold text-gray-800">
              GUESTS: {selected.guests}
            </p>
            <p className="mb-4 text-sm leading-relaxed text-gray-700 line-clamp-4 font-medium">
              {selected.description}
            </p>

            <div className="mb-3 flex items-center gap-9">
              {selected.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="mb-1 scale-90">{amenity.icon}</div>
                    <span className="text-xs font-semibold text-[#A08D6B] text-center leading-tight">
                    {amenity.label}
                  </span>
                  </div>
                  {index < selected.amenities.length - 1 && (
                    <div className="h-12 w-px bg-gray-300 mx-4" />
                  )}
                </div>
              ))}
            </div>

            <div className="mb-4 rounded-md bg-[#E0D7C0] px-4 py-2 text-center">
              <span className="text-xs font-semibold text-gray-800">
                INCLUDES: 20+ Amenities
              </span>
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800 transition-colors hover:text-[#F7A840]"
            >
              <span>VIEW DETAILS</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-gray-800">
                <svg
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
