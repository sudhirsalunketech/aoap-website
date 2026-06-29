"use client";

import { isAxiosError } from "axios";
import { isValid, parseISO } from "date-fns";
import { useEffect, useState } from "react";

import AddonCarousel from "@/components/addons/AddonCarousel";
import CloseButton from "@/components/common/CloseButton";
import { CounterInput } from "@/components/common/CounterInput";
import FormDatePicker from "@/components/common/form-fields/FormDatePicker";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { fetchActivitiesAddonDetails } from "@/lib/api/activitiesAddons";
import { getAddonKnowMorePath } from "@/lib/utils/addon";
import {
  formatDobFormValue,
  parseDobFormValue,
} from "@/lib/constants/dobFormat";
import showToast from "@/lib/toast";
import { cn, getCurrencyFormat, getDateFormat } from "@/lib/utils";

import { useRouter } from "@/i18n/navigation";

import {
  AddonCarouselVariant,
  type AddonDetailsPopupProps,
  type AddonItem,
} from "@/types/addon";
import { CloseButtonVariant } from "@/types/closeButton";
import { DateFormat } from "@/types/utils";

import styles from "./styles/AddonAddToCartPopup.module.scss";

function getAddonImages(item: AddonItem | null | undefined): string[] {
  if (!item) return [];

  if (item.product?.images && item.product.images.length > 0) {
    return item.product.images;
  }

  if (item.image) {
    return [item.image];
  }

  return [];
}

