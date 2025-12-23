"use client";
import CabinImageGallery from "@/components/common/cabinDetails/CabinImageGallery";
import MediaCarousel, { Media } from "@/components/common/MediaCarousel";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { useState } from "react";
import heartIcon from "../../../../public/images/svg/heart-icon.svg";
import shareIcon from "../../../../public/images/svg/share-icon.svg";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";

const CabinGallery = () => {
  const [openModal, setOpenModal] = useState(false);
  const [initialIndex, setInitialIndex] = useState<number>(0);

  const OpenModalfn = (index: number) => {
    setInitialIndex(index);
    setOpenModal(true);
  };

  const CarouselMedia: Media[] = [
    {
      src: cabinDetailsData.images.main,
      type: "image", // TS now knows this must be 'image' or 'video'
      alt: "Main view",
    },
    ...cabinDetailsData.images.gallery.map(
      (img): Media => ({
        src: img,
        type: "image",
        alt: "Gallery photo",
      })
    ),
  ];

  return (
    <section id="photos">
      <div className="flex items-center justify-between w-full pl-2 pr-6">
        {/* Left: Title */}
        <div className={`${styles.cabinLabel} `}>{cabinDetailsData.title}</div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-sm cursor-pointer">
            <Image src={heartIcon} alt="save" width={14} height={14} />
            <span className={`${styles.TextLabel}`}>save</span>
          </button>

          <button className="flex items-center gap-1 text-sm cursor-pointer">
            <Image src={shareIcon} alt="share" width={14} height={14} />
            <span className={`${styles.TextLabel}`}>share</span>
          </button>
        </div>
      </div>

      <CabinImageGallery
        media={[
          cabinDetailsData.images.main,
          ...cabinDetailsData.images.gallery,
        ]}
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
