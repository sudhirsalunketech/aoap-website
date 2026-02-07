"use client";
import CabinImageGallery from "@/components/common/cabinDetails/CabinImageGallery";
import MediaCarousel, { Media } from "@/components/common/MediaCarousel";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { useState } from "react";
import heartIcon from "../../../../public/images/svg/heart-icon.svg";
import shareIcon from "../../../../public/images/svg/share-icon.svg";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";
import HeroCarousel from "./HeroCarousel";

const CabinGallery = () => {
  const [openModal, setOpenModal] = useState(false);
  const [initialIndex, setInitialIndex] = useState<number>(0);

  const OpenModalfn = (index: number) => {
    setInitialIndex(index);
    setOpenModal(true);
  };

  const allImages = [
    cabinDetailsData.images.main,
    ...cabinDetailsData.images.gallery,
  ];

  const CarouselMedia: Media[] = [
    {
      // Fix for the main image
      src: cabinDetailsData.images.main.src,
      type: "image",
      alt: "Main view",
    },
    ...cabinDetailsData.images.gallery.map(
      (img): Media => ({
        // Fix for gallery images (img is StaticImageData, needs .src)
        src: img.src,
        type: "image",
        alt: "Gallery photo",
      })
    ),
  ];

  return (
    <section id="photos">
      {/* Title and Actions */}
      <div className="flex items-center justify-between w-full px-2 md:pl-2 md:pr-6 mb-2 md:mb-0">
        {/* Left: Title */}
        <div
          className={`${styles.cabinLabel} !text-xl md:!text-[30px] !ml-0 md:!ml-[11px]`}
        >
          {cabinDetailsData.title}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <button className="flex items-center gap-1 text-sm cursor-pointer">
            <Image src={heartIcon} alt="save" width={14} height={14} />
            <span
              className={`${styles.TextLabel} !text-xs md:!text-sm hidden sm:inline`}
            >
              save
            </span>
          </button>

          <button className="flex items-center gap-1 text-sm cursor-pointer">
            <Image src={shareIcon} alt="share" width={14} height={14} />
            <span
              className={`${styles.TextLabel} !text-xs md:!text-sm hidden sm:inline`}
            >
              share
            </span>
          </button>
        </div>
      </div>

      {/* Mobile: Horizontal Scroll Snap Carousel (<768px) */}
      <div className="block md:hidden">
        <HeroCarousel
          media={allImages}
          onImageClick={(index) => OpenModalfn(index)}
        />
      </div>

      {/* Desktop: 5-Image Grid (>=768px) */}
      <div className="hidden md:block">
        <CabinImageGallery
          media={allImages}
          renderImage={(src, index, image) => (
            <div
              key={index}
              onClick={() => OpenModalfn(index)}
              className="cursor-pointer"
            >
              {image}
            </div>
          )}
        />
      </div>

      {/* On click carousel will open */}
      <MediaCarousel
        mediaItems={CarouselMedia}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        initialIndex={initialIndex}
        isEmbedded={false}
      />
    </section>
  );
};

export default CabinGallery;
