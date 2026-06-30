import Image from "next/image";

import { cn } from "@/lib/utils";

type BookingSummarythumbnailProps = {
  imageSrc: string;
  name: string;
  className?: string;
};

export function BookingSummaryThumbnail({
  imageSrc,
  name,
  className,
}: BookingSummarythumbnailProps) {
  return (
    <div
      className={cn(
        `overflow-hidden rounded-lg border-2 border-gray-200 md:shrink-0`,
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={name}
        width={0}
        height={0}
        className="object-cover !size-full"
        sizes="100%"
      />
    </div>
  );
}
