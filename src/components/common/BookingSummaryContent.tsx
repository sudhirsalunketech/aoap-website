"use client";

import { useTranslations } from "next-intl";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

import AddonAddToCartPopup from "@/components/addons/AddonAddToCartPopup";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import { BookingSummaryGroupedCartItems } from "./BookingSummaryGroupedCartItems";
import LoadingSpinner from "./LoadingSpinner";
import { SummaryLineItem } from "@/components/cart";
import { EditCartItemDialog, ShareCart } from "./cart";
import { Divider } from "./Divider";
import { BookingSummaryTaxTooltip } from "./BookingSummaryTaxTooltip";

import { BookingSummaryContentProps } from "@/types/booking-summary";
import styles from "./styles/BookingSummary.module.scss";
import { cn, getCurrencyFormat } from "@/lib/utils";
import { CartItem } from "@/types/cart";

export function BookingSummaryContent({
  loading,
  cartItems,
  summarySubTotal,
  summaryTax,
  summaryTotal,
  showActions,
  isProceeding,
  proceedDisabled,
  resolvedProceedButtonLabel,
  isProceedHidden = false,
  mobileProceedButtonLabel,
  onProceedToPayment,
  listings,
  onEditAddon,
  onDeleteTarget,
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
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCartItem, setSelectedCartItem] = useState<CartItem | null>(
    null
  );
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
              onRebookProduct={(item) => {
                setSelectedCartItem(item);
                setIsOpen(true);
              }}
            />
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
            <div
              className={cn(
                "lg:flex justify-center xl:mb-5 hidden",
                isProceedHidden && "hidden lg:hidden"
              )}
            >
              <CTAButtonV2
                text={
                  isProceeding || loading
                    ? "Processing..."
                    : showActions
                      ? resolvedProceedButtonLabel
                      : mobileProceedButtonLabel
                }
                className={cn(
                  "w-full",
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
                onClick={() => onProceedToPayment()}
              />
            </div>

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
      <EditCartItemDialog
        setCartItem={setSelectedCartItem}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        cartItem={selectedCartItem}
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
