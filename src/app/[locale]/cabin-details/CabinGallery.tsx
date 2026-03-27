"use client";
import CabinImageGallery from "@/components/common/cabinDetails/CabinImageGallery";
import MediaCarousel, { Media } from "@/components/common/MediaCarousel";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import heartIcon from "../../../../public/images/svg/heart-icon.svg";
import shareIcon from "../../../../public/images/svg/share-icon.svg";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";
import HeroCarousel from "./HeroCarousel";

type CabinGalleryProps = {
  mobileMetaSlot?: React.ReactNode;
  mobileGuestFavSlot?: React.ReactNode;
};

const CabinGallery = ({
  mobileMetaSlot,
  mobileGuestFavSlot,
}: CabinGalleryProps) => {
  const [openModal, setOpenModal] = useState(false);
  const [initialIndex, setInitialIndex] = useState<number>(0);
  const router = useRouter();

  const OpenModalfn = (index: number) => {
    setInitialIndex(index);
    setOpenModal(true);
  };

  const handleShare = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const shareUrl = window.location.href;
    const shareData = {
      title: cabinDetailsData.title,
      text: `Check out ${cabinDetailsData.title} at AOAP!`,
      url: shareUrl,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert("Link copied to clipboard!");
      });
    }
  };

  const allImages = [
    cabinDetailsData.images.main,
    ...cabinDetailsData.images.gallery,
  ];

  const CarouselMedia: Media[] = [
    {
      src: cabinDetailsData.images.main.src,
      type: "image",
      alt: "Main view",
    },
    ...cabinDetailsData.images.gallery.map(
      (img): Media => ({
        src: img.src,
        type: "image",
        alt: "Gallery photo",
      })
    ),
  ];

  return (
    <section id="photos">
      {/* Desktop: Title and Actions */}
      <div className="hidden md:flex items-center justify-between w-full md:pl-2 md:pr-6 md:mb-0">
        <div className={`${styles.cabinLabel} !text-[30px] !ml-[11px]`}>
          {cabinDetailsData.title}
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-sm cursor-pointer">
            <Image src={heartIcon} alt="save" width={14} height={14} />
            <span className={`${styles.TextLabel} !text-sm`}>save</span>
          </button>
          <button
            className="flex items-center gap-1 text-sm cursor-pointer"
            onClick={handleShare}
          >
            <Image src={shareIcon} alt="share" width={14} height={14} />
            <span className={`${styles.TextLabel} !text-sm`}>share</span>
          </button>
        </div>
      </div>

      {/* Mobile: Full-bleed carousel with overlay buttons */}
      <div className="block md:hidden -mx-4">
        <HeroCarousel
          media={allImages}
          onImageClick={(index) => OpenModalfn(index)}
          overlayContent={
            <div className="flex items-center justify-between">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  router.back();
                }}
                className="flex items-center gap-1.5"
              >
                <Image
                  src="/images/svg/arrow_back.svg"
                  alt="Back"
                  width={18}
                  height={18}
                  className="brightness-0 invert"
                />
                <span className="text-white text-sm">Back</span>
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleShare}
                  className={styles.mobileOverlayIconButton}
                >
                  <Image
                    src={heartIcon}
                    alt="save"
                    width={16}
                    height={16}
                    className="brightness-0 invert"
                  />
                </button>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className={styles.mobileOverlayIconButton}
                >
                  <Image
                    src={shareIcon}
                    alt="share"
                    width={16}
                    height={16}
                    className="brightness-0 invert"
                  />
                </button>
              </div>
            </div>
          }
        />

        {/* White card area with rounded top corners overlapping the carousel */}
        <div className="relative -mt-5 bg-white rounded-t-3xl pt-6 pb-4 px-4">
          <h1 className="text-center font-[Syne] font-semibold text-[22px] text-black mb-2">
            {cabinDetailsData.title}
          </h1>
          {mobileMetaSlot}
          {mobileGuestFavSlot}
        </div>
      </div>

      {/* Desktop: 5-Image Grid (>=768px) */}
      {/* <div className="hidden md:block">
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
      </div> */}
      <div className="hidden md:block relative">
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

        {/* OVERLAY MODAL (LIKE MAP) */}
        {openModal && (
          <div className="absolute inset-2 z-40 overflow-hidden rounded-lg md:inset-4">
            {/* Dim layer only over image grid (inset matches CabinImageGallery p-2 / md:p-4) */}
            <div className="absolute inset-0 bg-black/55" />

            {/* Content */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Close button (same style as map) */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenModal(false);
                }}
                className="
    absolute top-4 right-4 z-50 
    flex h-8 w-8 items-center justify-center 
    rounded-full 
    border-2 border-white 
    bg-transparent 
    text-white 
    shadow-md
    hover:bg-black/80 
    transition
  "
              >
                <span className="text-white text-lg font-bold leading-none">
                  ✕
                </span>
              </button>
              {/* ✅ MAIN GALLERY */}
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="w-[90%] h-[90%]">
                  <MediaCarousel
                    mediaItems={CarouselMedia}
                    isOpen={true}
                    onClose={() => setOpenModal(false)}
                    initialIndex={initialIndex}
                    isEmbedded={true}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CabinGallery;
