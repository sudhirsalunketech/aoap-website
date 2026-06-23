"use client";

import { isAxiosError } from "axios";
import { isValid, parseISO } from "date-fns";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { CounterInput } from "@/components/common/CounterInput";
import FormDatePicker from "@/components/common/form-fields/FormDatePicker";
import bookNowStyles from "@/components/common/styles/BookNowPopup.module.scss";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { fetchActivitiesAddonDetails } from "@/lib/api/activitiesAddons";
import {
  formatDobFormValue,
  parseDobFormValue,
} from "@/lib/constants/dobFormat";
import showToast from "@/lib/toast";
import { cn, getCurrencyFormat, getDateFormat } from "@/lib/utils";

import type { AddonAddToCartPopupProps, AddonItem } from "@/types/addon";
import { DateFormat } from "@/types/utils";

import styles from "./styles/AddonAddToCartPopup.module.scss";

function mergeFetchedAddonDetails(
  fetched: AddonItem,
  fallbackAddon: AddonItem
): AddonItem {
  return {
    ...fetched,
    price:
      fetched.price ?? fallbackAddon.price ?? fallbackAddon.minPrice ?? 250,
    pricingUnit:
      fetched.pricingUnit ?? fallbackAddon.pricingUnit ?? "per person",
  };
}

export default function AddonAddToCartPopup({
  open,
  onOpenChange,
  addon,
  defaultDate,
  checkIn,
  checkOut,
  initialQuantity,
  onAddToCart,
  isSubmitting = false,
}: AddonAddToCartPopupProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(1);
  const [details, setDetails] = useState<AddonItem | null>(null);

  const minQuantity = details?.minQuantity ?? 1;

  useEffect(() => {
    if (!open || !addon) return;

    let initialDate: Date | undefined;
    if (defaultDate) {
      const parsed = parseISO(defaultDate);
      if (isValid(parsed)) {
        initialDate = parsed;
      }
    }

    setSelectedDate(initialDate);
    setQuantity(initialQuantity ?? 1);
    setDetails(null);
  }, [open, addon, defaultDate, initialQuantity]);

  useEffect(() => {
    if (!open || !addon || !selectedDate || !isValid(selectedDate)) return;

    const activityDate = getDateFormat(
      selectedDate,
      DateFormat.DATE_IN_YYYY_MM_DD
    );

    if (activityDate === "N/A") return;

    let cancelled = false;

    fetchActivitiesAddonDetails(addon.addonId, { activityDate })
      .then((response) => {
        if (cancelled) return;
        setDetails(mergeFetchedAddonDetails(response.data.data, addon));
      })
      .catch((err) => {
        if (cancelled) return;
        if (isAxiosError(err)) {
          showToast.error(
            "Error",
            err.response?.data?.message || "Failed to load addon pricing."
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [open, addon, selectedDate]);

  const displayPrice = details?.price ?? addon?.price ?? addon?.minPrice ?? 250;
  const displayPricingUnit =
    details?.pricingUnit ?? addon?.pricingUnit ?? "per person";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          styles.popup,
          "flex min-h-0 w-full max-w-lg flex-col gap-0 overflow-hidden rounded-xl bg-white p-0 shadow-lg [&>button]:hidden"
        )}
      >
        <DialogTitle className="sr-only">
          Add {details?.product?.name ?? addon?.product?.name ?? addon?.name} to
          cart
        </DialogTitle>

        <div
          className={cn(
            styles.popupInner,
            "relative flex min-h-0 flex-col overflow-hidden"
          )}
        >
          <button
            type="button"
            onClick={() => onOpenChange(false)}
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
              <div className="mb-2 mt-10 flex w-full min-w-0 max-w-full flex-col items-center text-center sm:mt-0">
                <h2
                  className={cn(
                    bookNowStyles.bookNowTitle,
                    "text-balance break-words !mb-0"
                  )}
                >
                  {details?.product?.name ??
                    addon?.product?.name ??
                    addon?.name}
                </h2>
                {displayPrice != null ? (
                  <p className={styles.priceSubtitle}>
                    From {getCurrencyFormat(displayPrice)}
                    {displayPricingUnit
                      ? ` / ${displayPricingUnit.replace(/_/g, " ")}`
                      : ""}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto border-t border-gray-200 px-6 pb-4 pt-6">
              <div className={styles.detailsFieldsRow}>
                <FormDatePicker
                  value={
                    selectedDate ? formatDobFormValue(selectedDate) : undefined
                  }
                  onChange={(next) => {
                    const parsed = parseDobFormValue(next);
                    if (parsed) setSelectedDate(parsed);
                  }}
                  minDate={checkIn ?? undefined}
                  maxDate={checkOut ?? checkIn ?? undefined}
                  label="Dates"
                  labelClassName={styles.fieldLabel}
                  fieldWrapperClassName={styles.dateField}
                  triggerButtonClassName={styles.dateTrigger}
                  displayTextClassName=""
                  calendarIconClassName={styles.calendarIcon}
                  placeholder="Select date"
                  isFieldRequired
                />

                <div className={styles.quantityField}>
                  <p className={styles.fieldLabel}>
                    Quantity<span className={styles.required}>*</span>
                  </p>
                  <div className={styles.quantityCounter}>
                    <CounterInput
                      minValue={minQuantity}
                      count={quantity}
                      setCount={setQuantity}
                      label=""
                    />
                  </div>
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
                  {details?.taxAmount != null ? (
                    <div className={styles.pricingRow}>
                      <span>Taxes</span>
                      <span>{getCurrencyFormat(details.taxAmount)}</span>
                    </div>
                  ) : null}
                  <div className={styles.pricingDivider} />
                  <div className={styles.pricingRow}>
                    <span className={styles.pricingTotalLabel}>
                      Addon Total
                    </span>
                    <span className={styles.pricingTotalValue}>
                      {getCurrencyFormat(
                        displayPrice * quantity + (details?.taxAmount ?? 0)
                      )}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 justify-between gap-3 border-t px-5 pb-4 pt-4 shadow-md">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="filter-clear-button"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={async () => {
                if (!details || !selectedDate) {
                  showToast.error("Error", "Activity date is required.");
                  return;
                }

                const date = getDateFormat(
                  selectedDate,
                  DateFormat.DATE_IN_YYYY_MM_DD
                );

                await onAddToCart({
                  productId: details.productId,
                  quantity,
                  date,
                });
              }}
              disabled={isSubmitting || !selectedDate || !details}
              className={cn(
                "filter-apply-button",
                (isSubmitting || !selectedDate || !details) &&
                  "cursor-not-allowed opacity-50"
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
