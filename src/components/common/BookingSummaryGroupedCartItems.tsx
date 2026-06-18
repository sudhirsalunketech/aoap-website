"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { CalendarIcon, DollarSign } from "lucide-react";
import React from "react";

import BookNowPopup from "@/components/common/BookNowPopup";
import PriceBreakdownPopover from "@/components/common/PriceBreakdownPopover";
import { CartEditIcon } from "@/components/icons/CartEditIcon";
import { CartDeleteIcon } from "@/components/icons/CartDeleteIcon";
import { Button } from "@/components/ui/Button";

import {
  cn,
  getACPFromAttributes,
  getCurrencyFormat,
  getDateFormat,
  getNightDifference,
  pluralize,
} from "@/lib/utils";
import type { CartItem } from "@/types/cart";
import { BookingData } from "@/types/bookNowPopup";
import type {
  BookingSummaryDeleteTarget,
  BookingSummaryListing,
} from "@/types/booking-summary";
import {
  parseCartLineTotal,
  resolveCartProductId,
} from "@/lib/utils/booking-summary";
import styles from "./styles/BookingSummary.module.scss";
import { DateFormat } from "@/types/utils";
import { ButtonVariant } from "@/types/common";

type BookingSummaryGroupedCartItemsProps = {
  cartItems: CartItem[];
  showActions: boolean;
  listings: BookingSummaryListing[];
  onEditAddon: (item: CartItem) => void;
  onDeleteTarget: (target: BookingSummaryDeleteTarget) => void;
  onRebookProduct: (
    listingMeta: BookingSummaryListing | undefined,
    firstItem: CartItem,
    productLines: CartItem[],
    bookingData: BookingData
  ) => void;
};

