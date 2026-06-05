"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { X } from "lucide-react";

import CabinImageGallery from "@/components/common/cabinDetails/CabinImageGallery";
import MediaCarousel, { Media } from "@/components/common/MediaCarousel";
import ShareCabinPopUp from "@/components/common/ShareCabinPopUp";
import { CatalogProductAttributes } from "@/lib/api/catalogs";
import { cn } from "@/lib/utils";
import styles from "@/styles/scss/cabindetails.module.scss";

import HeroCarousel from "./HeroCarousel";

type CabinGalleryProps = {
  mobileMetaSlot?: React.ReactNode;
  mobileGuestFavSlot?: React.ReactNode;
  title?: string;
  imageUrls?: string[];
  attributes?: CatalogProductAttributes;
};

const CabinGallery = ({
  mobileMetaSlot,
  mobileGuestFavSlot,
  title,
  imageUrls,
  attributes,
}: CabinGalleryProps) => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [initialIndex, setInitialIndex] = useState<number>(0);
  const [shareOpen, setShareOpen] = useState<boolean>(false);
  const router = useRouter();

  if (!title && (!imageUrls || imageUrls.length === 0)) return null;

  const OpenModalfn = (index: number) => {
    setInitialIndex(index);
    setOpenModal(true);
  };

  const handleShare = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setShareOpen(true);
  };

  const allImages = (imageUrls?.length ? imageUrls : []) as Array<string>;

  const CarouselMedia: Media[] = [
    {
      src: allImages[0],
      type: "image",
      alt: "Main view",
    },
    ...allImages.slice(1).map((img): Media => {
      return { src: img, type: "image", alt: "Gallery photo" };
    }),
  ];

  if (CarouselMedia.length === 0 || !CarouselMedia[0]?.src) return null;

  return (
    <section id="photos" className="w-full">
      {/* Desktop: title + gallery with consistent vertical gap */}
      <div className="hidden w-full flex-col gap-4 md:flex md:gap-6">
        <div className="flex w-full items-center justify-between pr-2">
          <div className={cn(styles.cabinLabel, "!text-3xl")}>{title}</div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="flex cursor-pointer items-center gap-1 text-sm"
              onClick={handleShare}
            >
              <Image
                src={"/images/svg/share-icon.svg"}
                alt="share"
                width={14}
                height={14}
              />
              <span className={cn(styles.TextLabel, "!text-sm")}>share</span>
            </button>
          </div>
        </div>

        <div className="relative w-full min-w-0">
          <CabinImageGallery
            media={allImages}
            renderImage={(src, index, image) => (
              <div
                key={index}
                onClick={() => OpenModalfn(index)}
                className="h-full w-full min-h-0 cursor-pointer"
              >
                {image}
              </div>
            )}
          />
        </div>
      </div>

      {/* Mobile: full-width carousel + card */}
      <div className="block w-full min-w-0 md:hidden">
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
                {/* <button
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
                </button> */}
                <button
                  onClick={handleShare}
                  className={styles.mobileOverlayIconButton}
                  aria-label="Share this stay"
                >
                  <Image
                    src={"/images/svg/share-icon.svg"}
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
          <h1 className="text-center font-[Syne] font-semibold text-3xl text-black mb-2">
            {title}
          </h1>
          {mobileMetaSlot}
          {mobileGuestFavSlot}
        </div>
      </div>

      {openModal && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpenModal(false);
            }}
            className="absolute top-6 right-6 z-110 flex h-10 w-10 group items-center justify-center rounded-full border-2 bg-white shadow-xl transition-all duration-300 hover:bg-(--brand-orange)"
            aria-label="Close gallery"
          >
            <X className="text-xl font-bold text-brand-black group-hover:text-white" />
          </button>

          <div className="flex h-full w-full items-center justify-center">
            <MediaCarousel
              mediaItems={CarouselMedia}
              initialIndex={initialIndex}
              isEmbedded
            />
          </div>
        </div>
      )}

      <ShareCabinPopUp
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title={title ?? ""}
        imageUrl={imageUrls?.[0] ?? ""}
        shareUrl={typeof window !== "undefined" ? window.location.href : ""}
        attributes={attributes}
      />
    </section>
  );
};

export default CabinGallery;
