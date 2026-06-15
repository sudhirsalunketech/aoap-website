"use client";

import BookNowPopup from "@/components/common/BookNowPopup";
import PriceBreakdownPopover from "@/components/common/PriceBreakdownPopover";
import {
  cn,
  getACPFromAttributes,
  getDateFormat,
  getNightDifference,
  pluralize,
} from "@/lib/utils";
import type { CartItem } from "@/types/cart";
import { BookingData } from "@/types/bookNowPopup";
import { CalendarIcon, DollarSign, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import React from "react";
import type {
  BookingSummaryDeleteTarget,
  BookingSummaryListing,
} from "./bookingSummary.types";
import {
  displayUnitCodeFromCartItem,
  formatUsdFromApi,
  groupCartItemsByProduct,
  guestDisplayParts,
  parseCartLineTotal,
  resolveCartProductId,
} from "./bookingSummary.utils";
import styles from "./styles/BookingSummary.module.scss";
import { DateFormat } from "@/types/utils";
import { CartEditIcon } from "../icons/CartEditIcon";
import { Button } from "../ui/Button";
import { ButtonVariant } from "@/types/common";
import { CartDeleteIcon } from "../icons/CartDeleteIcon";

type BookingSummaryGroupedCartItemsProps = {
  cartItems: CartItem[];
  showActions: boolean;
  listings: BookingSummaryListing[];
  nights: number;
  t: (key: string) => string;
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
  nights,
  t,
  onEditAddon,
  onDeleteTarget,
  onRebookProduct,
}: BookingSummaryGroupedCartItemsProps) {
  return (
    <div className="space-y-4">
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
                    {formatUsdFromApi(Number(item.rateSnapshot?.totalPrice))}
                  </span>
                </div>
              </div>
              {showActions ? (
                <div className={styles.addonCartItemActionsRow}>
                  <Button
                    aria-label={t("edit")}
                    type="button"
                    className="bg-(--light-orange-100) hover:bg-(--light-orange-200)"
                    variant={ButtonVariant.ICON}
                    onClick={() => onEditAddon(item)}
                  >
                    <CartEditIcon size={24} />
                  </Button>
                  <Button
                    type="button"
                    className="bg-(--light-orange-100) hover:bg-(--light-orange-200)"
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
                    <CartDeleteIcon size={24} />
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
                      "flex w-full flex-col items-start gap-1"
                    )}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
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
                            className="bg-(--light-orange-100) hover:bg-(--light-orange-200)"
                            variant={ButtonVariant.ICON}
                            onClick={() => onEditAddon(item)}
                          >
                            <CartEditIcon size={24} />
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
                          `(${nights} ${pluralize({ length: nights, singular: "Night", plural: "Nights" })})`}
                      </span>
                    </div>
                    <PriceBreakdownPopover
                      productName={productName}
                      item={item}
                      nights={nights}
                    >
                      <span className={styles.cartItemPrice}>
                        ${formatUsdFromApi(productTotal)}
                      </span>
                    </PriceBreakdownPopover>
                  </div>
                </div>
              </div>
              <div className="mt-3 space-y-3">
                <div
                  key={`${productKey}-${item.unitCode}`}
                  className="flex w-full min-w-0 items-center gap-2"
                >
                  <div className="min-w-0 shrink overflow-hidden pr-1">
                    <span className="text-base font-medium text-brand-black truncate block">
                      Cabin {item.unitName}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                    <div className="relative group flex min-w-0 items-center justify-end gap-2">
                      <Image
                        src="/icons/groups-cart.svg"
                        alt={t("capacity")}
                        width={20}
                        height={20}
                        className={cn(styles.cartItemCapacityIcon, "shrink-0")}
                        unoptimized
                      />
                      <span className="text-sm text-brand-black cursor-default truncate text-right">
                        {item.guestsCount} (
                        {getACPFromAttributes(
                          item?.attribute?.adult ?? 1,
                          item?.attribute?.child ?? 0,
                          item?.attribute?.pet ?? 0
                        )}
                        )
                      </span>
                      <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 hidden w-max min-w-55 max-w-full px-8 -translate-x-1/2 rounded-2xl border border-[#E2E2E2] bg-white px-4 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.12)] group-hover:block">
                        <p className="text-sm font-medium text-[#1f1f1f]"></p>
                      </div>
                    </div>
                    <div className={cn(styles.cartItemActions, "shrink-0")}>
                      <Button
                        aria-label={t("delete")}
                        type="button"
                        variant={ButtonVariant.ICON}
                        className="bg-(--light-orange-100) hover:bg-(--light-orange-200)"
                        onClick={() =>
                          onDeleteTarget({
                            id: (item.cartItemId || "").toString(),
                            label: `${item.productName} (Cabin ${item.unitCode})`,
                          })
                        }
                      >
                        <CartDeleteIcon size={24} />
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
