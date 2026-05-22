import styles from "@/app/[locale]/booking-details/page.module.scss";
import { downloadInvoice, previewInvoice } from "@/lib/api/bookings";
import { WAIVER_URL } from "@/lib/constants/common";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { openGoogleCalendarEvent } from "@/lib/utils/googleCalendar";
import { CalendarPlus, FileText, FileUser } from "lucide-react";
import Link from "next/link";

type bookingDetailsProp = {
  bookingId: string;
  onUpdateGuestInfo?: () => void;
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
          "flex flex-wrap gap-y-6 justify-between"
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
          className={styles.actionButton}
          role="button"
          tabIndex={0}
          onClick={onUpdateGuestInfo}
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