export default function AddonDetailsPopup({
  open,
  onOpenChange,
  addon,
  defaultDate,
  checkIn,
  checkOut,
  onAddToCart,
  isSubmitting = false,
}: AddonDetailsPopupProps) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(1);
  const [details, setDetails] = useState<AddonItem | null>(null);

  const minQuantity = details?.minQuantity ?? 1;
  const displayPrice = details?.price ?? addon?.price ?? addon?.minPrice;
  const displayPricingUnit = details?.pricingUnit ?? addon?.pricingUnit;
  const displayTax = details?.taxAmount;
  const addonTotal =
    displayPrice != null ? displayPrice * quantity + (displayTax ?? 0) : null;
  const detailsImages = getAddonImages(details);
  const displayImages =
    detailsImages.length > 0 ? detailsImages : getAddonImages(addon);
  const displayName =
    details?.product?.name ?? addon?.product?.name ?? addon?.name ?? "";
  const displayDescription =
    details?.product?.description ??
    addon?.product?.description ??
    addon?.description;
  const knowMorePath = getAddonKnowMorePath(addon);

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
    setQuantity(1);
    setDetails(null);
  }, [open, addon, defaultDate]);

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
        setDetails(response.data);
      })
      .catch((err) => {
        if (cancelled) return;
        if (isAxiosError(err)) {
          showToast.error(
            "Error",
            err.response?.data?.message || "Failed to load addon details."
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [open, addon, selectedDate]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          styles.popup,
          "flex min-h-0 w-full max-w-5xl flex-col gap-0 overflow-hidden rounded-xl bg-white p-0 shadow-lg [&>button]:hidden"
        )}
      >
        <DialogTitle className="sr-only">
          {displayName} addon details
        </DialogTitle>

        <div
          className={cn(
            styles.popupInner,
            "relative flex min-h-0 flex-col overflow-hidden"
          )}
        >
          <CloseButton
            variant={CloseButtonVariant.Filled}
            onClick={() => onOpenChange(false)}
            className="right-4 top-4 z-50"
            iconClassName="h-4 w-4"
          />

          <div
            className={cn(
              styles.detailsLayoutRow,
              "flex min-h-0 flex-1 flex-col lg:flex-row lg:items-stretch"
            )}
          >
            <div
              className={cn(
                "relative flex min-h-0 w-full flex-1 flex-col p-4 pt-12 lg:w-12/25 lg:p-5 lg:pt-5",
                styles.detailsMediaPane
              )}
            >
              {displayImages.length > 0 ? (
                <div className={styles.detailsCarouselWrap}>
                  <AddonCarousel
                    variant={AddonCarouselVariant.Details}
                    images={displayImages}
                    alt={displayName}
                    className={styles.detailsCarousel}
                  />
                </div>
              ) : null}
            </div>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col border-t border-gray-200 lg:border-l lg:border-t-0">
              <div className={cn(styles.detailsContent, "scrollbar-hide")}>
                <div className={styles.detailsHeader}>
                  <h2 className={styles.detailsTitle}>{displayName}</h2>
                  {displayDescription ? (
                    <p className={styles.detailsDescription}>
                      {displayDescription}
                    </p>
                  ) : null}
                </div>

                {displayPrice != null ? (
                  <p className={styles.detailsPriceRow}>
                    <span className={styles.detailsPriceLabel}>Price</span>
                    <span className={styles.detailsPriceValue}>
                      {getCurrencyFormat(displayPrice)}
                    </span>
                    {displayPricingUnit ? (
                      <span className={styles.detailsPriceUnit}>
                        {` / ${displayPricingUnit.replace(/_/g, " ")}`}
                      </span>
                    ) : null}
                  </p>
                ) : null}

                <div className={styles.detailsFieldsRow}>
                  <FormDatePicker
                    value={
                      selectedDate
                        ? formatDobFormValue(selectedDate)
                        : undefined
                    }
                    onChange={(next) => {
                      const parsed = parseDobFormValue(next);
                      if (parsed) setSelectedDate(parsed);
                    }}
                    minDate={checkIn ?? undefined}
                    maxDate={checkOut ?? checkIn ?? undefined}
                    label="Dates"
                    labelClassName={styles.addToCartDateLabel}
                    fieldWrapperClassName={styles.dateField}
                    triggerButtonClassName={styles.addToCartDateTrigger}
                    displayTextClassName={styles.addToCartDateText}
                    calendarIconClassName={styles.addToCartCalendarIcon}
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
                    <div
                      className={cn(styles.pricingRow, styles.pricingRowMuted)}
                    >
                      <span>
                        {getCurrencyFormat(displayPrice)} x {quantity}
                      </span>
                      <span>{getCurrencyFormat(displayPrice * quantity)}</span>
                    </div>
                    {displayTax != null ? (
                      <div
                        className={cn(
                          styles.pricingRow,
                          styles.pricingRowMuted
                        )}
                      >
                        <span>Taxes</span>
                        <span>{getCurrencyFormat(displayTax)}</span>
                      </div>
                    ) : null}
                    <div className={styles.pricingDivider} />
                    <div className={styles.pricingRow}>
                      <span className={styles.pricingTotalLabel}>
                        Addon Total
                      </span>
                      <span className={styles.pricingTotalValue}>
                        {getCurrencyFormat(addonTotal ?? 0)}
                      </span>
                    </div>
                  </div>
                ) : null}

                <div
                  className={cn(
                    styles.detailsActions,
                    !knowMorePath && styles.detailsActionsSingle
                  )}
                >
                  {knowMorePath ? (
                    <CTAButtonV2
                      type="button"
                      text="Know More"
                      variant="white"
                      onClick={() => {
                        onOpenChange(false);
                        router.push(knowMorePath);
                      }}
                      className={styles.detailsClearButton}
                      iconWrapperClassName="!hidden"
                    />
                  ) : null}
                  <CTAButtonV2
                    type="button"
                    text={isSubmitting ? "Adding…" : "Add to Cart"}
                    variant="orange"
                    iconSrc="/icons/orange-circle-arrow.svg"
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
                        addonId: Number(details.addonId),
                        quantity,
                        date,
                        guestsCount: quantity,
                      });
                    }}
                    disabled={isSubmitting || !selectedDate || !details}
                    className={cn(
                      styles.detailsApplyButton,
                      (isSubmitting || !selectedDate || !details) &&
                        "cursor-not-allowed opacity-50"
                    )}
                    aria-busy={isSubmitting}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