export function BookingSummaryGroupedCartItems({
  cartItems,
  showActions,
  listings,
  onEditAddon,
  onDeleteTarget,
  onRebookProduct,
}: BookingSummaryGroupedCartItemsProps) {
  const t = useTranslations("Listings");
  return (
    <div className="booking-summary-card__content">
      {cartItems.map((item) => {
        const productKey = item.cartItemId;
        if (!item.unitId) {
          return (
            <div key={productKey} className={styles.addonCartCard}>
              <div className={styles.addonCartItem}>
                <div className={styles.cartItemImage}>
                  {item.productImage ? (
                    <Image
                      src={item.productImage}
                      alt={(item.productName as string) || ""}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : null}
                </div>
                <div className={styles.addonCartItemDetails}>
                  <div className={styles.addonCartItemTitleRow}>
                    <h4 className={styles.addonCartItemTitle}>
                      {item.productName}
                    </h4>
                    <span className={styles.addonCartItemQty}>
                      QTY: {Number(item.quantity)}
                    </span>
                  </div>
                  <span className={styles.addonCartItemPrice}>
                    <DollarSign size={14} strokeWidth={2} aria-hidden />
                    {getCurrencyFormat(Number(item.rateSnapshot?.totalPrice))}
                  </span>
                </div>
              </div>
              {showActions ? (
                <div className={styles.addonCartItemActionsRow}>
                  <Button
                    aria-label={t("edit")}
                    type="button"
                    variant={ButtonVariant.ICON}
                    onClick={() => onEditAddon(item)}
                  >
                    <CartEditIcon className="booking-summary-card__icon-button" />
                  </Button>
                  <Button
                    type="button"
                    aria-label={t("delete")}
                    variant={ButtonVariant.ICON}
                    onClick={() =>
                      onDeleteTarget({
                        id: String(item.cartItemId ?? ""),
                        label: item.productName || "",
                        isAddon: true,
                      })
                    }
                  >
                    <CartDeleteIcon className="booking-summary-card__icon-button" />
                  </Button>
                </div>
              ) : null}
            </div>
          );
        }

        const productName = (item.productName as string) || "";
        const productImage = (item.productImage as string) || "";
        const productTotal = cartItems.reduce(
          (sum: number, cartItem: CartItem) =>
            sum + (parseCartLineTotal(cartItem) ?? 0),
          0
        );
        const productIdStr = resolveCartProductId(item);
        const listingForProduct = listings.find(
          (l) => String(l.id) === productIdStr
        );
        const popupUnits = listingForProduct?.units ?? [];
        const editMaxGuests = listingForProduct?.capacity;
        const canEditProduct =
          showActions &&
          Boolean(productIdStr) &&
          Boolean(listingForProduct) &&
          Boolean(editMaxGuests && editMaxGuests > 0) &&
          popupUnits.length > 0;
        const nights = getNightDifference(
          item.startDate ?? "",
          item.endDate ?? ""
        );

        return (
          <React.Fragment key={productKey}>
            <div className="border border-gray-200 rounded-lg px-3 py-4">
              <div className={styles.cartItem}>
                <div className={styles.cartItemImage}>
                  {productImage && (
                    <Image
                      src={productImage}
                      alt={productName}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  )}
                </div>
                <div className={styles.cartItemContent}>
                  <div
                    className={cn(
                      styles.cartItemHeader,
                      "flex w-full flex-col items-start"
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <h4 className={styles.cartItemTitle}>{productName}</h4>
                      {canEditProduct && (
                        <BookNowPopup
                          title={productName}
                          maxGuests={editMaxGuests as number}
                          units={popupUnits}
                          locationName={productName}
                          productId={productIdStr}
                          petsAllowed={
                            listingForProduct?.policy?.petsAllowed ?? true
                          }
                          onBook={(bookingData) =>
                            onRebookProduct(
                              listingForProduct,
                              item,
                              cartItems,
                              bookingData
                            )
                          }
                        >
                          <Button
                            aria-label={t("edit")}
                            type="button"
                            variant={ButtonVariant.ICON}
                          >
                            <CartEditIcon className="booking-summary-card__icon-button" />
                          </Button>
                        </BookNowPopup>
                      )}
                    </div>
                    <div className="flex gap-2 items-center">
                      <CalendarIcon size={16} />
                      <span>
                        {getDateFormat(
                          item.startDate,
                          DateFormat.DATE_IN_WORDS_WITHOUT_YEAR
                        )}{" "}
                        -{" "}
                        {getDateFormat(
                          item.endDate,
                          DateFormat.DATE_IN_WORDS_WITHOUT_YEAR
                        )}{" "}
                        {item.startDate &&
                          item.endDate &&
                          `(${pluralize({ showCount: true, length: nights, singular: "Night", plural: "Nights" })})`}
                      </span>
                    </div>
                    <PriceBreakdownPopover
                      productName={productName}
                      item={item}
                      nights={nights}
                    >
                      <span className={styles.cartItemPrice}>
                        {getCurrencyFormat(productTotal)}
                      </span>
                    </PriceBreakdownPopover>
                  </div>
                </div>
              </div>
              <div className="mt-2.5">
                <div
                  key={`${productKey}-${item.unitCode}`}
                  className="flex w-full min-w-0 items-center gap-2"
                >
                  <div className="min-w-0 shrink overflow-hidden pr-1">
                    <span className="font-medium text-brand-black truncate block">
                      Cabin {item.unitName}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                    <div className="relative flex min-w-0 items-center justify-end gap-2">
                      <Image
                        src="/icons/groups-cart.svg"
                        alt={t("capacity")}
                        width={20}
                        height={20}
                        className={cn(styles.cartItemCapacityIcon, "shrink-0")}
                        unoptimized
                      />
                      <span className="text-brand-black cursor-default truncate text-right">
                        {item.guestsCount} (
                        {getACPFromAttributes(
                          item?.attribute?.adult ?? 1,
                          item?.attribute?.child ?? 0,
                          item?.attribute?.pet ?? 0
                        )}
                        )
                      </span>
                    </div>
                    <div className={cn(styles.cartItemActions, "shrink-0")}>
                      <Button
                        aria-label={t("delete")}
                        type="button"
                        variant={ButtonVariant.ICON}
                        onClick={() =>
                          onDeleteTarget({
                            id: (item.cartItemId || "").toString(),
                            label: `${item.productName} (Cabin ${item.unitCode})`,
                          })
                        }
                      >
                        <CartDeleteIcon className="booking-summary-card__icon-button" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}
