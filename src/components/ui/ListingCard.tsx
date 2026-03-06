"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import BookNowPopup, { BookingData } from "@/components/common/BookNowPopup";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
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
  isMobile?: boolean;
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
  isMobile = false,
  onBookNow,
}: ListingCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isBookNowHovered, setIsBookNowHovered] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const [mouseStart, setMouseStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [mouseEnd, setMouseEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const [isDragging, setIsDragging] = useState(false);
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const minSwipeDistance = 30;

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

  const goToNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const goToPrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart) return;
    const currentX = e.targetTouches[0].clientX;
    const currentY = e.targetTouches[0].clientY;
    const distanceX = Math.abs(touchStart.x - currentX);
    const distanceY = Math.abs(touchStart.y - currentY);
    const totalDistance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    if (totalDistance >= 10) {
      setTouchEnd({
        x: currentX,
        y: currentY,
      });
      if (distanceX > distanceY) {
        e.preventDefault();
      }
    }
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const totalDistance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    if (totalDistance < minSwipeDistance) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

    const isLeftSwipe = distanceX > 0;
    const isRightSwipe = distanceX < 0;
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

    if (!isVerticalSwipe) {
      if (isLeftSwipe) {
        goToNextImage();
      } else if (isRightSwipe) {
        goToPrevImage();
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const onDesktopMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    setMouseEnd(null);
    setMouseStart({
      x: e.clientX,
      y: e.clientY,
    });
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseStart) return;
      setMouseEnd({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleMouseUp = () => {
      if (!mouseStart) {
        setIsDragging(false);
        return;
      }

      if (!mouseEnd) {
        setIsDragging(false);
        setMouseStart(null);
        return;
      }

      const distanceX = mouseStart.x - mouseEnd.x;
      const distanceY = mouseStart.y - mouseEnd.y;
      const totalDistance = Math.sqrt(
        distanceX * distanceX + distanceY * distanceY
      );

      if (totalDistance >= minSwipeDistance) {
        const isLeftSwipe = distanceX > 0;
        const isRightSwipe = distanceX < 0;
        const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

        if (!isVerticalSwipe) {
          if (isLeftSwipe) {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
          } else if (isRightSwipe) {
            setCurrentImageIndex((prev) =>
              prev === 0 ? images.length - 1 : prev - 1
            );
          }
        }
      }

      setIsDragging(false);
      setMouseStart(null);
      setMouseEnd(null);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, mouseStart, mouseEnd, images.length]);

  useEffect(() => {
    return () => {
      if (wheelTimer.current) {
        clearTimeout(wheelTimer.current);
      }
    };
  }, []);

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isMobile || images.length <= 1) return;

    const isHorizontalScroll = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!isHorizontalScroll || Math.abs(e.deltaX) < 5) return;

    e.preventDefault();

    // Debounce so one trackpad swipe gesture maps to one image change
    if (wheelTimer.current) return;
    wheelTimer.current = setTimeout(() => {
      wheelTimer.current = null;
    }, 300);

    if (e.deltaX > 0) {
      goToNextImage();
    } else {
      goToPrevImage();
    }
  };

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
      className={`bg-white border border-gray-200 overflow-hidden listing-card transition-shadow duration-300 hover:shadow-lg  ${isBookNowHovered ? "book-now-hovered" : ""}`}
    >
      <div className={`flex ${isMobile ? "flex-col" : "flex-col md:flex-row"}`}>
        {/* Image Slider Section */}
        <div
          className={`relative flex-shrink-0 ${
            isMobile ? "w-full h-[12.5rem]" : "w-full md:w-[20.625rem]"
          }`}
          style={{ touchAction: "pan-y" }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onWheel={onWheel}
        >
          {/* Main Image */}
          <div
            className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
            onMouseDown={onDesktopMouseDown}
          >
            <Image
              src={images[currentImageIndex] || images[0]}
              alt={title}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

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
                    className={`bg-white/70 backdrop-blur-sm text-brand-black font-semibold rounded-full flex items-center ${
                      isMobile
                        ? "px-2 py-0.5 text-[0.625rem] gap-1"
                        : "px-3 py-1 text-xs gap-1.5"
                    }`}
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
                className={`${styles.allInclusiveBadge} text-white font-semibold bg-brand-orange rounded-tr-[1.25rem] ${
                  isMobile ? "px-3 py-4 text-xs" : "px-3 py-4 text-xs"
                }`}
              >
                {/* <p className="mb-0 text-center">ALL</p>
                <p className="mb-0 text-center">INCLUSIVE</p> */}
                <p className="m-0 leading-none text-center">ALL</p>
                <p className="m-0 leading-none text-center">INCLUSIVE</p>
              </div>
            </div>
          )}

          {/* Heart Icon - Top Right */}
          <button
            className={`absolute z-10 listing-card-overlay-bg rounded-full transition-colors ${
              isMobile ? "top-3 right-3 p-1.5" : "top-4 right-4 p-2"
            }`}
            aria-label="Add to favorites"
          >
            <Image
              src="/icons/like.svg"
              alt="Favorite"
              width={isMobile ? 16 : 20}
              height={isMobile ? 16 : 20}
              className={isMobile ? "w-4 h-4" : "w-5 h-5"}
              unoptimized
            />
          </button>

          {/* Share Icon - Bottom Right */}
          <button
            className={`absolute z-10 listing-card-overlay-bg rounded-full transition-colors ${
              isMobile ? "bottom-3 right-3 p-1.5" : "bottom-4 right-4 p-2"
            }`}
            aria-label="Share"
            onClick={(e) => {
              e.stopPropagation();
              const shareUrl = `${window.location.origin}/cabin-details/${id}`;
              const shareData = {
                title,
                text: `Check out ${title} at AOAP!`,
                url: shareUrl,
              };
              if (navigator.share) {
                navigator.share(shareData).catch(() => {});
              } else {
                navigator.clipboard.writeText(shareUrl).then(() => {
                  alert("Link copied to clipboard!");
                });
              }
            }}
          >
            <Image
              src="/icons/share.svg"
              alt="Share"
              width={isMobile ? 16 : 20}
              height={isMobile ? 16 : 20}
              className={isMobile ? "w-4 h-4" : "w-5 h-5"}
              unoptimized
            />
          </button>

          {/* Side Arrows */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-3">
              <button
                onClick={(e) => goToPrevImage(e)}
                className={`bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white rounded-full transition-colors shadow-md ${
                  isMobile ? "p-1.5" : "p-2"
                }`}
                aria-label="Previous image"
              >
                <ChevronLeft size={isMobile ? 18 : 14} />
              </button>
              <button
                onClick={(e) => goToNextImage(e)}
                className={`bg-white text-[var(--brand-black)] hover:bg-[var(--brand-orange)] hover:text-white rounded-full transition-colors shadow-md ${
                  isMobile ? "p-1.5" : "p-2"
                }`}
                aria-label="Next image"
              >
                <ChevronRight size={isMobile ? 18 : 14} />
              </button>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div
          className={`flex-1 flex flex-col justify-between ${
            isMobile ? "px-4 pt-3 pb-4" : "px-6 pt-3 pb-6"
          }`}
        >
          {/* Top Section */}
          <div>
            {/* Title & Rating */}
            <div className="flex justify-between items-center">
              <h3
                className={`font-semibold text-brand-black ${
                  isMobile ? "text-lg mb-1" : "text-xl mb-2"
                }`}
              >
                {title}
              </h3>
              <p className={`${styles.locationsAvailable} flex mb-0`}>
                <Image
                  src="/icons/star-rate.svg"
                  alt="Rating"
                  width={14}
                  height={14}
                  className="inline-block mr-1.5"
                  unoptimized
                />
                4.9 (32)
              </p>
            </div>

            {/* Rating and Capacity */}
            <div
              className={`flex items-center gap-4 ${isMobile ? "mb-2" : "mb-3"}`}
            >
              <div className="flex items-center gap-1">
                <Image
                  src="/icons/groups.svg"
                  alt="Capacity"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                  unoptimized
                />
                <span
                  className={`text-brand-black font-medium ${
                    isMobile ? "text-xs" : "text-sm"
                  }`}
                >
                  Accommodates {capacity} Guests
                </span>
              </div>
            </div>

            {/* Description */}
            <p
              className={`${styles.catalogDescription} ${
                isMobile ? "mb-2" : "mb-3"
              }`}
            >
              {shouldTruncate ? (
                <>
                  {truncatedDescription}...{" "}
                  <button
                    type="button"
                    onClick={() => setShowFullDescription(true)}
                    className="text-brand-orange hover:underline font-medium"
                  >
                    <u>Read More</u>
                  </button>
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
            <p
              className={`text-brand-black font-medium ${
                isMobile ? "text-xs mb-3" : "text-sm mb-4"
              }`}
            >
              {features}
            </p>
          </div>

          {/* Bottom Section - Pricing and Actions */}
          <div>
            {/* Discount Badge */}
            {discount > 0 && (
              <div className={isMobile ? "mb-2" : "mb-4"}>
                <span
                  className={`font-semibold px-2 py-1 border-circular-pill ${
                    isMobile ? "text-xs" : "text-sm"
                  }`}
                  style={{
                    backgroundColor: "#60A388",
                    color: "#FFFFFF",
                  }}
                >
                  FLAT {discount}% OFF
                </span>
              </div>
            )}

            {/* Pricing */}
            <div className={isMobile ? "mb-3" : "mb-2"}>
              {isMobile ? (
                <>
                  {/* MOBILE LAYOUT */}
                  <div className="flex items-baseline gap-2">
                    <span className={styles.price} style={{ fontSize: "18px" }}>
                      $
                      {price.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>

                    <span
                      className={styles.originalPrice}
                      style={{ fontSize: "18px" }}
                    >
                      <span className="line-through">
                        $
                        {originalPrice.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </span>
                  </div>

                  <p
                    className={`${styles.originalPrice} mb-0`}
                    style={{ fontSize: "0.75rem" }}
                  >
                    For {nights} {nights === 1 ? "Night" : "Nights"} – All
                    Inclusive
                  </p>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  {/* DESKTOP LAYOUT */}
                  <div>
                    <span className={styles.price}>
                      $
                      {price.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  <span className={styles.originalPrice}>
                    {price !== originalPrice && (
                      <>
                        <span className="line-through">
                          $
                          {originalPrice.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>{" "}
                      </>
                    )}
                    For {nights} Nights - All Inclusive
                  </span>
                </div>
              )}
            </div>

            {/* Availability */}
            <p
              className={`${styles.locationsAvailable} flex ${
                isMobile ? "mb-4" : "mb-4"
              }`}
            >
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
              <Link href={`/cabin-details/${id}`}>
                <button
                  className={styles.viewDetailsButton}
                  style={
                    isMobile
                      ? { height: "2.25rem", paddingLeft: "14px" }
                      : undefined
                  }
                >
                  <span className="mr-2">View Details</span>
                  <Image
                    src="/icons/orange-circle-arrow.svg"
                    alt="Arrow in circle"
                    width={isMobile ? 24 : 28}
                    height={isMobile ? 24 : 28}
                    className={isMobile ? "w-6 h-6" : "w-7 h-7"}
                    unoptimized
                  />
                </button>
              </Link>
              {isInCart ? (
                <button
                  className={styles.bookNowButton}
                  disabled
                  style={{
                    opacity: 0.6,
                    cursor: "not-allowed",
                    ...(isMobile
                      ? { height: "2.25rem", paddingLeft: "14px" }
                      : {}),
                  }}
                >
                  <span className="mr-2">In your Cart</span>
                  <Image
                    src="/icons/orange-circle-arrow.svg"
                    alt="Arrow in circle"
                    width={isMobile ? 24 : 28}
                    height={isMobile ? 24 : 28}
                    className={isMobile ? "w-6 h-6" : "w-7 h-7"}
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
                    style={
                      isMobile
                        ? { height: "2.25rem", paddingLeft: "14px" }
                        : undefined
                    }
                    onMouseEnter={() => setIsBookNowHovered(true)}
                    onMouseLeave={() => setIsBookNowHovered(false)}
                  >
                    <span className="mr-2">Book Now</span>
                    <Image
                      src="/icons/orange-circle-arrow.svg"
                      alt="Arrow in circle"
                      width={isMobile ? 24 : 28}
                      height={isMobile ? 24 : 28}
                      className={isMobile ? "w-6 h-6" : "w-7 h-7"}
                      unoptimized
                    />
                  </button>
                </BookNowPopup>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full Description Popup */}
      <Dialog open={showFullDescription} onOpenChange={setShowFullDescription}>
        <DialogContent className="max-w-[500px] w-full p-6 bg-white shadow-lg [&>button]:hidden rounded-xl">
          <DialogTitle className="sr-only">{title} Description</DialogTitle>
          <div className="relative">
            <button
              onClick={() => setShowFullDescription(false)}
              className="absolute -top-1 -right-1 p-1 hover:opacity-70 transition-opacity"
              aria-label="Close"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="#5D5D5D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <h3 className="text-lg font-semibold text-[#1A1A1A] pr-8 mb-4">
              {title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {description}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
