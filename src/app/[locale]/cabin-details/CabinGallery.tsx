"use client";
import CabinImageGallery from "@/components/common/cabinDetails/CabinImageGallery";
import MediaCarousel, { Media } from "@/components/common/MediaCarousel";
import ShareCabinPopUp from "@/components/common/ShareCabinPopUp";
import { CatalogProductAttributes } from "@/lib/api/catalogs";
import styles from "@/styles/scss/cabindetails.module.scss";
import { X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import heartIcon from "../../../../public/images/svg/heart-icon.svg";
import shareIcon from "../../../../public/images/svg/share-icon.svg";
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
    <section id="photos">
      {/* Desktop: Title and Actions */}
      <div className="hidden md:flex items-center justify-between w-full md:mb-0 pr-2">
        <div className={`${styles.cabinLabel} !text-[30px]`}>{title}</div>
        <div className="flex items-center gap-4">
          {/* <button className="flex items-center gap-1 text-sm cursor-pointer">
            <Image src={heartIcon} alt="save" width={14} height={14} />
            <span className={`${styles.TextLabel} !text-sm`}>save</span>
          </button> */}
          <button
            className="flex items-center gap-1 text-sm cursor-pointer"
            onClick={handleShare}
          >
            <Image src={shareIcon} alt="share" width={14} height={14} />
            <span className={`${styles.TextLabel} !text-sm`}>share</span>
          </button>
        </div>
      </div>

      {/* Mobile: full-width carousel + card (no -mx-4: body overflow-x clips negative margin and flattens the top-left radius) */}
      <div className="block md:hidden w-full min-w-0">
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
          <h1 className="text-center font-[Syne] font-semibold text-3xl text-black mb-2">
            {title}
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

        {/* Share modal */}
        <ShareCabinPopUp
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          title={title ?? ""}
          imageUrl={imageUrls?.[0] ?? ""}
          shareUrl={typeof window !== "undefined" ? window.location.href : ""}
          attributes={attributes}
        />

        {/* OVERLAY MODAL (LIKE MAP) */}
        {openModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
            {/* Close button - Top Right of screen */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenModal(false);
              }}
              className="absolute top-6 right-6 z-[110] flex h-10 w-10 items-center justify-center rounded-full border-2 text-white shadow-xl bg-white hover:bg-orange-200 hover:text-black transition-all duration-300"
            >
              <span className="text-xl font-bold">
                <X />
              </span>
            </button>

            {/* Carousel Wrapper - Full Width/Height */}
            <div className="w-full h-full flex items-center justify-center">
              <MediaCarousel
                mediaItems={CarouselMedia}
                isOpen={true}
                onClose={() => setOpenModal(false)}
                initialIndex={initialIndex}
                isEmbedded={false} // Set to false for full-screen behavior
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CabinGallery;
