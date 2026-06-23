"use client";

import { Link } from "@/i18n/navigation";

import styles from "./styles/BookingDetailsView.module.scss";

interface PostBookingSummaryProps {
  onSendUpdateRequest?: () => void;
  onBlockedSendUpdateRequest?: () => void;
  isSendUpdateRequestDisabled?: boolean;
  blockedReasonTitle?: string;
}

export default function PostBookingSummary({
  onSendUpdateRequest,
  onBlockedSendUpdateRequest,
  isSendUpdateRequestDisabled = false,
  blockedReasonTitle = "Send Update Request is only available for active bookings.",
}: PostBookingSummaryProps) {
  return (
    <>
      <div className={styles["post-booking-actions"]}>
        <button
          type="button"
          className={`${styles["post-booking-action"]} ${
            isSendUpdateRequestDisabled
              ? styles["post-booking-action-disabled"]
              : ""
          }`}
          onClick={() => {
            if (isSendUpdateRequestDisabled) {
              onBlockedSendUpdateRequest?.();
              return;
            }
            onSendUpdateRequest?.();
          }}
          aria-disabled={isSendUpdateRequestDisabled}
          title={isSendUpdateRequestDisabled ? blockedReasonTitle : undefined}
          aria-label={
            isSendUpdateRequestDisabled
              ? blockedReasonTitle
              : "Send Update Request"
          }
        >
          <span className={styles["post-booking-action-label"]}>
            Send Update Request
          </span>
          <span className={styles["post-booking-action-icon"] + " text-xl"}>
            ➜
          </span>
        </button>
        <button className={styles["post-booking-action"]}>
          <span className={styles["post-booking-action-label"]}>
            Download Invoice
          </span>
          <span className={styles["post-booking-action-icon"]}>➜</span>
        </button>
        <Link href="/contact-us" className={styles["post-booking-action"]}>
          <span className={styles["post-booking-action-label"]}>
            Need Help?
          </span>
          <span className={styles["post-booking-action-icon"]}>?</span>
        </Link>
      </div>

      {/* <div className={styles["post-booking-summary"]}>
        <div className="flex flex-col gap-2 text-lg md:text-sm">
          <div className="font-bold">Payment Method</div>
          <div className="font-semibold">Stripe</div>
          <div>Credit Card xxxx-xxxx-xxxx-2715</div>
        </div>

        <div className="flex flex-col gap-2 text-lg md:text-sm border-t border-gray-200 pt-3 mt-3 md:border-0 md:pt-0 md:mt-0">
          <div className="font-bold">Your Billing Details</div>
          <div className="font-semibold">Adrian Capling</div>
          <div>
            8700 Brodie Ln #1817
            <br />
            Austin, Texas(TX), 78745, United States
            <br />
            <strong> Mobile: +1 512-670-3358</strong>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-lg md:text-sm border-t border-gray-200 pt-3 mt-3 md:border-0 md:pt-0 md:mt-0">
          <div className="font-bold">10/16 Waivers Signed</div>
          <div>Your Waiver Status</div>
        </div>
      </div> */}
    </>
  );
}
