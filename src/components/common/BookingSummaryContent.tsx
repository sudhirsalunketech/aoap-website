"use client";

import AddonAddToCartPopup from "@/components/addons/AddonAddToCartPopup";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import Checkbox from "@/components/common/form-fields/Checkbox";
import { cn, getCurrencyFormat } from "@/lib/utils";
import type { CartItem } from "@/types/cart";
import { BookingData } from "@/types/bookNowPopup";
import { AlertCircle, Trash2 } from "lucide-react";
import Image from "next/image";
import { BookingSummaryGroupedCartItems } from "./BookingSummaryGroupedCartItems";
import type {
  BookingSummaryDeleteTarget,
  BookingSummaryListing,
} from "./bookingSummary.types";
import { formatUsdFromApi } from "./bookingSummary.utils";
import styles from "./styles/BookingSummary.module.scss";
import { SummaryLineItem } from "../cart";

type BookingSummaryContentProps = {
  isMobileView?: boolean;
  loading: boolean;
  cartItems: CartItem[];
  formattedCheckIn: string;
  formattedCheckOut: string;
  nights: number;
  displayGuestCount: number;
  remainingGuests: number;
  skipRemainingGuests: boolean;
  onSkipRemainingGuestsChange: (checked: boolean) => void;
  skipRemainingGuestsError: boolean;
  summarySubTotal: number;
  summaryTotal: number;
  showActions: boolean;
  showMobileProceedButton: boolean;
  isProceeding: boolean;
  proceedDisabled: boolean;
  resolvedProceedButtonLabel: string;
  mobileProceedButtonLabel: string;
  onProceedToPayment: () => void | Promise<void>;
  listings: BookingSummaryListing[];
  onEditAddon: (item: CartItem) => void;
  onDeleteTarget: (target: BookingSummaryDeleteTarget) => void;
  onRebookProduct: (
    listingMeta: BookingSummaryListing | undefined,
    firstItem: CartItem,
    productLines: CartItem[],
    bookingData: BookingData
  ) => void;
  deleteTarget: BookingSummaryDeleteTarget | null;
  onCloseDeleteModal: () => void;
  onConfirmDelete: () => void;
  editingAddonItem: CartItem | null;
  onEditingAddonOpenChange: (open: boolean) => void;
  editingAddonPopupAddon: {
    addonId: string;
    productId: string;
    name: string;
    image: string | null;
  } | null;
  isAddonEditSubmitting: boolean;
  onConfirmEditAddon: (payload: {
    productId: string;
    quantity: number;
    date: string;
  }) => Promise<void>;
  t: (key: string, values?: Record<string, number>) => string;
};

