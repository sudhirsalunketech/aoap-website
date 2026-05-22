"use client";

import styles from "@/app/[locale]/booking-details/page.module.scss";
import SignUpPopup from "@/components/common/SignUpPopup";
import { useRouter } from "@/i18n/navigation";
import { getBookingDetailsSummary } from "@/lib/booking-details/getBookingDetailsSummary";
import { parseSpecialRequestsFromBooking } from "@/lib/booking-details/parseSpecialRequests";
import { selectIsAuthed } from "@/store/features/authSlice";
import { useAppSelector } from "@/store/hooks";
import type { BookingConfirmationDetails } from "@/types/booking-details";
import { useEffect, useMemo, useState } from "react";
import BookingDetailsActions from "./BookingDetailsActions";
import BookingDetailsHero from "./BookingDetailsHero";
import BookingDetailsStaySummary from "./BookingDetailsStaySummary";
import ImportantInformation from "./ImportantInformation";
import PricingSummaryCard from "./PricingSummaryCard";
import SpecialRequestsSummary from "./SpecialRequestsSummary";

type BookingDetailsMainProps = {
  booking: BookingConfirmationDetails;
};

function getAccountBookingPath(booking: BookingConfirmationDetails): string {
  const id = booking.bookingId?.trim();
  if (id) return `/account/booking-details/${encodeURIComponent(id)}`;
  const code = booking.bookingCode?.trim();
  if (code) return `/account/booking-details/${encodeURIComponent(code)}`;
  return "/account/active-bookings";
}

export default function BookingDetailsMain({
  booking,
}: BookingDetailsMainProps) {
  const router = useRouter();
  const isAuthed = useAppSelector(selectIsAuthed);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [pendingAccountPath, setPendingAccountPath] = useState<string | null>(
    null
  );
  const summary = getBookingDetailsSummary(booking);

  useEffect(() => {
    if (!isAuthed || !pendingAccountPath) return;
    router.push(pendingAccountPath);
    setPendingAccountPath(null);
    setSignUpOpen(false);
  }, [isAuthed, pendingAccountPath, router]);

  const submittedRequests = useMemo(
    () => parseSpecialRequestsFromBooking(booking.specialRequests),
    [booking.specialRequests]
  );

  const handleUpdateGuestInfo = () => {
    const path = getAccountBookingPath(booking);
    if (isAuthed) {
      router.push(path);
      return;
    }
    setPendingAccountPath(path);
    setSignUpOpen(true);
  };

  const handleSignUpOpenChange = (open: boolean) => {
    setSignUpOpen(open);
    if (!open && !isAuthed) {
      setPendingAccountPath(null);
    }
  };

  return (
    <>
      <BookingDetailsHero
        guestName={summary.guestName}
        bookingCode={summary.bookingCode}
      />
      <div className={styles.bookingMainContent}>
        <div className={styles.bookingDetails}>
          <BookingDetailsStaySummary
            checkInDate={summary.checkInDate}
            checkOutDate={summary.checkOutDate}
            stayNights={summary.stayNights}
            totalGuests={summary.totalGuests}
            units={summary.units}
          />
          <div className="my-4">
            <SpecialRequestsSummary specialRequests={submittedRequests} />{" "}
          </div>
          <PricingSummaryCard booking={booking} />
          <BookingDetailsActions
            bookingId={booking.bookingId ?? ""}
            onUpdateGuestInfo={handleUpdateGuestInfo}
            checkInDate={summary.checkInDate}
            checkOutDate={summary.checkOutDate}
            bookingCode={summary.bookingCode}
          />
          <ImportantInformation />
        </div>
      </div>

      <SignUpPopup
        open={signUpOpen}
        onOpenChange={handleSignUpOpenChange}
        defaultView="login"
      >
        <button type="button" className="sr-only" aria-hidden tabIndex={-1}>
          Sign in
        </button>
      </SignUpPopup>
    </>
  );
}
