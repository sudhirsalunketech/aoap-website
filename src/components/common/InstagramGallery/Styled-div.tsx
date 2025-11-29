import React, { useMemo } from "react";
import { LOCAL_MEDIA, MediaItem } from "./local-media";

interface StyledDivProps {
  media?: MediaItem[];
}

const ITEMS_PER_SLIDE = 5;

const MediaRenderer: React.FC<{ item: MediaItem }> = ({ item }) => (
  <div className="media-item">
    {item.type === "image" ? (
      <img src={item.url} alt={item.caption} />
    ) : (
      <video src={item.url} autoPlay loop muted playsInline />
    )}
  </div>
);

const DynamicMediaGrid: React.FC<{
  mediaItems: MediaItem[];
  unitWidth: string;
}> = ({ mediaItems, unitWidth }) => {
  if (!mediaItems.length) return null;

  const [main, ...rest] = mediaItems;
  const smallItems = rest.slice(0, 4);

  return (
    <div className="carousel__slide" style={{ width: unitWidth }}>
      <div className="media-grid--main">
        <div>{main && <MediaRenderer item={main} />}</div>

        <div className="media-grid--nested">
          {smallItems.map((item, i) => (
            <div key={i}>
              <MediaRenderer item={item} />
            </div>
          ))}

          {Array(4 - smallItems.length)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="media-placeholder">
                Placeholder
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

const StyledDiv: React.FC<StyledDivProps> = ({ media = LOCAL_MEDIA }) => {
  const slides = useMemo(() => {
    const result: MediaItem[][] = [];
    for (let i = 0; i < media.length; i += ITEMS_PER_SLIDE) {
      result.push(media.slice(i, i + ITEMS_PER_SLIDE));
    }
    return result;
  }, [media]);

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
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyledDiv;