export function BookingSummaryContent({
  isMobileView = false,
  loading,
  cartItems,
  formattedCheckIn,
  formattedCheckOut,
  nights,
  displayGuestCount,
  remainingGuests,
  skipRemainingGuests,
  onSkipRemainingGuestsChange,
  skipRemainingGuestsError,
  summarySubTotal,
  summaryTotal,
  showActions,
  showMobileProceedButton,
  isProceeding,
  proceedDisabled,
  resolvedProceedButtonLabel,
  mobileProceedButtonLabel,
  onProceedToPayment,
  listings,
  onEditAddon,
  onDeleteTarget,
  onRebookProduct,
  deleteTarget,
  onCloseDeleteModal,
  onConfirmDelete,
  editingAddonItem,
  onEditingAddonOpenChange,
  editingAddonPopupAddon,
  isAddonEditSubmitting,
  onConfirmEditAddon,
  t,
}: BookingSummaryContentProps) {
  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <p>Loading...</p>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center">
          <Image
            src="/images/svg/empty-cart.svg"
            alt="No Content"
            width={55}
            height={49}
            style={{ width: "70px", height: "70px" }}
          />
          <p className="booking-summary-card__no-content-text">
            {t("noAccommodationsAdded")}
          </p>
        </div>
      ) : (
        <>
          <BookingSummaryGroupedCartItems
            cartItems={cartItems}
            showActions={showActions}
            listings={listings}
            nights={nights}
            t={t}
            onEditAddon={onEditAddon}
            onDeleteTarget={onDeleteTarget}
            onRebookProduct={onRebookProduct}
          />

          {remainingGuests > 0 && !skipRemainingGuests && (
            <div className="p-3 additional-accommodation-required-container flex items-start gap-2">
              <AlertCircle
                className="flex-shrink-0 mt-0.5 text-red-500"
                size={20}
                strokeWidth={1.5}
                aria-hidden
              />
              <p className="text-sm text-gray-800 additional-accommodation-required-text">
                Additional Accommodation required for&nbsp;
                <span>{remainingGuests} Remaining guests.</span>
              </p>
            </div>
          )}

          {remainingGuests > 0 && (
            <div className="mb-4 flex flex-col gap-1">
              <Checkbox
                checked={skipRemainingGuests}
                onChange={(checked) => onSkipRemainingGuestsChange(checked)}
                label={t("skipRemainingGuests", { count: remainingGuests })}
                className="flex items-start gap-2"
                labelClassName="text-sm text-gray-700 cursor-pointer"
                id="skip-remaining"
              />
              {skipRemainingGuestsError ? (
                <p className="text-sm text-red-600" role="alert">
                  {t("remainingGuestsCheckboxError", {
                    count: remainingGuests,
                  })}
                </p>
              ) : null}
            </div>
          )}

          <div className="border-t" />
          <div className="space-y-3 text-sm">
            <SummaryLineItem
              label={t("subtotal")}
              price={getCurrencyFormat(summarySubTotal)}
            />
            <div className="border-t" />
            <SummaryLineItem
              label={t("totalAmount")}
              price={getCurrencyFormat(summaryTotal)}
              labelClassName="font-semibold text-base"
              priceClassName="font-semibold text-base"
            />
          </div>

          <div className="space-y-5">
            {(showActions || (isMobileView && showMobileProceedButton)) && (
              <div className="flex justify-center mb-5">
                {isMobileView ? (
                  <CTAButtonV2
                    text={
                      isProceeding
                        ? "Processing..."
                        : showActions
                          ? resolvedProceedButtonLabel
                          : mobileProceedButtonLabel
                    }
                    className={cn(
                      "w-9/10",
                      isProceeding
                        ? "opacity-70 cursor-not-allowed"
                        : "opacity-100 cursor-pointer"
                    )}
                    textClassName="text-center text-sm"
                    iconSrc="/icons/arrow_forward.svg"
                    iconClassName="!size-4"
                    disabled={isProceeding || proceedDisabled}
                    showAnimation={true}
                    onClick={() => void onProceedToPayment()}
                  />
                ) : (
                  <CTAButtonV2
                    text={
                      isProceeding
                        ? "Processing..."
                        : showActions
                          ? resolvedProceedButtonLabel
                          : mobileProceedButtonLabel
                    }
                    className={cn(
                      "w-9/10",
                      styles.desktopProceedButton,
                      isProceeding
                        ? "opacity-70 cursor-not-allowed"
                        : "opacity-100 cursor-pointer"
                    )}
                    textClassName="text-center text-sm"
                    iconSrc="/icons/arrow_forward.svg"
                    iconWrapperClassName={styles.desktopProceedIconWrapper}
                    iconClassName="!size-3.5"
                    showAnimation={true}
                    disabled={isProceeding || proceedDisabled}
                    onClick={() => void onProceedToPayment()}
                  />
                )}
              </div>
            )}

            {showActions && (
              <div className={styles.shareCartAction}>
                <span className={styles.shareCartText}>{t("shareCart")}</span>
                <div className={styles.shareIconContainer}>
                  <Image
                    src="/images/svg/share.svg"
                    alt="Share Cart"
                    width={18}
                    height={18}
                    className={styles.shareCartIcon}
                  />
                </div>
              </div>
            )}
          </div>
        </>
      )}
      <ConfirmationModal
        isOpen={Boolean(deleteTarget)}
        onClose={onCloseDeleteModal}
        onConfirm={onConfirmDelete}
        title="Remove Accommodation"
        message={`Are you sure you want to remove ${deleteTarget?.label || ""} from your booking? This action cannot be undone.`}
        confirmLabel="Remove"
        cancelLabel="Cancel"
        icon={<Trash2 size={16} className="text-red-600" />}
      />
      <AddonAddToCartPopup
        open={editingAddonItem != null}
        onOpenChange={onEditingAddonOpenChange}
        addon={editingAddonPopupAddon}
        defaultDate={editingAddonItem?.rateSnapshot?.selectedDate}
        initialQuantity={Number(editingAddonItem?.quantity)}
        isSubmitting={isAddonEditSubmitting}
        onAddToCart={onConfirmEditAddon}
      />
    </>
  );
}
