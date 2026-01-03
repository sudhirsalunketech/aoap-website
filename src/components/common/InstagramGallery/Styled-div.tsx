import styles from "@/styles/scss/carousel.module.scss"; // MODULE IMPORT
import instagramStyles from "./InstagramGallery.module.scss"; // Component-specific styles
import Image from "next/image";
import React, { useMemo, useState } from "react";
import { FALLBACK_MEDIA } from "./fallback-media";
import { LOCAL_MEDIA, MediaItem } from "./local-media";

interface StyledDivProps {
  media?: MediaItem[];
}

const ITEMS_PER_SLIDE = 5;

const getFallback = (index: number) =>
  FALLBACK_MEDIA[index % FALLBACK_MEDIA.length];

const MediaRenderer: React.FC<{ item: MediaItem; index: number }> = ({
  item,
  index,
}) => {
  const [src, setSrc] = useState(item.url);

  const handleError = () => {
    const fallbackItem = getFallback(index);
    setSrc(fallbackItem.url);
  };

  return (
    <div className={`${styles["media-item"]} relative`}>
      {item.type === "image" ? (
        <Image src={src} alt={item.caption} onError={handleError} fill />
      ) : (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          onError={handleError}
        />
      )}
    </div>
  );
};

const DynamicMediaGrid: React.FC<{
  mediaItems: MediaItem[];
  unitWidth: string;
  startIndex: number;
}> = ({ mediaItems, unitWidth, startIndex }) => {
  if (!mediaItems.length) return null;

  const [main, ...rest] = mediaItems;
  const smallItems = rest.slice(0, 4);

  return (
    <div className={styles.carousel__slide} style={{ width: unitWidth }}>
      <div className={styles["media-grid--main"]}>
        <div className="h-full">
          <MediaRenderer item={main} index={startIndex} />
        </div>

        <div className={styles["media-grid--nested"]}>
          {smallItems.map((item, i) => (
            <div key={i} className="h-full">
              <MediaRenderer item={item} index={startIndex + i + 1} />
            </div>
          ))}

          {Array(4 - smallItems.length)
            .fill(0)
            .map((_, i) => (
              <div key={i} className={styles["media-placeholder"]}>
                Image unavailable
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

const StyledDiv: React.FC<StyledDivProps> = ({ media }) => {
  const slides = useMemo(() => {
    let finalMedia: MediaItem[] = [];

    if (media?.length) finalMedia = media;
    else if (LOCAL_MEDIA?.length) finalMedia = LOCAL_MEDIA;
    else finalMedia = FALLBACK_MEDIA;
    const result: MediaItem[][] = [];
    for (let i = 0; i < finalMedia.length; i += ITEMS_PER_SLIDE) {
      result.push(finalMedia.slice(i, i + ITEMS_PER_SLIDE));
    }
    return result;
  }, [media]);

  const totalSlideCount = slides.length * 2;
  const scrollAmount = `${slides.length * (100 / totalSlideCount)}%`;
  const totalContentWidth = `${totalSlideCount * 100}%`;
  const animationDuration = `${slides.length * 18}s`;

  return (
    <div
      className={`h-full w-full text-white font-sans flex flex-col relative ${instagramStyles["instagram-gallery"]}`}
    >
      <div className="w-full h-full rounded-3xl overflow-hidden">
        <div className={styles["carousel__infinite-scroller-container"]}>
          <div
            className={styles["carousel__infinite-scroller"]}
            style={{
              width: totalContentWidth,
              animation: `${styles["carousel-scroll"]} ${animationDuration} linear infinite`,
              ["--carousel-mid" as string]: `-${scrollAmount}`,
            }}
          >
            {slides.map((slide, i) => (
              <DynamicMediaGrid
                key={i}
                mediaItems={slide}
                unitWidth={`${100 / totalSlideCount}%`}
                startIndex={i * ITEMS_PER_SLIDE}
              />
            ))}

            {slides.map((slide, i) => (
              <DynamicMediaGrid
                key={`clone-${i}`}
                mediaItems={slide}
                unitWidth={`${100 / totalSlideCount}%`}
                startIndex={i * ITEMS_PER_SLIDE}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyledDiv;
