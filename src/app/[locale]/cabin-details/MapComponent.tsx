"use client";

import { Media } from "@/components/common/MediaCarousel";
import { MAP_PIN_IMAGES } from "@/constants/mapPinImages";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import React, { useMemo, useState } from "react";

const FALLBACK_PIN = MAP_PIN_IMAGES.CABINS[0] || "/images/default-booking.webp";

type MapComponentProps = {
  /** Same as catalog `productImages` — used for pin circle + gallery overlay */
  imageUrls?: string[];
  title?: string;
};

const MapComponent = ({ imageUrls = [], title }: MapComponentProps) => {
  const [isPinSelected, setIsPinSelected] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const safeUrls = useMemo(
    () => (Array.isArray(imageUrls) ? imageUrls.filter(Boolean) : []),
    [imageUrls]
  );

  const carouselMedia: Media[] = useMemo(() => {
    if (safeUrls.length > 0) {
      return safeUrls.map((src) => ({
        src,
        type: "image" as const,
        alt: "Cabin image",
      }));
    }
    return [
      {
        src: FALLBACK_PIN,
        type: "image" as const,
        alt: "Cabin",
      },
    ];
  }, [safeUrls]);

  const pinImageSrc = safeUrls[0] ?? FALLBACK_PIN;
  const label = title?.trim() ? title.trim() : "Cabins";

  const handlePinClick = () => {
    setIsPinSelected(true);
    setIsGalleryOpen(true);
    setCurrentImageIndex(0);
  };

  const handleGalleryClose = () => {
    setIsGalleryOpen(false);
    setIsPinSelected(false);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % carouselMedia.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + carouselMedia.length) % carouselMedia.length
    );
  };

  return (
    <>
      <div
        className="p-4 md:p-8 mt-4 md:mt-4 bg-white rounded-md shadow-sm md:shadow-none"
        id="map"
      >
        <h1
          className={`${styles.sectionLabel} !text-lg md:!text-2xl mb-3 md:mb-4`}
        >
          See this cabin on the Map
        </h1>
        <div className={`${styles.mapContainer} h-[300px] md:h-[360px]`}>
          <Image
            src={"/images/maps-and-directions-images/map-enhanced.png"}
            alt="map image"
            fill
            className="object-cover"
          />
          <div
            className={styles.cabinAreaPinWrap}
            style={{ left: "19%", top: "80%" }}
          >
            <button
              type="button"
              onClick={handlePinClick}
              className={styles.cabinAreaPinTrigger}
              aria-label="Open cabin photos"
              aria-pressed={isPinSelected}
            >
              <div
                className={`${styles.cabinAreaPinImage} ${
                  isPinSelected ? styles.cabinAreaPinImageSelected : ""
                }`}
              >
                <Image
                  src={pinImageSrc}
                  alt="Cabin pin"
                  fill
                  className="object-cover"
                  unoptimized={/^https?:\/\//.test(pinImageSrc)}
                />
              </div>
              <div className={styles.cabinAreaPinLine} />
              <div
                className={`${styles.cabinAreaPinLabel} max-w-[140px] truncate whitespace-nowrap`}
                title={label}
              >
                {label}
              </div>
            </button>
          </div>

          {isGalleryOpen && (
            <div className="absolute inset-0 z-20">
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative h-full w-full flex items-center justify-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleGalleryClose();
                  }}
                  className="absolute top-4 right-4 z-30 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-transparent shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition hover:bg-black/90 hover:scale-110"
                  aria-label="Close gallery"
                >
                  <Image
                    src="/icons/close-x.svg"
                    alt=""
                    width={12}
                    height={12}
                    aria-hidden="true"
                    unoptimized
                  />
                </button>

                <div className="relative z-20 w-full px-3 md:px-6">
                  <div className="mx-auto flex w-full max-w-[340px] md:max-w-[520px] items-center justify-between gap-3">
                    {carouselMedia.length > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#F1F1F1] shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition hover:scale-105"
                        aria-label="Previous image"
                      >
                        <Image
                          src="/icons/map-chevron-left.svg"
                          alt=""
                          width={20}
                          height={20}
                          aria-hidden="true"
                          unoptimized
                        />
                      </button>
                    ) : (
                      <div className="h-12 w-12" />
                    )}

                    <div className="flex flex-col items-center">
                      <div className="relative w-[110px] h-[150px] md:w-[170px] md:h-[230px] overflow-hidden rounded-md shadow-2xl">
                        <Image
                          src={carouselMedia[currentImageIndex].src}
                          alt={carouselMedia[currentImageIndex].alt}
                          fill
                          className="object-cover"
                          unoptimized={/^https?:\/\//.test(
                            carouselMedia[currentImageIndex].src
                          )}
                        />
                      </div>
                      <div className="mt-3 flex justify-center">
                        <span
                          className="rounded-md bg-white px-3 py-1 text-[10px] md:text-xs font-semibold uppercase text-black max-w-[220px] truncate whitespace-nowrap"
                          title={label}
                        >
                          {label}
                        </span>
                      </div>
                    </div>

                    {carouselMedia.length > 1 ? (
                      <button
                        type="button"
                        onClick={handleNextImage}
                        className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#F1F1F1] shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition hover:scale-105"
                        aria-label="Next image"
                      >
                        <Image
                          src="/icons/map-chevron-left.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="rotate-180"
                          aria-hidden="true"
                          unoptimized
                        />
                      </button>
                    ) : (
                      <div className="h-12 w-12" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MapComponent;
