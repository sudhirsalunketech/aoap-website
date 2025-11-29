import Image from "next/image";
import React, { useMemo, useState } from "react";
import { FALLBACK_MEDIA } from "./fallback-media";
import { LOCAL_MEDIA, MediaItem } from "./local-media";

interface StyledDivProps {
  media?: MediaItem[]; // IG / Local / Fallback media passed from parent
}

const ITEMS_PER_SLIDE = 5;

// Utility: get a fallback item
const getFallback = (index: number) =>
  FALLBACK_MEDIA[index % FALLBACK_MEDIA.length];

const MediaRenderer: React.FC<{ item: MediaItem; index: number }> = ({
  item,
  index
}) => {
  const [src, setSrc] = useState(item.url);

  const handleError = () => {
    const fallbackItem = getFallback(index);
    setSrc(fallbackItem.url);
  };

  return (
    <div className="media-item">
      {item.type === "image" ? (
        <Image src={src} alt={item.caption} onError={handleError} height={100} width={100}/>
        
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
    <div className="carousel__slide" style={{ width: unitWidth }}>
      <div className="media-grid--main">
        <div>
          <MediaRenderer item={main} index={startIndex} />
        </div>

        <div className="media-grid--nested">
          {smallItems.map((item, i) => (
            <div key={i}>
              <MediaRenderer item={item} index={startIndex + i + 1} />
            </div>
          ))}

          {Array(4 - smallItems.length)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="media-placeholder">
                Image unavailable
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

// FIXED: Ig → Local → Unsplash fallback logic
const StyledDiv: React.FC<StyledDivProps> = ({ media }) => {

  let finalMedia: MediaItem[] = [];

  if (media && media.length > 0) {
    finalMedia = media;                   // IG Media
  } else if (LOCAL_MEDIA && LOCAL_MEDIA.length > 0) {
    finalMedia = LOCAL_MEDIA;             // Local Media
  } else {
    finalMedia = FALLBACK_MEDIA;          // Backup Fallback Media
  }

  console.log("Rendering media:", finalMedia);

  const slides = useMemo(() => {
    const result: MediaItem[][] = [];
    for (let i = 0; i < finalMedia.length; i += ITEMS_PER_SLIDE) {
      result.push(finalMedia.slice(i, i + ITEMS_PER_SLIDE));
    }
    return result;
  }, [finalMedia]);

  const totalSlideCount = slides.length * 2;
  const scrollAmount = `${slides.length * 10}%`;
  const totalContentWidth = `${totalSlideCount * 100}%`;
  const animationDuration = `${slides.length * 10}s`;

  return (
    <div className="h-full w-full text-white font-sans flex flex-col relative">
      <div className="w-full h-full rounded-3xl overflow-hidden">
        <div className="carousel__infinite-scroller-container w-full h-full">
          <div
            className="carousel__infinite-scroller"
            style={{
              width: totalContentWidth,
              animation: `carousel-scroll ${animationDuration} linear infinite`,
              ["--carousel-mid" as any]: `-${scrollAmount}`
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyledDiv;
