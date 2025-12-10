// src/components/NewsListingCard.tsx
import Image from "next/image";
import ReadMoreLink from "./ReadMoreLink";

export interface NewsListingCardProps {
  image: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  href?: string;
}

export default function NewsListingCard({
  image,
  title,
  description,
  date,
  readTime,
  href = "#",
}: NewsListingCardProps) {
  return (
    <div>
      <div className="rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={900}
          height={500}
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <h3 className="text-lg font-semibold leading-tight mb-3">{title}</h3>

        <p className="text-sm text-gray-600 mb-4">{description}</p>

        <p className="text-xs text-gray-500 mb-2">
          {date} &nbsp; • &nbsp; {readTime}
        </p>

        <ReadMoreLink href={href} />
      </div>
    </div>
  );
}
