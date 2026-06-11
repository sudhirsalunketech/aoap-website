"use client";

import { isAxiosError } from "axios";
import { isValid, parseISO, startOfToday } from "date-fns";
import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import FormDatePicker from "@/components/common/form-fields/FormDatePicker";
import bookNowStyles from "@/components/common/styles/BookNowPopup.module.scss";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import styles from "./styles/AddonAddToCartPopup.module.scss";

import { fetchActivitiesAddonDetails } from "@/lib/api/activitiesAddons";
import {
  formatDobFormValue,
  parseDobFormValue,
} from "@/lib/constants/dobFormat";
import showToast from "@/lib/toast";
import { cn, getCurrencyFormat, getDateFormat } from "@/lib/utils";

import type { AddonAddToCartPopupProps } from "@/types/addon";
import { DateFormat } from "@/types/utils";

export default function AddonAddToCartPopup({
  open,
  onOpenChange,
  addon,
  defaultDate,
  initialQuantity,
  onAddToCart,
  isSubmitting = false,
}: AddonAddToCartPopupProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(1);
  const [unitPrice, setUnitPrice] = useState<number | null>(null);

  const minQuantity = addon?.minQuantity ?? 1;
  const maxQuantity = addon?.maxQuantity ?? undefined;

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleQuantityDecrement = () => {
    if (quantity <= minQuantity) return;
    setQuantity((prev) => prev - 1);
  };

  const handleQuantityIncrement = () => {
    if (maxQuantity != null && quantity >= maxQuantity) return;
    setQuantity((prev) => prev + 1);
  };

  const handleSubmit = async () => {
    if (!addon || !selectedDate) {
      showToast.error("Error", "Activity date is required.");
      return;
    }

    const date = getDateFormat(selectedDate, DateFormat.DATE_IN_YYYY_MM_DD);

    await onAddToCart({
      productId: addon.productId,
      quantity,
      date,
    });
  };

  const initializePopupState = () => {
    if (!open || !addon) return;

    let initialDate = startOfToday();
    if (defaultDate) {
      const parsed = parseISO(defaultDate);
      if (isValid(parsed)) {
        initialDate = parsed;
      }
    }

    setSelectedDate(initialDate);
    setQuantity(initialQuantity ?? minQuantity);
    setUnitPrice(addon.price ?? addon.minPrice ?? null);
  };

  const loadDetails = async (
    addonId: string,
    activityDate: string,
    isCancelled: () => boolean
  ) => {
    try {
      const response = await fetchActivitiesAddonDetails(addonId, {
        activityDate,
      });
      if (isCancelled()) return;
      if (response.data.price != null) {
        setUnitPrice(response.data.price);
      }
    } catch (err) {
      if (isCancelled()) return;
      if (isAxiosError(err)) {
        showToast.error(
          "Error",
          err.response?.data?.message || "Failed to load addon pricing."
        );
      }
    }
  };

  const handleDateFormChange = (next: string) => {
    const parsed = parseDobFormValue(next);
    if (parsed) setSelectedDate(parsed);
  };

  const syncAddonDetails = () => {
    if (!open || !addon || !selectedDate || !isValid(selectedDate)) return;

    const activityDate = getDateFormat(
      selectedDate,
      DateFormat.DATE_IN_YYYY_MM_DD
    );

    if (activityDate === "N/A") return;

    let cancelled = false;

    void loadDetails(addon.addonId, activityDate, () => cancelled);

    return () => {
      cancelled = true;
    };
  };

  useEffect(() => {
    initializePopupState();
  }, [open, addon, defaultDate, minQuantity, initialQuantity]);

  useEffect(() => {
    return syncAddonDetails();
  }, [open, addon, selectedDate]);

  const displayPrice = unitPrice ?? addon?.price ?? addon?.minPrice;
  const pricingUnitLabel = addon?.pricingUnit
    ? ` / ${addon.pricingUnit.replace(/_/g, " ")}`
    : "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          styles.popup,
          "flex min-h-0 w-full max-w-lg flex-col gap-0 overflow-hidden bg-white p-0 shadow-lg rounded-xl [&>button]:hidden"
        )}
      >
        <DialogTitle className="sr-only">Add {addon?.name} to cart</DialogTitle>

        <div
          className={cn(
            styles.popupInner,
            "relative flex min-h-0 flex-col overflow-hidden"
          )}
        >
          <button
            type="button"
            onClick={handleClose}
            className="absolute right-4 top-4 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-transparent p-0 transition-colors hover:bg-off-white"
            aria-label="Close"
          >
            <X
              className="h-4 w-4 text-brand-black"
              strokeWidth={1.5}
              aria-hidden
            />
          </button>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <div className="flex shrink-0 items-center justify-center px-12 pb-0 pt-6 sm:px-14">
              <div className="flex w-full min-w-0 max-w-full flex-col items-center text-center mt-10 mb-2 sm:mt-0">
                <h2
                  className={cn(
                    bookNowStyles.bookNowTitle,
                    "text-balance break-words !mb-0"
                  )}
                >
                  {addon?.name}
                </h2>
                {displayPrice != null ? (
                  <p className={styles.priceSubtitle}>
                    From {getCurrencyFormat(displayPrice)}
                    {pricingUnitLabel}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto border-t border-gray-200 px-6 pb-4 pt-6">
              <FormDatePicker
                value={
                  selectedDate ? formatDobFormValue(selectedDate) : undefined
                }
                onChange={handleDateFormChange}
                label="Dates"
                labelClassName={styles.fieldLabel}
                fieldWrapperClassName={styles.dateField}
                triggerButtonClassName={styles.dateTrigger}
                displayTextClassName=""
                calendarIconClassName={styles.calendarIcon}
                placeholder="Select date"
                isFieldRequired
              />

              <div>
                <p className={styles.fieldLabel}>
                  Quantity<span className={styles.required}>*</span>
                </p>
                <div className="flex max-w-50 items-center justify-between rounded-lg border border-gray-200 px-4 py-3">
                  <button
                    type="button"
                    onClick={handleQuantityDecrement}
                    disabled={quantity <= minQuantity}
                    className={bookNowStyles.counterButton}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" strokeWidth={2} aria-hidden />
                  </button>
                  <span className={bookNowStyles.guestValue}>{quantity}</span>
                  <button
                    type="button"
                    onClick={handleQuantityIncrement}
                    disabled={maxQuantity != null && quantity >= maxQuantity}
                    className={bookNowStyles.counterButton}
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} aria-hidden />
                  </button>
                </div>
              </div>

              {displayPrice != null ? (
                <div className={styles.pricingSummary}>
                  <h3 className={styles.pricingTitle}>Pricing Summary</h3>
                  <div className={styles.pricingRow}>
                    <span>
                      {getCurrencyFormat(displayPrice)} x {quantity}
                    </span>
                    <span>{getCurrencyFormat(displayPrice * quantity)}</span>
                  </div>
                  <div className={styles.pricingDivider} />
                  <div className={styles.pricingRow}>
                    <span className={styles.pricingTotalLabel}>
                      Addon Total
                    </span>
                    <span className={styles.pricingTotalValue}>
                      {getCurrencyFormat(displayPrice * quantity)}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 justify-between gap-3 border-t px-5 pb-4 pt-4 shadow-md">
            <button
              type="button"
              onClick={handleClose}
              className="filter-clear-button"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void handleSubmit()}
              disabled={isSubmitting || !selectedDate}
              className={cn(
                "filter-apply-button",
                (isSubmitting || !selectedDate) &&
                  "opacity-50 cursor-not-allowed"
              )}
            >
              <span>{isSubmitting ? "Adding…" : "Add to Cart"}</span>
              <div className="filter-apply-button-icon">
                <Image
                  src="/icons/orange-circle-arrow.svg"
                  alt="Arrow in circle"
                  width={28}
                  height={28}
                  className="size-7"
                  unoptimized
                />
              </div>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
