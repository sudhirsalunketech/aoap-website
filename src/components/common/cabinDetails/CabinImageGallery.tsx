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

const CabinImageGallery = ({ media, renderImage }: CabinImageGalleryProps) => {
  const mainImage = media[0];
  const thumbnailImages = media.slice(1, 5);

  const render = (img: MediaItem, index: number, isMain: boolean = false) => {
    const defaultImage = (
      <Image
        src={img}
        alt={`Cabin ${index}`}
        className={`object-cover w-full h-full ${isMain ? "rounded-l-lg" : ""}`}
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

  return (
    <div className="grid grid-cols-2 gap-2 md:gap-3 md:py-4 h-110 2xl:h-150 overflow-hidden rounded-lg">
      {/* Main Image - Left side */}
      <div className="relative w-full h-full md:aspect-square rounded-l-lg overflow-hidden rounded-lg">
        {mainImage && render(mainImage, 0, true)}
      </div>

      {/* Thumbnail Grid - Right side */}
      <div className="grid grid-cols-2 gap-2 md:gap-3 h-full">
        {thumbnailImages.map((img, index) => (
          <div
            key={index}
            className={`relative overflow-hidden w-full rounded-lg ${
              // Round corners for edge images
              index === 1 ? "rounded-tr-lg" : ""
            } ${index === 3 ? "rounded-br-lg" : ""}`}
          >
            {render(img, index + 1)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CabinImageGallery;
