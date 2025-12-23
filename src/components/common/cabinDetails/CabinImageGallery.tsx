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

  const render = (img: MediaItem, index: number) => {
    const defaultImage = (
      <Image src={img} alt={`Cabin ${index}`} className="object-cover" />
    );

    return renderImage ? renderImage(img, index, defaultImage) : defaultImage;
  };

  return (
    <div className="grid grid-cols-2 gap-3 p-4">
      <div>{mainImage && render(mainImage, 0)}</div>

      <div className="grid grid-cols-2 gap-3">
        {thumbnailImages.map((img, index) => render(img, index + 1))}
      </div>
    </div>
  );
};

export default CabinImageGallery;
