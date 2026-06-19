// Built-in / External / Framework
import { CalendarPlus, FileText, FileUser } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Components
import styles from "@/app/[locale]/booking-details/page.module.scss";

// Utils / Constants / API
import { downloadInvoice, previewInvoice } from "@/lib/api/bookings";
import { WAIVER_URL } from "@/lib/constants/common";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { openGoogleCalendarEvent } from "@/lib/utils/googleCalendar";

type bookingDetailsProp = {
  bookingId: string;
  /** Return false to skip the opening state (e.g. when opening a modal instead). */
  onUpdateGuestInfo?: () => boolean | void;
  checkInDate?: string;
  checkOutDate?: string;
  bookingCode?: string;
};

export default function BookingDetailsActions({
  bookingId,
  onUpdateGuestInfo,
  checkInDate,
  checkOutDate,
  bookingCode,
}: bookingDetailsProp) {
  const [isOpeningGuestInfo, setIsOpeningGuestInfo] = useState<boolean>(false);

  const handleUpdateGuestInfo = () => {
    if (!onUpdateGuestInfo || isOpeningGuestInfo) return;
    const shouldShowOpening = onUpdateGuestInfo();
    if (shouldShowOpening !== false) setIsOpeningGuestInfo(true);
  };

  const handleAddToCalendar = () => {
    if (!checkInDate?.trim() || !checkOutDate?.trim()) {
      showToast.error(
        "Dates unavailable",
        "Check-in and check-out dates are required to add this stay to your calendar."
      );
      return;
    }

    const title = bookingCode ? `AOAP Stay — ${bookingCode}` : "AOAP Stay";

    const details = [
      bookingCode ? `Booking code: ${bookingCode}` : null,
      bookingId ? `Booking ID: ${bookingId}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    openGoogleCalendarEvent({
      title,
      startDate: checkInDate,
      endDate: checkOutDate,
      description: details || undefined,
    });
  };

  return (
    <div className={styles.deafultCard}>
      <h3 className={styles.cardHeader}>Take Actions</h3>

      <div
        className={cn(
          styles.actionWrapper,
          "flex flex-wrap gap-y-6 justify-between 2xl:justify-around"
        )}
      >
        <Link
          href={WAIVER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="your-button-styles"
        >
          <div className={styles.actionButton} role="button" tabIndex={0}>
            <span
              className={`${styles.actionBtnIcon} material-symbols-outlined`}
            >
              receipt_long
            </span>
            <span className={styles.actionButtonLabel}>Sign WAIVER</span>
          </div>
        </Link>
        <div
          className={cn(
            styles.actionButton,
            isOpeningGuestInfo && "pointer-events-none opacity-50"
          )}
          role="button"
          tabIndex={0}
          onClick={handleUpdateGuestInfo}
        >
          <span className={`${styles.actionBtnIcon} material-symbols-outlined`}>
            <FileUser className="size-5" />
          </span>
          <span className={styles.actionButtonLabel}>Update Guest Info</span>
        </div>
        {/* <div className={styles.actionButton}>
          <span className={`${styles.actionBtnIcon} material-symbols-outlined`}>
            <Upload className="size-4" />
          </span>
          <span className={styles.actionButtonLabel}>Upload documents</span>
        </div> */}
        <div
          className={styles.actionButton}
          onClick={() => {
            previewInvoice(bookingId);
          }}
        >
          <span className={`${styles.actionBtnIcon} material-symbols-outlined`}>
            receipt_long
          </span>
          <span className={styles.actionButtonLabel}>print receipt</span>
        </div>
        <div
          className={styles.actionButton}
          onClick={() => {
            downloadInvoice(bookingId);
          }}
        >
          <span className={`${styles.actionBtnIcon} material-symbols-outlined`}>
            <FileText className="size-5" />
          </span>
          <span className={styles.actionButtonLabel}>download pdf</span>
        </div>
        <div
          className={styles.actionButton}
          role="button"
          tabIndex={0}
          onClick={handleAddToCalendar}
        >
          <span className={`${styles.actionBtnIcon} material-symbols-outlined`}>
            <CalendarPlus className="size-5" />
          </span>
          <span className={styles.actionButtonLabel}>Add to calendar</span>
        </div>
      </div>
    </div>
  );
}
