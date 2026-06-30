import { useCallback, useEffect, useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { addDays } from "date-fns";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/Carousel";
import { BookingSummaryThumbnail } from "@/components/common/booking-summary/BookingSummaryThumbnail";
import summaryStyles from "@/components/common/styles/BookingSummary.module.scss";

import { useAppSelector } from "@/store/hooks";
import {
  BulkProductPricingParams,
  fetchBulkProductPricing,
  Unit,
} from "@/lib/api/catalogs";
import {
  debugLog,
  getACPFromAttributes,
  getDateFormat,
  getTodaysDate,
} from "@/lib/utils";
import { selectCartSummary } from "@/store/features/cartSlice";
import { DateFormat } from "@/types/utils";
import showToast from "@/lib/toast";
import { CartItem } from "@/types/cart";
import styles from "./UnitCarousel.module.scss";

type UnitCarouselProps = {
  item: CartItem;
  imageSrc?: string;
  amenities: string[];
  units: Unit[];
};

export function UnitCarousel({
  item,
  imageSrc,
  amenities,
  units,
}: UnitCarouselProps) {
  const guestsCount = useMemo(() => {
    const adults = item?.attribute?.adult || 0;
    const children = item?.attribute?.child || 0;
    const pets = item?.attribute?.pet || 0;
    return {
      adult: adults,
      child: children,
      pet: pets,
    };
  }, [item?.attribute]);

  return (
    <div className={`${styles.carouselContainer} rounded-xl`}>
      <Carousel className={styles.carouselContent}>
        <CarouselContent>
          {units.map((unit) => {
            return (
              <CarouselItem
                key={`${unit.name}-carousel-item`}
                className="flex items-center gap-2"
              >
                <BookingSummaryThumbnail
                  imageSrc={imageSrc || ""}
                  name={unit.name}
                  className={summaryStyles.cartItemImage}
                />
                <div className="space-y-4">
                  <h4 className="text-base font-semibold">
                    Unit {unit.name} (
                    {getACPFromAttributes(
                      guestsCount.adult,
                      guestsCount.child,
                      guestsCount.pet,
                      true
                    )}
                    )
                  </h4>
                  <p> {amenities.join(", ")}</p>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <CarouselPrevious
          className={styles.carouselButton}
          iconClassName={styles.carouselIcon}
        />
        <CarouselNext
          className={styles.carouselButton}
          iconClassName={styles.carouselIcon}
        />
      </Carousel>
    </div>
  );
}
