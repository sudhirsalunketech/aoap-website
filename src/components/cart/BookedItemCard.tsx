"use client";

import { CalendarDays, Dot, Moon, Users } from "lucide-react";
import Image from "next/image";
import { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import styles from "./BookedItemCard.module.scss";
import { GroupCart } from "@/components/icons/GroupCart";
import { CartDeleteIcon } from "@/components/icons/CartDeleteIcon";
import { CartEditIcon } from "@/components/icons/CartEditIcon";
import PriceBreakdownPopover from "@/components/common/PriceBreakdownPopover";

import { ButtonVariant } from "@/types/common";
import {
  cn,
  getACPFromAttributes,
  getCurrencyFormat,
  getNightDifference,
  pluralize,
} from "@/lib/utils";
import { CartItem } from "@/types/cart";
import {
  extractFeaturesFromAmenities,
  getBookingCardCheckInCheckOutString,
} from "@/lib/utils/cart";
import { parseCartLineTotal } from "@/lib/utils/booking-summary";

type BookedItemCardProps = {
  children?: ReactNode;
  item: CartItem;
  onEdit: (cartItem: CartItem) => void;
  onDelete: (cartItem: CartItem) => void;
  className?: string;
};

export function BookedItemCard({
  children,
  item,
  onEdit,
  onDelete,
  className,
}: BookedItemCardProps) {
  const nights = getNightDifference(item.startDate || "", item.endDate || "");
  const lineTotal = parseCartLineTotal(item);
  const name = item?.productName || "";
  const dateRange = getBookingCardCheckInCheckOutString(
    item.startDate,
    item.endDate
  );
  const nightsPluralized = pluralize({
    length: nights,
    singular: "Night",
    plural: "Nights",
    showCount: true,
  });
  const guestsPluralized = pluralize({
    length: item.guestsCount ?? 0,
    singular: "Guest",
    plural: "Guests",
    showCount: true,
  });
  const guestBreakdown = getACPFromAttributes(
    item?.attribute?.adult ?? 1,
    item?.attribute?.child ?? 0,
    item?.attribute?.pet ?? 0
  );
  const features = extractFeaturesFromAmenities(item);
  const unitId = item?.unitName?.toString() || "";
  const imageSrc = item.productImage || "";
  return (
    <div className="flex flex-col w-full gap-4 rounded-xl border bg-white p-4 shadow-sm max-w-4xl">
      <div className={cn("flex gap-4", className)}>
        <div
          className={`${styles.productImage} overflow-hidden rounded-lg border-2 border-gray-200 md:shrink-0`}
        >
          <Image
            src={imageSrc}
            alt={name}
            width={0}
            height={0}
            className="object-cover !size-full"
            sizes="100%"
          />
        </div>

        <div className="flex flex-col gap-2.5 w-4/6 md:w-full lg:w-4/6">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`${styles.title} font-medium text-brand-black truncate`}
            >
              {name}
            </h3>
            <div className="flex shrink-0 items-center gap-2">
              <BookedItemCardPriceBreakdown
                item={item}
                name={name}
                nights={nights}
                lineTotal={lineTotal}
                className="!hidden lg:!inline"
              />

              <Button
                type="button"
                onClick={() => onEdit(item)}
                variant={ButtonVariant.ICON}
                aria-label="Edit booking"
              >
                <CartEditIcon className={styles.icon} aria-hidden />
              </Button>
            </div>
          </div>

          <div
            className={`flex flex-wrap items-center gap-x-4 gap-y-2  text-(--brand-black) ${styles.features}`}
          >
            <span className="inline-flex items-center gap-1">
              <CalendarDays
                className={`${styles.icon} text-brand-orange`}
                aria-hidden
              />
              {dateRange}
            </span>
            <span className="inline-flex items-center gap-1">
              <Moon
                className={`${styles.icon}  text-brand-orange`}
                aria-hidden
              />
              {nightsPluralized}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users
                className={`${styles.icon} size-5 text-brand-orange`}
                aria-hidden
              />
              {guestsPluralized}
            </span>
          </div>

          <div className={`text-black-500 ${styles.features}`}>
            {features.map((feature, index) => (
              <span key={`${feature}-${index.toString()}`}>
                {index > 0 && <Dot className="!inline" />}
                {feature}
              </span>
            ))}
          </div>

          <BookedItemCardPriceBreakdown
            item={item}
            nights={nights}
            name={name}
            lineTotal={lineTotal}
            className="!block lg:!hidden text-left"
          />
          <BookedItemCardUnitDetails
            item={item}
            unitName={unitId}
            guestBreakdown={guestBreakdown}
            onDelete={onDelete}
            className="hidden lg:flex"
          />
        </div>
      </div>
      <BookedItemCardUnitDetails
        item={item}
        unitName={unitId}
        guestBreakdown={guestBreakdown}
        onDelete={onDelete}
        className="lg:hidden"
      />
      {children}
    </div>
  );
}

type BookedItemCardUnitDetailsProps = {
  item: CartItem;
  guestBreakdown: string;
  onDelete: (cartItem: CartItem) => void;
  unitName: string;
  className?: string;
};

function BookedItemCardUnitDetails({
  item,
  unitName,
  onDelete,
  guestBreakdown,
  className,
}: BookedItemCardUnitDetailsProps) {
  return (
    <div
      className={cn(
        "base-text flex items-center justify-between gap-3 border rounded-xl p-3 w-full",
        className
      )}
    >
      <span className="font-medium text-brand-black">{unitName}</span>

      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-brand-black">
          <GroupCart className={styles.largerIcon} aria-hidden />
          {guestBreakdown}
        </span>

        <Button
          type="button"
          variant={ButtonVariant.ICON}
          onClick={() => onDelete(item)}
          aria-label="Remove booking"
        >
          <CartDeleteIcon className={styles.deleteIcon} aria-hidden />
        </Button>
      </div>
    </div>
  );
}

type BookedItemCardPriceBreakdownProps = {
  item: CartItem;
  nights: number;
  lineTotal: number | null;
  name: string;
  className?: string;
};

function BookedItemCardPriceBreakdown({
  item,
  name,
  nights,
  lineTotal,
  className,
}: BookedItemCardPriceBreakdownProps) {
  return (
    <PriceBreakdownPopover productName={name} item={item} nights={nights}>
      <span
        className={cn(
          `${styles.price} font-medium text-(--brand-orange-200) underline hidden md:inline`,
          className
        )}
      >
        {lineTotal ? getCurrencyFormat(lineTotal) : "N/A"}
      </span>
    </PriceBreakdownPopover>
  );
}
