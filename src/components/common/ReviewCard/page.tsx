import Image, { StaticImageData } from "next/image";
import React from "react";

interface ReviewCardProps {
  name: string;
  image?: string | StaticImageData;
  rating: number;
  date: string;
  text: string;
}

const ReviewCard = ({ name, image, rating, date, text }: ReviewCardProps) => {
  // Helper to get initials (e.g., "Sharla Thirkill" -> "ST")
  const getInitials = (fullName: string) => {
    const names = fullName.split(" ");
    const initials = names.map((n) => n[0]).join("");
    return initials.toUpperCase().substring(0, 2);
  };

  return (
    <div className="max-w-[500px] p-6 bg-white">
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-4">
        {image ? (
          <div className="relative w-12 h-12 overflow-hidden rounded-full">
            <Image src={image} alt={name} fill className="object-cover" />
          </div>
        ) : (
          <div className="flex items-center justify-center w-12 h-12 bg-gray-200 rounded-full text-gray-500 font-bold text-lg">
            {getInitials(name)}
          </div>
        )}
        <h3 className="font-bold text-[18px] text-gray-900">{name}</h3>
      </div>

      {/* Meta Section (Rating & Date) */}
      <div className="flex items-center gap-2 mb-3 text-gray-500 text-sm">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-900">
            {rating.toFixed(1)}
          </span>
          <span className="text-yellow-500">★</span>
        </div>
        <span className="text-gray-300">|</span>
        <span>{date}</span>
      </div>

      {/* Review Text */}
      <div className="text-gray-600 leading-relaxed text-[15px]">
        <p className="line-clamp-3">{text}</p>
        <button className="mt-2 text-gray-900 font-semibold underline hover:text-gray-700 transition-colors hidden">
          Read More
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
