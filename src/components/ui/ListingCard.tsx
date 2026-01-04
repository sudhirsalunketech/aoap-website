"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import BookNowPopup, { BookingData } from "@/components/common/BookNowPopup";
import { ProductPricing, Unit } from "@/lib/api/catalogs";
import styles from "./styles/ListingCard.module.scss";
import { useAppSelector } from "@/store/hooks";
import { selectIsProductInCart } from "@/store/features/cartSlice";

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
  amenityCount?: number;
  tags?: string[]; // e.g., ["POPULAR", "GUEST'S FAVOURITE"]
  allInclusive?: boolean;
  units?: Unit[];
  onBookNow?: (data: {
    listing: ProductPricing;
    bookingData: BookingData;
  }) => void;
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
  amenityCount,
  tags = [],
  allInclusive = false,
  units = [],
  onBookNow,
}: ListingCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isBookNowHovered, setIsBookNowHovered] = useState(false);

  // Check if this product is in the cart
  const isInCart = useAppSelector(selectIsProductInCart(id));

  // Auto-slide images every 5 seconds
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Truncate description to approximately 2 lines (~150-180 characters)
  const truncateDescription = (
    text: string,
    maxLength: number = 160
  ): string => {
    if (text.length <= maxLength) return text;

    // Find the last space before maxLength to avoid cutting words
    const truncated = text.substring(0, maxLength);
    const lastSpace = truncated.lastIndexOf(" ");

    return lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated;
  };

  const truncatedDescription = truncateDescription(description);
  const shouldTruncate = description.length > 160;

  const handleBook = (bookingData: BookingData) => {
    // Pass listing and booking data to parent
    const listing: ProductPricing = {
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
      availability,
      amenityCount,
      tags,
      allInclusive: allInclusive || false,
      units,
    };
    onBookNow?.({ listing, bookingData });
  };

  return (
    <div
      className={`bg-white border border-gray-200 overflow-hidden listing-card ${isBookNowHovered ? "book-now-hovered" : ""}`}
    >
      <div className="flex flex-col md:flex-row">
        {/* Image Slider Section */}
        <div className="relative w-full md:w-[20.625rem] flex-shrink-0">
          {/* Main Image */}
          <Image
            src={images[currentImageIndex] || images[0]}
            alt={title}
            fill
            className="object-cover"
            unoptimized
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
          {true && (
            <div className="absolute bottom-0 left-0 z-10">
              <div
                className={`${styles.allInclusiveBadge} px-4 py-2 text-white text-xs font-semibold bg-brand-orange rounded-tr-[1.25rem]`}
              >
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
        <div className="flex-1 px-6 pt-3 pb-6 flex flex-col justify-between">
          {/* Top Section */}
          <div>
            {/* Title */}
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-brand-black mb-2">
                {title}
              </h3>
              <p className={`${styles.locationsAvailable} flex mb-0`}>
                <Image
                  src="/icons/star-rate.svg"
                  alt="Location"
                  width={14}
                  height={14}
                  className="inline-block mr-1.5"
                  unoptimized
                />
                4.9 (32)
              </p>
            </div>

            {/* Rating and Capacity */}
            <div className="flex items-center gap-4 mb-3">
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
            <p className={`${styles.catalogDescription} mb-3`}>
              {shouldTruncate ? (
                <>
                  {truncatedDescription}...{" "}
                  <a
                    href="#"
                    className="text-brand-orange hover:underline font-medium"
                  >
                    <u>Read More</u>
                  </a>
                </>
              ) : (
                description
              )}
            </p>

            {/* Amenity Count */}
            {amenityCount !== undefined && amenityCount > 0 && (
              <p className="text-gray-600 text-sm mb-3">
                {amenityCount > 10 ? "10+" : amenityCount} Amenities
              </p>
            )}

            {/* Features */}
            <p className="text-brand-black text-sm font-medium mb-4">
              {features}
            </p>
          </div>

          {/* Bottom Section - Pricing and Actions */}
          <div>
            {/* Pricing */}
            <div className="mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                {discount > 0 && (
                  <span
                    className="text-sm font-semibold px-2 py-1 border-circular-pill"
                    style={{
                      backgroundColor: "#60A388",
                      color: "#FFFFFF",
                    }}
                  >
                    FLAT {discount}% OFF
                  </span>
                )}
                <span className={styles.price}>
                  $
                  {price.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <span className={styles.originalPrice}>
                  <span className="line-through">
                    $
                    {originalPrice.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>{" "}
                  For {nights} Nights - All Inclusive
                </span>
              </div>
            </div>

            {/* Availability */}
            <p className={`${styles.locationsAvailable} flex mb-4`}>
              <Image
                src="/icons/location.svg"
                alt="Location"
                width={14}
                height={14}
                className="inline-block mr-1.5"
                unoptimized
              />
              {availability} Locations Available
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className={styles.viewDetailsButton}>
                <span className="mr-2">View Details</span>
                <Image
                  src="/icons/orange-circle-arrow.svg"
                  alt="Arrow in circle"
                  width={28}
                  height={28}
                  className="w-7 h-7"
                  unoptimized
                />
              </button>
              {isInCart ? (
                <button
                  className={styles.bookNowButton}
                  disabled
                  style={{ opacity: 0.6, cursor: "not-allowed" }}
                >
                  <span className="mr-2">In your Cart</span>
                  <Image
                    src="/icons/orange-circle-arrow.svg"
                    alt="Arrow in circle"
                    width={28}
                    height={28}
                    className="w-7 h-7"
                    unoptimized
                  />
                </button>
              ) : (
                <BookNowPopup
                  title={title}
                  maxGuests={capacity}
                  units={units}
                  locationName={title}
                  onBook={handleBook}
                >
                  <button
                    className={styles.bookNowButton}
                    onMouseEnter={() => setIsBookNowHovered(true)}
                    onMouseLeave={() => setIsBookNowHovered(false)}
                  >
                    <span className="mr-2">Book Now</span>
                    <Image
                      src="/icons/orange-circle-arrow.svg"
                      alt="Arrow in circle"
                      width={28}
                      height={28}
                      className="w-7 h-7"
                      unoptimized
                    />
                  </button>
                </BookNowPopup>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
