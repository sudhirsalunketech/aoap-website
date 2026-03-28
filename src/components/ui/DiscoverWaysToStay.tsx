"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import ReadMoreLink from "../news-listing/ReadMoreLink";
import styles from "../../components/ui/styles/DiscoverWaysToStay.module.scss";

type AccommodationType = {
  id: string;
  name: string;
  subtitle: string;
  title: string;
  guests: string;
  description: string;
  image: string;
  images?: Array<{ src: string; type: "image"; alt: string }>;
  href: string;
  amenities: {
    icon: string;
    label: string;
    subLabel?: string;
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
    image: "/images/stays/luxury-family-cabins-1.webp",
    images: [
      {
        src: "/images/stays/luxury-family-cabins-1.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
      {
        src: "/images/stays/luxury-family-cabins-2.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
      {
        src: "/images/stays/luxury-family-cabins-3.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
      {
        src: "/images/stays/luxury-family-cabins-4.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
      {
        src: "/images/stays/luxury-family-cabins-5.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
      {
        src: "/images/stays/luxury-family-cabins-6.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
      {
        src: "/images/stays/luxury-family-cabins-7.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
      {
        src: "/images/stays/family-cabin-1.webp",
        type: "image",
        alt: "Family cabin exterior",
      },
    ],
    href: "/accommodations/family-cabins",
    amenities: [
      {
        icon: "/icons/bed-new.svg",
        label: "2 Bedrooms",
      },
      {
        icon: "/images/svg/fridge-2.svg",
        label: "Full Fridge",
      },
      {
        icon: "/images/svg/sofa.svg",
        label: "Sleeper Sofa",
        subLabel: "(sleeps 2 additional)",
      },
      {
        icon: "/icons/TV.svg",
        label: "TV/Wi-Fi",
      },
    ],
  },
  {
    id: "camping",
    name: "Luxury One Bedroom",
    subtitle: "Sleep in Comfort",
    title: "Luxury One Bedroom",
    guests: "Maximum 2 guests",
    description:
      "Experience the thrill of the track without sacrificing luxury. Our modern-rustic one-bedroom units offer easy access to every adventure while providing a peaceful, private sanctuary to recharge after a day of play.",
    image: "/images/luxury-one-bedroom.webp",
    images: [
      {
        src: "/images/cabin-images/cabin-image-7.webp",
        type: "image",
        alt: "Blue Duplex D Cabins Entrance",
      },
      {
        src: "/images/cabin-images/cabin-image-5.webp",
        type: "image",
        alt: "Blue Duplex D Cabins Entrance",
      },
      {
        src: "/images/discover-ways-to-stay.webp",
        type: "image",
        alt: "Blue Duplex D Cabins Entrance",
      },
      {
        src: "/images/cabin-images/cabin-image-1.webp",
        type: "image",
        alt: "Blue Duplex D Cabins Entrance",
      },
      {
        src: "/images/webp-images/luxury-bedroom.jpeg",
        type: "image",
        alt: "Blue Duplex D Cabins Entrance",
      },
    ],
    href: "/accommodations/luxury-one-bedrooms",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "King Size Bed",
      },
      {
        icon: "/images/svg/fridge-2.svg",
        label: "Full sized fridge",
      },
      {
        icon: "/icons/TV.svg",
        label: "TV/Wifi",
      },
      {
        icon: "/icons/full-bathroom.svg",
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
    image: "/images/stays/track-cabin-1.webp",
    images: [
      {
        src: "/images/stays/track-cabin-1.webp",
        type: "image",
        alt: "Trackside cabin exterior near track",
      },
      {
        src: "/images/stays/trackside-cabin-2.webp",
        type: "image",
        alt: "Trackside cabin interior",
      },
      {
        src: "/images/webp-images/pond-cabin-webp/trackside-cabin-4.webp",
        type: "image",
        alt: "Trackside cabin bedroom",
      },
      {
        src: "/images/stays/trackside-cabin-5.webp",
        type: "image",
        alt: "Trackside cabin bedroom",
      },
    ],
    href: "/accommodations/trackside-cabin",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "2 King Beds",
      },
      {
        icon: "/images/svg/fridge-2.svg",
        label: "Full Fridge",
      },
      {
        icon: "/images/svg/swimming-pool.svg",
        label: "Track & Pool Access",
      },
      {
        icon: "/images/svg/bathroom-new.svg",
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
    image: "/images/stays/duplex-one-bedroom-1.webp",
    images: [
      {
        src: "/images/stays/duplex-one-bedroom.webp",
        type: "image",
        alt: "Duplex One Bedroom exterior view",
      },
      {
        src: "/images/stays/duplex-one-bedroom-1.webp",
        type: "image",
        alt: "Duplex One Bedroom living area",
      },
      {
        src: "/images/stays/standard-one-bedrooms.webp",
        type: "image",
        alt: "Duplex One Bedroom exterior view",
      },
      {
        src: "/images/stays/details-image-2.webp",
        type: "image",
        alt: "Duplex One Bedroom interior",
      },
      {
        src: "/images/stays/duplex-one-bedroom-2.webp",
        type: "image",
        alt: "Duplex One Bedroom living area",
      },
      {
        src: "/images/stays/details-image-3.webp",
        type: "image",
        alt: "Duplex One Bedroom bedroom",
      },
    ],
    href: "/accommodations/standard-one-bedrooms",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "King Size Bed",
      },
      {
        icon: "/images/svg/bathroom-new.svg",
        label: "Full Bathroom",
      },
      {
        icon: "/images/svg/fridge.svg",
        label: "Mini Fridge",
      },
      {
        icon: "/icons/TV.svg",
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
    image: "/images/lakehouse-cabin.webp",
    images: [
      {
        src: "/images/lakehouse-cabin.webp",
        type: "image",
        alt: "Lakehouse cabin exterior",
      },
      {
        src: "/images/webp-images/pond-cabin-webp/pond-cabin-room.png",
        type: "image",
        alt: "Lakehouse cabin interior",
      },
      {
        src: "/images/webp-images/pond-cabin-webp/pond-cabin.png",
        type: "image",
        alt: "Lakehouse cabin interior",
      },
      {
        src: "/images/webp-images/pond-cabin-webp/pond-cabin-door.png",
        type: "image",
        alt: "Lakehouse cabin living area",
      },
      {
        src: "/images/webp-images/pond-cabin-webp/pond-cabin-porch.jpeg",
        type: "image",
        alt: "Lakehouse cabin bedroom",
      },
    ],
    href: "/accommodations/pond-cabin",
    amenities: [
      {
        icon: "/icons/bed.svg",
        label: "King Size Bed",
      },
      {
        icon: "/images/svg/pond.svg",
        label: "Personal Pond & Spacious Deck",
      },
      {
        icon: "/images/svg/kitchen-new.svg",
        label: "Full Kitchen",
      },
      {
        icon: "/images/svg/bathroom-new.svg",
        label: "Full Bathroom",
      },
    ],
  },
];

function MobileImageSlider({ acc }: { acc: AccommodationType }) {
  const accImages =
    acc.images && acc.images.length > 0
      ? acc.images
      : [{ src: acc.image, type: "image" as const, alt: acc.title }];
  const [accImageIndex, setAccImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const minSwipeDistance = 30;

  useEffect(() => {
    if (accImages.length <= 1) return;
    const interval = setInterval(() => {
      setAccImageIndex((prev) =>
        prev === accImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [accImages.length]);

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAccImageIndex(index);
  };

  const goToNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setAccImageIndex((prev) => (prev === accImages.length - 1 ? 0 : prev + 1));
  };

  const goToPrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setAccImageIndex((prev) => (prev === 0 ? accImages.length - 1 : prev - 1));
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (accImages.length <= 1) return;
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart) return;
    const currentX = e.targetTouches[0].clientX;
    const currentY = e.targetTouches[0].clientY;
    const distanceX = Math.abs(touchStart.x - currentX);
    const distanceY = Math.abs(touchStart.y - currentY);
    const totalDistance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    // Only set touchEnd if movement is significant (at least 10px) to avoid accidental taps
    if (totalDistance >= 10) {
      setTouchEnd({
        x: currentX,
        y: currentY,
      });
      // Prevent scrolling if horizontal swipe
      if (distanceX > distanceY) {
        e.preventDefault();
      }
    }
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const totalDistance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    // Require a minimum swipe distance
    if (totalDistance < minSwipeDistance) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

    const isLeftSwipe = distanceX > 0;
    const isRightSwipe = distanceX < 0;
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

    // Only trigger if horizontal swipe is more significant than vertical
    if (!isVerticalSwipe) {
      if (isLeftSwipe) {
        goToNextImage();
      } else if (isRightSwipe) {
        goToPrevImage();
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <div
      className="relative h-[272px] w-full overflow-hidden group"
      style={{ touchAction: "pan-y" }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {accImages.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-500 ${
            idx === accImageIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={img.src}
            alt={img.alt || acc.title}
            fill
            className="object-cover"
          />
        </div>
      ))}
      {accImages.length > 1 && (
        <>
          {/* Side arrows */}
          <button
            onClick={(e) => goToPrevImage(e)}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white rounded-full p-1.5 opacity-100 transition-opacity shadow-md"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={(e) => goToNextImage(e)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white rounded-full p-1.5 opacity-100 transition-opacity shadow-md"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
}

export default function DiscoverWaysToStay() {
  const [selectedId, setSelectedId] = useState("bunkhouse");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mouseStart, setMouseStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [mouseEnd, setMouseEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const [isDragging, setIsDragging] = useState(false);
  const minSwipeDistance = 30;

  const selected =
    accommodations.find((acc) => acc.id === selectedId) || accommodations[0];

  const images =
    selected.images && selected.images.length > 0
      ? selected.images
      : [{ src: selected.image, type: "image" as const, alt: selected.title }];

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  const goToNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToPrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const onDesktopMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    setMouseEnd(null);
    setMouseStart({
      x: e.clientX,
      y: e.clientY,
    });
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseStart) return;
      setMouseEnd({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!mouseStart) {
        setIsDragging(false);
        return;
      }

      if (!mouseEnd) {
        setIsDragging(false);
        setMouseStart(null);
        return;
      }

      const distanceX = mouseStart.x - mouseEnd.x;
      const distanceY = mouseStart.y - mouseEnd.y;
      const totalDistance = Math.sqrt(
        distanceX * distanceX + distanceY * distanceY
      );

      // Require a minimum swipe distance
      if (totalDistance >= minSwipeDistance) {
        const isLeftSwipe = distanceX > 0;
        const isRightSwipe = distanceX < 0;
        const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

        if (!isVerticalSwipe) {
          if (isLeftSwipe) {
            setCurrentImageIndex((prev) =>
              prev === images.length - 1 ? 0 : prev + 1
            );
          } else if (isRightSwipe) {
            setCurrentImageIndex((prev) =>
              prev === 0 ? images.length - 1 : prev - 1
            );
          }
        }
      }

      setIsDragging(false);
      setMouseStart(null);
      setMouseEnd(null);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, mouseStart, mouseEnd, images.length]);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedId]);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length, selectedId]);

  const handleMobileSelect = (id: string) => {
    setSelectedId(id);

    setTimeout(() => {
      document
        .getElementById("mobile-featured")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  return (
    <section className="pb-14 pt-10 w-full bg-white md:pb-24 px-0 sm:px-0 lg:px-0 pt-8">
      <div className="mx-auto max-w-[1800px] px-3">
        <h2
          className={`mb-12 text-center pb-6 text-3xl font-semibold ${styles.brandBlackText}`}
        >
          Discover Ways to Stay
        </h2>

        {/* ================= MOBILE ACCORDION  ================= */}
        <div className={`block md:hidden  mx-3 ${styles.surfacebg2}`}>
          {accommodations.map((acc, index) => {
            const isOpen = acc.id === selectedId;

            return (
              <div key={acc.id}>
                {/* Title Button – always mounted */}
                <button
                  onClick={() => setSelectedId(isOpen ? "" : acc.id)}
                  className={`py-6 w-full text-lg font-semibold text-center transition-colors duration-300
                   ${isOpen ? "hidden" : styles.brandBlackText}
                   ${index !== accommodations.length - 1 ? styles.bottomBorder : ""}
                   ${styles.syneSemibold}

            `}
                >
                  {acc.title}
                </button>

                {/* Curtain Panel – always mounted */}
                <div
                  className={`overflow-hidden transition-[max-height,opacity,transform] duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] transform-gpu ${
                    isOpen
                      ? "max-h-[900px] opacity-100 translate-y-0"
                      : "max-h-0 opacity-0 -translate-y-2"
                  }`}
                >
                  <div
                    className={`relative h-[60px] text-white py-4 text-center ${styles.mobileHeader}`}
                  >
                    <p className="font-semibold">{acc.title}</p>

                    <div
                      onClick={() => setSelectedId("")}
                      className="absolute left-1/2 -bottom-8 -translate-x-1/2 z-20 cursor-pointer"
                    >
                      <div
                        className={`flex h-15 w-15 items-center justify-center rounded-full ${styles.brandOrangeBg}`}
                      >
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

                  <MobileImageSlider acc={acc} />

                  <div
                    className={`-mt-22 mx-4 rounded-xl p-4 relative z-10 space-y-2 ${styles.surfacebg2}`}
                  >
                    <p className="text-xs">{acc.subtitle}</p>
                    <h3 className="text-3xl font-light">{acc.title}</h3>
                    <p className="text-xs font-semibold">
                      GUESTS: {acc.guests}
                    </p>

                    <p className="text-xs leading-[18px]">{acc.description}</p>

                    <div className="grid grid-cols-3 pt-3 gap-2">
                      {acc.amenities.map((a, i) => (
                        <div
                          key={i}
                          className={`flex flex-col items-center ${
                            i !== 0 ? styles.amenityDivider : ""
                          } ${i > 2 ? "hidden md:flex" : ""}`}
                        >
                          <div
                            className={`${styles.amenityIcon} ${styles.amenityIconMobile} mb-1`}
                            style={{
                              maskImage: `url(${a.icon})`,
                              WebkitMaskImage: `url(${a.icon})`,
                            }}
                          />
                          <span className="text-xs text-center">{a.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-center justify-center flex pt-1">
                      <ReadMoreLink
                        href={acc.href}
                        label="VIEW DETAILS"
                        labelClassName={`text-sm ${styles.brandOrangeText}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP VERSION */}
        <div className="hidden md:grid grid-cols-1 lg:pl-14 gap-0 md:grid-cols-[1fr_2fr_1.5fr] lg:grid-cols-[1fr_1.8fr_1.5fr] items-center">
          {/* LEFT COLUMN */}
          <div
            className={`w-full relative overflow-visible self-center ${styles.surfacebg2}`}
          >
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
                          ? `${styles.brandOrangeBg} pointer-events-none`
                          : `${styles.surfaceBg2} ${styles.surfaceHover}`
                      }`}
                    >
                      <span
                        className={`lg:pl-8 flex-1 text-md lg:text-lg text-left left-label py-6 font-semibold lg:pl-3 ${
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
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full  transition-none ${styles.brandOrangeBg}`}
                        >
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

          {/* MIDDLE COLUMN (IMAGE SLIDER) */}
          <div className="relative">
            <div className="relative h-[400px] w-full overflow-hidden rounded-3xl">
              <div className="relative w-full h-full">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === currentImageIndex ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div
                      className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
                      style={{ touchAction: "pan-y" }}
                      onMouseDown={onDesktopMouseDown}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt || selected.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 60vw, 100vw"
                      />
                    </div>
                  </div>
                ))}
              </div>
              {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-3">
                  <button
                    onClick={(e) => goToPrevImage(e)}
                    className="p-2 rounded-full bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white transition-colors flex items-center justify-center shadow-md"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={(e) => goToNextImage(e)}
                    className="p-2 rounded-full bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white transition-colors flex items-center justify-center shadow-md"
                    aria-label="Next image"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            className={`px-6 py-5 flex flex-col lg:gap-3 justify-between md:h-[300px] lg:h-[350px] overflow-auto w-full items-center text-left self-center ${styles.surfacebg2}`}
          >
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
                  className={`flex flex-col items-center justify-center text-center  ${
                    index !== 0 ? styles.amenityDivider : ""
                  }`}
                >
                  <div className="mb-2 mx-auto">
                    <div
                      className={`${styles.amenityIcon} ${styles.amenityIconDesktop}`}
                      style={{
                        maskImage: `url(${amenity.icon})`,
                        WebkitMaskImage: `url(${amenity.icon})`,
                      }}
                    />
                  </div>

                  <span className="h-6 md:text-xs lg:text-xs uppercase leading-none ml-1">
                    {amenity.label}
                    {amenity.subLabel && (
                      <span className="block text-[8px] normal-case font-normal whitespace-nowrap mt-1 ml-1">
                        {amenity.subLabel}
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-center mx-auto">
              <ReadMoreLink
                href={selected.href}
                label="VIEW DETAILS"
                labelClassName="text-[var(--brand-orange)] text-sm font-semibold"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
