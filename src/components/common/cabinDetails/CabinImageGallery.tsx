import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";

type MediaItem = string | StaticImageData;

type CabinImageGalleryProps = {
  media: MediaItem[];
  renderImage?: (
    src: MediaItem,
    index: number,
    defaultImage: React.ReactNode
  ) => React.ReactNode;
};

const GALLERY_HEIGHT = "h-110 2xl:h-150";
/** Consistent gutter between all gallery cells (8px mobile, 12px md+) */
const GRID_GAP = "gap-2 md:gap-3";

const CabinImageGallery = ({ media, renderImage }: CabinImageGalleryProps) => {
  const count = media.length;
  if (count === 0) return null;

  const render = (img: MediaItem, index: number, isMain: boolean = false) => {
    const defaultImage = (
      <Image
        src={img}
        alt={`Cabin ${index + 1}`}
        className={cn("object-cover h-full w-full", isMain && "rounded-l-lg")}
        fill
        sizes={
          isMain
            ? "(max-width: 1024px) 50vw, 33vw"
            : "(max-width: 1024px) 25vw, 16vw"
        }
      />
    );

    return renderImage ? renderImage(img, index, defaultImage) : defaultImage;
  };

  const cellClass = (extra?: string) =>
    cn("relative min-h-0 h-full w-full overflow-hidden rounded-lg", extra);

  const shellClass = (layoutClass: string) =>
    cn(
      layoutClass,
      GRID_GAP,
      GALLERY_HEIGHT,
      "w-full min-h-0 overflow-hidden rounded-lg"
    );

  // 1 image — full-width hero
  if (count === 1) {
    return (
      <div className={shellClass("relative")}>{render(media[0], 0, true)}</div>
    );
  }

  // 2 images — equal split
  if (count === 2) {
    return (
      <div className={shellClass("grid grid-cols-2")}>
        <div className={cellClass("rounded-l-lg")}>
          {render(media[0], 0, true)}
        </div>
        <div className={cellClass("rounded-r-lg")}>{render(media[1], 1)}</div>
      </div>
    );
  }

  // 3 images — large left, two stacked right
  if (count === 3) {
    return (
      <div className={shellClass("grid grid-cols-2 grid-rows-2")}>
        <div className={cn(cellClass("rounded-l-lg"), "row-span-2")}>
          {render(media[0], 0, true)}
        </div>
        <div className={cellClass("rounded-tr-lg")}>{render(media[1], 1)}</div>
        <div className={cellClass("rounded-br-lg")}>{render(media[2], 2)}</div>
      </div>
    );
  }

  // 4 images — large left, three on right (2 top + 1 bottom)
  if (count === 4) {
    return (
      <div className={shellClass("grid grid-cols-2")}>
        <div className={cellClass("rounded-l-lg")}>
          {render(media[0], 0, true)}
        </div>
        <div className={cn("grid min-h-0 h-full grid-rows-2", GRID_GAP)}>
          <div className={cn("grid min-h-0 grid-cols-2", GRID_GAP)}>
            <div className={cellClass()}>{render(media[1], 1)}</div>
            <div className={cellClass("rounded-tr-lg")}>
              {render(media[2], 2)}
            </div>
          </div>
          <div className={cellClass("rounded-br-lg")}>
            {render(media[3], 3)}
          </div>
        </div>
      </div>
    );
  }

  // 5+ images — main left, 2×2 thumbnails right (max 4 thumbs shown)
  const thumbnailImages = media.slice(1, 5);

  return (
    <div className={shellClass("grid grid-cols-2")}>
      <div className={cellClass("rounded-l-lg")}>
        {render(media[0], 0, true)}
      </div>

      <div
        className={cn("grid min-h-0 h-full grid-cols-2 grid-rows-2", GRID_GAP)}
      >
        {thumbnailImages.map((img, index) => (
          <div
            key={index}
            className={cn(
              cellClass(),
              index === 1 && "rounded-tr-lg",
              index === 3 && "rounded-br-lg"
            )}
          >
            {render(img, index + 1)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CabinImageGallery;
