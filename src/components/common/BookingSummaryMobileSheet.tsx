import { useTranslations } from "next-intl";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleChevronUp, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import CTAButtonV2 from "./CTAButtonV2";

import styles from "./styles/BookingSummary.module.scss";
import { Link } from "@/i18n/navigation";
import { cn, getCurrencyFormat } from "@/lib/utils";

type BookingSummaryMobileSheetProps = {
  showActions: boolean;
  summaryTotal: number;
  showMobileProceedButton: boolean;
  heading: React.ReactNode;
  isProceeding: boolean;
  proceedDisabled: boolean;
  proceedHrefProp: string;
  mobileProceedButtonLabel: string;
  onProceedToPayment: () => void | Promise<void>;
  children: React.ReactNode;
};

export function BookingSummaryMobileSheet({
  showActions,
  summaryTotal,
  showMobileProceedButton,
  isProceeding,
  heading,
  proceedDisabled,
  mobileProceedButtonLabel,
  proceedHrefProp,
  onProceedToPayment,
  children,
}: BookingSummaryMobileSheetProps) {
  const t = useTranslations("Listings");
  const [isMobileExpanded, setIsMobileExpanded] = useState<boolean>(false);
  const searchParams = useSearchParams();

  const currentQueryString = searchParams.toString();
  const proceedHref =
    proceedHrefProp ??
    (currentQueryString ? `/addons?${currentQueryString}` : "/addons");
  const resolvedProceedButtonLabel = "Proceed to Payment";
  const listingsHref = currentQueryString
    ? `/listings?${currentQueryString}`
    : "/listings";

  return (
    <div className={`${styles.mobileWrapper} lg:!hidden`}>
      {isMobileExpanded && (
        <div
          className={styles.mobileBackdrop}
          onClick={() => setIsMobileExpanded(false)}
        />
      )}

      {isMobileExpanded ? (
        <div className={`${styles.mobileDrawer} booking-summary-card`}>
          <div className={styles.mobileDrawerHeader}>
            <div className={styles.mobileDrawerHeaderSpacer} aria-hidden />

            {heading}

            <div className={styles.mobileDrawerHeaderRight}>
              {!showActions && (
                <Link
                  href={listingsHref}
                  className={styles.mobileDrawerEditLink}
                >
                  <span
                    className={cn(
                      "material-symbols-outlined",
                      styles.mobileDrawerEditLinkIcon
                    )}
                  >
                    edit
                  </span>
                  Edit
                </Link>
              )}
              <Button
                className={styles.mobileDrawerClose}
                onClick={() => setIsMobileExpanded(false)}
                aria-label="Close"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-gray-100 text-(--brand-black)">
                  <X className="size-5" strokeWidth={1.2} aria-hidden />
                </span>
              </Button>
            </div>
          </div>

          {children}
        </div>
      ) : (
        <>
          <div
            className={styles.mobileBottomBarHeader}
            role="button"
            onClick={() => setIsMobileExpanded(true)}
          >
            <span className={styles.mobileBottomBarTitle}>
              {t("bookingSummary")}
            </span>
            <CircleChevronUp size={20} className="text-(--brand-black)" />
          </div>

          <div className={styles.mobileBottomBarActions}>
            <div className={styles.mobileBottomBarTotal}>
              <span className={styles.mobileBottomBarTotalLabel}>
                {t("totalAmount")}
              </span>
              <span className={styles.mobileBottomBarTotalPrice}>
                {getCurrencyFormat(summaryTotal)}
              </span>
            </div>

            {showMobileProceedButton && (
              <CTAButtonV2
                text={
                  isProceeding
                    ? "Processing..."
                    : showActions
                      ? resolvedProceedButtonLabel
                      : mobileProceedButtonLabel
                }
                className={cn(
                  "w-full",
                  isProceeding && "opacity-70 cursor-not-allowed"
                )}
                textClassName="text-center text-sm"
                iconSrc="/icons/arrow_forward.svg"
                iconClassName="!size-4"
                disabled={isProceeding || proceedDisabled}
                showAnimation={true}
                onClick={() => void onProceedToPayment()}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
