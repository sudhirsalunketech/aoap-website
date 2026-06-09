"use client";

import Logo from "@/components/ui/Logo";
import { useRouter } from "@/i18n/navigation";
import { cn, getCurrencyFormat } from "@/lib/utils";
import type { AddonCardProps } from "@/types/addon";
import Image from "next/image";
import { useState } from "react";
import styles from "./styles/ListingCard.module.scss";

export default function AddonCard({
  title,
  description,
  price,
  priceSuffix,
  useLogoPlaceholder = true,
  image,
  isMobile = false,
  className,
  detailsPath,
  onViewDetails,
  onAddToCart,
}: AddonCardProps) {
  const router = useRouter();
  const [isViewDetailsPending, setIsViewDetailsPending] =
    useState<boolean>(false);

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

  const showLogo = useLogoPlaceholder || !image;

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border border-gray-200 bg-white",
        className
      )}
    >
      <div className="relative h-56 w-full bg-off-white">
        {showLogo ? (
          <div className="flex h-full items-center justify-center">
            <Logo variant="dark" className="h-12 w-30" wrapInLink={false} />
          </div>
        ) : (
          <Image src={image} alt={title} fill className="object-cover" />
        )}
      </div>

      <div className="flex flex-col p-4">
        <h3 className="mb-2 text-lg font-semibold text-brand-black">{title}</h3>

        <p className="mb-3 line-clamp-2 text-sm text-gray-600">{description}</p>

        <p className="mb-4 flex flex-wrap items-baseline gap-1">
          <span className={styles.price}>{getCurrencyFormat(price)}</span>
          {priceSuffix ? (
            <span className="text-sm font-medium text-brand-black">
              {priceSuffix}
            </span>
          ) : null}
        </p>

        <div className="flex md:gap-2 2xl:gap-3">
          <button
            type="button"
            className={styles.viewDetailsButton}
            disabled={isViewDetailsPending || (!onViewDetails && !detailsPath)}
            aria-busy={isViewDetailsPending}
            style={
              isMobile ? { height: "2.25rem", paddingLeft: "14px" } : undefined
            }
            onClick={handleViewDetails}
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
                isMobile ? "h-6 w-6" : "h-6 w-6 md:h-6 md:w-6 2xl:h-7 2xl:w-7"
              )}
              unoptimized
              aria-hidden
            />
          </button>
          <button
            type="button"
            className={styles.bookNowButton}
            style={
              isMobile ? { height: "2.25rem", paddingLeft: "14px" } : undefined
            }
            onClick={onAddToCart}
          >
            <span className="mr-2">Add to Cart</span>
            <Image
              src="/icons/orange-circle-arrow.svg"
              alt=""
              width={isMobile ? 24 : 28}
              height={isMobile ? 24 : 28}
              className={cn(
                isMobile ? "h-6 w-6" : "h-6 w-6 md:h-6 md:w-6 2xl:h-7 2xl:w-7"
              )}
              unoptimized
              aria-hidden
            />
          </button>
        </div>
      </div>
    </div>
  );
}
