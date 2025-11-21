"use client";

import Image from "next/image";

type AddonCardProps = {
  id: number;
  title: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  nights: number;
  availability: number;
  tags?: string[];
  onAddToCart?: () => void;
};

export default function AddonCard({
  id,
  title,
  image,
  rating,
  reviews,
  description,
  price,
  originalPrice,
  discount,
  nights,
  availability,
  tags = [],
  onAddToCart,
}: AddonCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex flex-col">
        {/* Image Section */}
        <div className="relative w-full" style={{ height: "20.625rem" }}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />

          {/* Tags - Top Left */}
          {tags.length > 0 && (
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-white/70 backdrop-blur-sm text-brand-black text-xs font-semibold rounded-full"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.7)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6 flex flex-col">
          {/* Title */}
          <h3 className="text-xl font-semibold text-brand-black mb-2">
            {title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <Image
              src="/icons/star 1.svg"
              alt="Star"
              width={16}
              height={16}
              className="w-4 h-4"
              unoptimized
            />
            <span className="text-brand-black text-sm font-medium">
              {rating} ({reviews})
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {description}
          </p>

          {/* Pricing */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-sm font-semibold px-2 py-1 rounded"
                style={{
                  backgroundColor: "#60A388",
                  color: "#FFFFFF",
                }}
              >
                FLAT {discount}% OFF
              </span>
              <span
                className="text-lg font-bold"
                style={{ color: "#F5A039" }}
              >
                ${price.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
            <p className="text-gray-500 text-sm line-through">
              ${originalPrice.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              For {nights} Nights - All Inclusive
            </p>
          </div>

          {/* Availability */}
          <p className="text-brand-black text-sm font-medium mb-4">
            {availability} available
          </p>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              className="px-6 py-2 border border-gray-300 text-brand-black text-sm font-medium rounded-full hover:bg-gray-50 flex items-center gap-2 transition-colors"
            >
              View Details
              <Image
                src="/icons/arrow_forward.svg"
                alt="Arrow"
                width={16}
                height={16}
                className="w-4 h-4"
                unoptimized
              />
            </button>
            <button
              className="px-6 py-2 text-white text-sm font-medium rounded-full hover:opacity-90 flex items-center gap-2 transition-opacity"
              style={{ backgroundColor: "#F5A039" }}
              onClick={onAddToCart}
            >
              Add to Cart
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 3.33334V12.6667M3.33334 8H12.6667"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

