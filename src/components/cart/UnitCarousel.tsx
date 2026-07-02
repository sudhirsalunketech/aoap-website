import { useMemo } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/Carousel";
import { BookingSummaryThumbnail } from "@/components/common/booking-summary/BookingSummaryThumbnail";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { Features } from "./Features";
import summaryStyles from "@/components/common/styles/BookingSummary.module.scss";

import { Unit } from "@/lib/api/catalogs";
import {
  getACPFromAttributes,
  getCurrencyFormat,
  getTodaysDate,
} from "@/lib/utils";
import { BookingModalCounter, CartItem } from "@/types/cart";
import styles from "./UnitCarousel.module.scss";
import { getCartItemTotal, handleCartItemUpdate } from "@/lib/utils/cart";
import { useAppDispatch } from "@/store/hooks";
import showToast from "@/lib/toast";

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
  const dispatch = useAppDispatch();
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
  const lineTotal = getCartItemTotal(item);
  const today = getTodaysDate();

  const handleSwap = async (unit: Unit) => {
    const counterCounts: BookingModalCounter = {
      adult: item?.attribute?.adult || 1,
      child: item?.attribute?.child || 0,
      pet: item?.attribute?.pet || 0,
    };
    const startDate = item?.startDate ? new Date(item?.startDate) : today;
    const endDate = item?.endDate ? new Date(item?.endDate) : today;
    const bookingDateRange = {
      from: startDate,
      to: endDate,
    };

    const newItem: CartItem = {
      ...item,
      unitId: unit.unitId,
    };

    const response = await handleCartItemUpdate(
      newItem,
      counterCounts,
      dispatch,
      bookingDateRange
    );
    if (response?.meta?.requestStatus === "fulfilled") {
      showToast.success("Success!", "Item swapped successfully");
    } else {
      showToast.error("Error!", "Item swap failed, try again later");
    }
  };

  return (
    <div className={`${styles.carouselContainer} rounded-xl`}>
      <Carousel className={styles.carouselContent} opts={{ loop: true }}>
        <CarouselContent>
          {units
            .filter((unit) => !unit.booked)
            .map((unit) => {
              return (
                <CarouselItem
                  key={`${unit.name}-carousel-item`}
                  className="flex items-start lg:items-center gap-2"
                >
                  <BookingSummaryThumbnail
                    imageSrc={imageSrc || ""}
                    name={unit.name}
                    className={`${summaryStyles.cartItemImage} !h-full lg:h-24`}
                  />
                  <div className="flex flex-col gap-4 w-full">
                    <span className="font-medium text-(--brand-orange-200) underline hidden md:inline self-end">
                      {lineTotal ? getCurrencyFormat(lineTotal) : "N/A"}
                    </span>
                    <div className="flex justify-between items-end flex-col lg:flex-row gap-4">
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
                        <Features features={amenities} />
                      </div>

                      <CTAButtonV2
                        variant="dark"
                        text={"Swap to This Unit"}
                        showAnimation
                        className="!w-full lg:!w-auto !bg-(--accent-green)"
                        textClassName="text-sm"
                        iconSrc="/images/svg/arrow-forward-white.svg"
                        onClick={() => handleSwap(unit)}
                      />
                    </div>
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
