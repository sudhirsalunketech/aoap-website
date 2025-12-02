"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ListingCardProps = {
  id: number;
  title: string;
  images: string[]; // Array of image URLs for slider
  rating: number;
  reviews: number;
  capacity: number;
  description: string;
  features: string; // e.g., "6 Bunkbeds • 2 Bedrooms • 10+ Amenities"
  price: number;
  originalPrice: number;
  discount: number;
  nights: number;
  availability: number;
  tags?: string[]; // e.g., ["POPULAR", "GUEST'S FAVOURITE"]
  allInclusive?: boolean;
  onBookNow?: () => void;
};

export default function ListingCard({
  id,
  title,
  images,
  rating,
  reviews,
  capacity,
  description,
  features,
  price,
  originalPrice,
  discount,
  nights,
  availability,
  tags = [],
  allInclusive = false,
  onBookNow,
}: ListingCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-slide images every 5 seconds
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-white border border-gray-200 overflow-hidden listing-card">
      <div className="flex flex-col md:flex-row">
        {/* Image Slider Section */}
        <div
          className="relative w-full md:w-[20.625rem] flex-shrink-0"
          style={{ height: "20.625rem" }}
        >
          {/* Main Image */}
          <Image
            src={images[currentImageIndex] || images[0]}
            alt={title}
            fill
            className="object-cover"
          />

          {/* Tags - Top Left */}
          {tags.length > 0 && (
            <div className="absolute top-2 left-2 flex gap-2 z-10">
              {tags.map((tag, idx) => {
                // Map tag names to their corresponding icon paths
                const getIconPath = (tagName: string) => {
                  if (tagName === "POPULAR") {
                    return "/icons/popular.svg";
                  }
                  if (tagName === "GUEST'S FAVOURITE") {
                    return "/icons/guest-favourite.svg";
                  }
                  return null;
                };

                const iconPath = getIconPath(tag);

                return (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white/70 backdrop-blur-sm text-brand-black text-xs font-semibold rounded-full flex items-center gap-1.5"
                    style={{ backgroundColor: "rgba(255, 255, 255, 0.7)" }}
                  >
                    {iconPath && (
                      <Image
                        src={iconPath}
                        alt={tag}
                        width={tag === "POPULAR" ? 10 : 11}
                        height={tag === "POPULAR" ? 12 : 13}
                        className="flex-shrink-0"
                        unoptimized
                      />
                    )}
                    {tag}
                  </span>
                );
              })}
            </div>
          )}

          {/* ALL INCLUSIVE Badge - Bottom Left */}
          {allInclusive && (
            <div className="absolute bottom-0 left-0 z-10">
              <div className="px-4 py-2 text-white text-xs font-semibold bg-brand-orange rounded-tr-[1.25rem]">
                <p className="mb-0 text-center">ALL</p>
                <p className="mb-0 text-center">INCLUSIVE</p>
              </div>
            </div>
          )}

          {/* Heart Icon - Top Right */}
          <button
            className="absolute top-4 right-4 z-10 p-2 listing-card-overlay-bg rounded-full transition-colors"
            aria-label="Add to favorites"
          >
            <Image
              src="/icons/like.svg"
              alt="Favorite"
              width={20}
              height={20}
              className="w-5 h-5"
              unoptimized
            />
          </button>

          {/* Share Icon - Bottom Right */}
          <button
            className="absolute bottom-4 right-4 z-10 p-2 listing-card-overlay-bg rounded-full transition-colors"
            aria-label="Share"
          >
            <Image
              src="/icons/share.svg"
              alt="Share"
              width={20}
              height={20}
              className="w-5 h-5"
              unoptimized
            />
          </button>

          {/* Image Carousel Dots - Bottom Center */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentImageIndex ? "bg-white w-6" : "bg-white/50"
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 flex flex-col justify-between">
          {/* Top Section */}
          <div>
            {/* Title */}
            <h3 className="text-xl font-semibold text-brand-black mb-2">
              {title}
            </h3>

            {/* Rating and Capacity */}
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1">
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
              <div className="flex items-center gap-1">
                <Image
                  src="/icons/groups.svg"
                  alt="Capacity"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                  unoptimized
                />
                <span className="text-brand-black text-sm font-medium">
                  {capacity}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {description}
              <a
                href="#"
                className="text-brand-orange ml-1 hover:underline font-medium"
                style={{ color: "#F5A039" }}
              >
                Read More
              </a>
            </p>

            {/* Features */}
            <p className="text-brand-black text-sm font-medium mb-4">
              {features}
            </p>
          </div>

          {/* Bottom Section - Pricing and Actions */}
          <div>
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
                  $
                  {price.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <p className="text-gray-500 text-sm line-through">
                $
                {originalPrice.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{" "}
                For {nights} Nights - All Inclusive
              </p>
            </div>

            {/* Availability */}
            <p className="text-brand-black text-sm font-medium mb-4">
              {availability} Locations Available
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className="px-6 py-2 border border-gray-300 text-brand-black text-sm font-medium rounded-full hover:bg-gray-50 flex items-center gap-2 transition-colors">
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
                onClick={onBookNow}
              >
                Book Now
                <Image
                  src="/icons/arrow_forward.svg"
                  alt="Arrow"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                  unoptimized
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
