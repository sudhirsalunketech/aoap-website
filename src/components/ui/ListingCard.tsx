"use client";

import BookNowPopup from "@/components/common/BookNowPopup";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useRouter } from "@/i18n/navigation";
import {
  CatalogProductAttributes,
  HandleShareCabinTypes,
  Policy,
  ProductPricing,
  Unit,
} from "@/lib/api/catalogs";
import { cn } from "@/lib/utils";
import { BookingData } from "@/types/bookNowPopup";
import {
  Accessibility,
  ChevronLeft,
  ChevronRight,
  Cigarette,
  PawPrint,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { InfoTooltip } from "../common/InfoToolTip";
import styles from "./styles/ListingCard.module.scss";

type ListingCardProps = {
  id: number;
  title: string;
  policy?: Policy;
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
  attributes?: CatalogProductAttributes;
  tags?: string[]; // e.g., ["POPULAR", "GUEST'S FAVOURITE"]
  allInclusive?: boolean;
  units?: Unit[];
  isMobile?: boolean;
  onShare?: (shareData: HandleShareCabinTypes) => void;
  onBookNow?: (data: {
    listing: ProductPricing;
    bookingData: BookingData;
  }) => void;
};

export default function ListingCard({
  id,
  title,
  images,
  policy,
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
  attributes,
  tags = [],
  allInclusive = false,
  units = [],
  onShare,
  isMobile = false,
  onBookNow,
}: ListingCardProps) {
  const router = useRouter();
  const [isViewDetailsPending, setIsViewDetailsPending] = useState(false);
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

  const isFullyBooked = availability <= 0 || units.length === 0;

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
      attributes,
      tags,
      allInclusive: allInclusive || false,
      units,
    };
    onBookNow?.({ listing, bookingData });
  };

  return (
    <div
      className={cn(
        "listing-card overflow-visible rounded-2xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-lg",
        isBookNowHovered && "book-now-hovered"
      )}
    >
      <div
        className={cn("flex", isMobile ? "flex-col" : "flex-col md:flex-row")}
      >
        {/* Image Slider Section */}
        <div
          className={cn(
            "relative flex-shrink-0 overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none",
            isMobile ? "h-70 md:h-100 w-full" : "w-full xl:w-80 2xl:w-104"
          )}
          style={{ touchAction: "pan-y" }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onWheel={onWheel}
        >
          {/* Main Image */}
          <div
            className="relative w-full  h-full cursor-pointer active:cursor-grabbing select-none"
            onMouseDown={onDesktopMouseDown}
            onClick={() => {
              if (isViewDetailsPending) return;
              router.push(`/cabin-details/${id}`);
            }}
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
                    className={cn(
                      "flex items-center rounded-full bg-white/70 font-semibold text-brand-black backdrop-blur-sm",
                      isMobile
                        ? "gap-1 px-2 py-0.5 text-[0.625rem]"
                        : "md:gap-1 md:px-2 md:py-0.5 md:text-[0.625rem] 2xl:gap-1.5 2xl:px-3 2xl:py-1 2xl:text-xs"
                    )}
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
                className={cn(
                  styles.allInclusiveBadge,
                  "rounded-tr-[1.25rem] bg-brand-orange font-semibold text-white",
                  isMobile
                    ? "px-3 py-4 text-xs"
                    : "md:px-2 md:py-2.5 md:text-[0.625rem] 2xl:px-3 2xl:py-4 2xl:text-xs"
                )}
              >
                {/* <p className="mb-0 text-center">ALL</p>
                <p className="mb-0 text-center">INCLUSIVE</p> */}
                <p className="m-0 leading-none text-center">ALL</p>
                <p className="m-0 leading-none text-center">INCLUSIVE</p>
              </div>
            </div>
          )}

          {/* Heart Icon - Top Right */}
          {/* <button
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
          </button> */}

          {/* Share Icon - Bottom Right */}
          <button
            className={cn(
              "listing-card-overlay-bg absolute z-10 rounded-full transition-colors",
              isMobile
                ? "bottom-3 right-3 p-1.5"
                : "md:bottom-3 md:right-3 md:p-1.5 2xl:bottom-4 2xl:right-4 2xl:p-2"
            )}
            aria-label="Share"
            onClick={(e) => {
              e.stopPropagation();
              if (onShare) {
                onShare({
                  id,
                  title,
                  imageUrl: images[0],
                  attributes: attributes ?? {},
                  shareUrl: `${window.location.origin}/cabin-details/${id}`,
                });
              } else {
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
              }
            }}
          >
            <Image
              src="/icons/share.svg"
              alt="Share"
              width={isMobile ? 16 : 20}
              height={isMobile ? 16 : 20}
              className={cn(
                isMobile ? "h-4 w-4" : "h-4 w-4 md:h-4 md:w-4 2xl:h-5 2xl:w-5"
              )}
              unoptimized
            />
          </button>

          {/* Side Arrows */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-3 md:bottom-3 md:gap-2 2xl:bottom-4 2xl:gap-3">
              <button
                onClick={(e) => goToPrevImage(e)}
                className={cn(
                  "rounded-full bg-white text-[var(--brand-black)] shadow-md transition-colors hover:bg-[var(--brand-orange)] hover:text-white",
                  isMobile ? "p-1.5" : "md:p-1.5 2xl:p-2"
                )}
                aria-label="Previous image"
              >
                <ChevronLeft size={isMobile ? 18 : 14} />
              </button>
              <button
                onClick={(e) => goToNextImage(e)}
                className={cn(
                  "rounded-full bg-white text-[var(--brand-black)] shadow-md transition-colors hover:bg-[var(--brand-orange)] hover:text-white",
                  isMobile ? "p-1.5" : "md:p-1.5 2xl:p-2"
                )}
                aria-label="Next image"
              >
                <ChevronRight size={isMobile ? 18 : 14} />
              </button>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between",
            isMobile
              ? "px-4 pb-4 pt-3"
              : "md:px-4 md:pb-4 md:pt-2 xl:px-5 xl:pb-5 2xl:px-6 2xl:pb-6 2xl:pt-3"
          )}
        >
          {/* Top Section */}
          <div>
            {/* Title & Rating */}
            <div className="flex justify-between items-center">
              <div className="flex flex-wrap justify-between gap-2">
                {/* Title div */}
                <div>
                  <h3
                    className={cn(
                      "font-semibold text-brand-black",
                      isMobile
                        ? "mb-1 text-lg"
                        : "md:mb-1.5 md:text-lg 2xl:mb-2 2xl:text-xl"
                    )}
                  >
                    {title}
                  </h3>
                </div>
                {/* Policy div */}
                <div className="flex gap-3">
                  {policy?.petsAllowed && (
                    <InfoTooltip label="Pets Allowed">
                      <PawPrint className="size-4 shrink-0 2xl:size-6 text-brand-black hover:text-[var(--brand-orange-200)]" />
                    </InfoTooltip>
                  )}

                  {policy?.wheelchairAccessible && (
                    <InfoTooltip label="Wheelchair Accessible">
                      <Accessibility className="size-4 shrink-0 2xl:size-6 text-brand-black hover:text-[var(--brand-orange-200)]" />
                    </InfoTooltip>
                  )}

                  {policy?.smokingAllowed && (
                    <InfoTooltip label="Smoking Allowed">
                      <Cigarette className="size-4 shrink-0 2xl:size-6 text-brand-black hover:text-[var(--brand-orange-200)]" />
                    </InfoTooltip>
                  )}
                </div>
              </div>
              <p className={cn(styles.locationsAvailable, "mb-0 flex")}>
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
              className={cn(
                "flex items-center gap-4",
                isMobile ? "mb-2" : "md:mb-2 2xl:mb-3"
              )}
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
                  className={cn(
                    "font-medium text-brand-black",
                    isMobile ? "text-xs" : "md:text-xs 2xl:text-sm"
                  )}
                >
                  Accommodates {capacity} Guests
                </span>
              </div>
            </div>

            {/* Description */}
            <p
              className={cn(
                styles.catalogDescription,
                isMobile ? "mb-2" : "md:mb-2 2xl:mb-3"
              )}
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
              <p className="text-gray-600 mb-3 md:text-xs md:mb-2 2xl:text-sm 2xl:mb-3">
                {amenityCount > 10 ? "10+" : amenityCount} Amenities
              </p>
            )}

            {/* Features */}
            <p
              className={cn(
                "font-medium text-brand-black",
                isMobile
                  ? "mb-3 text-xs"
                  : "md:mb-3 md:text-xs 2xl:mb-4 2xl:text-sm"
              )}
            >
              {features}
            </p>
          </div>

          {/* Bottom Section - Pricing and Actions */}
          <div>
            {/* Discount Badge */}
            {discount > 0 && (
              <div className={cn(isMobile ? "mb-2" : "md:mb-2 2xl:mb-4")}>
                <span
                  className={cn(
                    "border-circular-pill px-2 py-1 font-semibold",
                    isMobile ? "text-xs" : "md:text-xs 2xl:text-sm"
                  )}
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
            <div className={cn(isMobile ? "mb-3" : "md:mb-1.5 2xl:mb-2")}>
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
                    className={cn(styles.originalPrice, "mb-0")}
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
              className={cn(
                styles.locationsAvailable,
                "flex",
                isMobile ? "mb-4" : "md:mb-3 2xl:mb-4"
              )}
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
            <div className="flex md:gap-2 2xl:gap-3">
              <button
                type="button"
                className={styles.viewDetailsButton}
                disabled={isViewDetailsPending}
                aria-busy={isViewDetailsPending}
                style={
                  isMobile
                    ? { height: "2.25rem", paddingLeft: "14px" }
                    : undefined
                }
                onClick={() => {
                  if (isViewDetailsPending) return;
                  setIsViewDetailsPending(true);
                  router.push(`/cabin-details/${id}`);
                }}
              >
                <span className="mr-2">
                  {isViewDetailsPending ? "Opening…" : "View Details"}
                </span>
                <Image
                  src="/icons/orange-circle-arrow.svg"
                  alt=""
                  width={isMobile ? 24 : 28}
                  height={isMobile ? 24 : 28}
                  className={cn(
                    isMobile
                      ? "h-6 w-6"
                      : "h-6 w-6 md:h-6 md:w-6 2xl:h-7 2xl:w-7"
                  )}
                  unoptimized
                  aria-hidden
                />
              </button>
              {isFullyBooked ? (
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
                  <span className="mr-2">Sold Out</span>
                  <Image
                    src="/icons/orange-circle-arrow.svg"
                    alt="Arrow in circle"
                    width={isMobile ? 24 : 28}
                    height={isMobile ? 24 : 28}
                    className={cn(
                      isMobile
                        ? "h-6 w-6"
                        : "h-6 w-6 md:h-6 md:w-6 2xl:h-7 2xl:w-7"
                    )}
                    unoptimized
                  />
                </button>
              ) : (
                <BookNowPopup
                  title={title}
                  maxGuests={capacity}
                  units={units}
                  locationName={title}
                  productId={id.toString()}
                  petsAllowed={policy?.petsAllowed ?? true}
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
                      className={cn(
                        isMobile
                          ? "h-6 w-6"
                          : "h-6 w-6 md:h-6 md:w-6 2xl:h-7 2xl:w-7"
                      )}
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
        <DialogContent
          className={cn(
            "w-full rounded-xl bg-white p-6 shadow-lg [&>button]:hidden",
            "max-w-lg"
          )}
        >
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
