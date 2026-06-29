"use client";

import { useTranslations } from "next-intl";
import { AlertCircle, Trash2 } from "lucide-react";
import Image from "next/image";

import AddonAddToCartPopup from "@/components/addons/AddonAddToCartPopup";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import Checkbox from "@/components/common/form-fields/Checkbox";
import { BookingSummaryGroupedCartItems } from "./BookingSummaryGroupedCartItems";
import LoadingSpinner from "./LoadingSpinner";
import { SummaryLineItem } from "@/components/cart";
import { ShareCart } from "./cart";
import { Divider } from "./Divider";
import { BookingSummaryTaxTooltip } from "./BookingSummaryTaxTooltip";

import { BookingSummaryContentProps } from "@/types/booking-summary";
import styles from "./styles/BookingSummary.module.scss";
import { cn, getCurrencyFormat } from "@/lib/utils";

export function BookingSummaryContent({
  loading,
  cartItems,
  remainingGuests,
  skipRemainingGuests,
  onSkipRemainingGuestsChange,
  skipRemainingGuestsError,
  summarySubTotal,
  summaryTax,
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
  checkIn,
  checkOut,
  editingAddonItem,
  onEditingAddonOpenChange,
  editingAddonPopupAddon,
  isAddonEditSubmitting,
  onConfirmEditAddon,
}: BookingSummaryContentProps) {
  const t = useTranslations("Listings");
  return (
    <>
      {cartItems.length === 0 && !loading ? (
        <div className="flex flex-col items-center justify-center">
          <Image
            src="/images/svg/empty-cart.svg"
            alt="No Content"
            width={70}
            height={70}
          />
          <p className="booking-summary-card__no-content-text">
            {t("noAccommodationsAdded")}
          </p>
        </div>
      ) : (
        <>
          {loading ? (
            <LoadingSpinner message="Loading Cart Items..." />
          ) : (
            <BookingSummaryGroupedCartItems
              cartItems={cartItems}
              showActions={showActions}
              listings={listings}
              onEditAddon={onEditAddon}
              onDeleteTarget={onDeleteTarget}
              onRebookProduct={onRebookProduct}
            />
          )}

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
                disabled={loading}
                labelClassName="text-sm text-gray-700 cursor-pointer"
                id="skip-remaining"
              />
              {skipRemainingGuestsError && (
                <p className="text-sm text-red-600" role="alert">
                  {t("remainingGuestsCheckboxError", {
                    count: remainingGuests,
                  })}
                </p>
              )}
            </div>
          )}

          <Divider />
          <div className="space-y-3 text-sm">
            <SummaryLineItem
              label={t("subtotal")}
              price={getCurrencyFormat(summarySubTotal)}
            />

            <SummaryLineItem
              label={<BookingSummaryTaxTooltip />}
              price={getCurrencyFormat(summaryTax)}
            />

            <Divider />

            <SummaryLineItem
              label={t("totalAmount")}
              price={getCurrencyFormat(summaryTotal)}
              labelClassName="font-semibold text-base"
              priceClassName="font-semibold text-base"
            />
          </div>

          <div className="space-y-5">
            {(showActions || showMobileProceedButton) && (
              <div className="flex justify-center xl:mb-5">
                <CTAButtonV2
                  text={
                    isProceeding || loading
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
                  disabled={isProceeding || proceedDisabled || loading}
                  onClick={() => void onProceedToPayment()}
                />
              </div>
            )}

            {showActions && (
              <div className="flex justify-center">
                <ShareCart />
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
        defaultDate={
          editingAddonItem?.selectedDate ??
          editingAddonItem?.rateSnapshot?.selectedDate
        }
        checkIn={checkIn}
        checkOut={checkOut}
        initialQuantity={Number(editingAddonItem?.quantity)}
        isSubmitting={isAddonEditSubmitting}
        onAddToCart={onConfirmEditAddon}
      />
    </>
  );
}
