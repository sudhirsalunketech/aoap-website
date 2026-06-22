"use client";

import Image from "next/image";
import { useState } from "react";

import AddonCarousel from "@/components/addons/AddonCarousel";
import styles from "@/components/ui/styles/ListingCard.module.scss";

import { useRouter } from "@/i18n/navigation";
import { cn, getCurrencyFormat } from "@/lib/utils";

import { AddonCarouselVariant, type AddonCardProps } from "@/types/addon";

export default function AddonCard({
  product,
  name,
  description,
  price,
  pricingUnit,
  image,
  className,
  detailsPath,
  onViewDetails,
  onAddToCart,
  isMobile = false,
}: AddonCardProps) {
  const displayName = product?.name ?? name;
  const displayDescription = product?.description ?? description;
  const images =
    product?.images && product.images.length > 0
      ? product.images
      : image
        ? [image]
        : [];
  const router = useRouter();
  const [isViewDetailsPending, setIsViewDetailsPending] =
    useState<boolean>(false);

  const imageAlt = displayName?.trim()
    ? `${displayName.trim()} addon`
    : "Addon image";

  const handleViewDetails = () => {
    if (isViewDetailsPending) return;

    if (onViewDetails) {
      setIsViewDetailsPending(true);
      try {
        onViewDetails();
      } finally {
        setIsViewDetailsPending(false);
      }
      return;
    }

    if (!detailsPath) return;

    setIsViewDetailsPending(true);
    router.push(detailsPath);
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border border-gray-200 bg-white",
        className
      )}
    >
      <AddonCarousel
        variant={AddonCarouselVariant.Card}
        images={images}
        alt={imageAlt}
        isMobile={isMobile}
      />

      <div className="flex flex-col p-4">
        <h3 className="mb-2 text-lg font-semibold text-brand-black">
          {displayName}
        </h3>

        <p className="mb-3 line-clamp-2 text-sm text-gray-600">
          {displayDescription}
        </p>

        <p className="mb-4 flex flex-wrap items-baseline gap-1">
          {price != null ? (
            <span className={styles.price}>{getCurrencyFormat(price)}</span>
          ) : null}
          {pricingUnit ? (
            <span className="text-sm font-medium text-brand-black">
              {pricingUnit}
            </span>
          ) : null}
        </p>

        <div className="flex md:gap-2 2xl:gap-3">
          <button
            type="button"
            className={styles.viewDetailsButton}
            disabled={isViewDetailsPending || (!onViewDetails && !detailsPath)}
            aria-busy={isViewDetailsPending}
            onClick={handleViewDetails}
          >
            <span className="mr-2">
              {isViewDetailsPending ? "Opening…" : "View Details"}
            </span>
            <Image
              src="/icons/orange-circle-arrow.svg"
              alt="Arrow in circle"
              width={28}
              height={28}
              className="h-6 w-6 2xl:h-7 2xl:w-7"
              unoptimized
            />
          </button>
          <button
            type="button"
            className={styles.bookNowButton}
            onClick={onAddToCart}
          >
            <span className="mr-2">Add to Cart</span>
            <Image
              src="/icons/orange-circle-arrow.svg"
              alt="Arrow in circle"
              width={28}
              height={28}
              className="h-6 w-6 2xl:h-7 2xl:w-7"
              unoptimized
            />
          </button>
        </div>
      </div>
    </div>
  );
}
