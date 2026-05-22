import styles from "@/app/[locale]/booking-details/page.module.scss";

type BookingDetailsHeroProps = {
  guestName: string;
  bookingCode: string;
};

export default function BookingDetailsHero({
  guestName,
  bookingCode,
}: BookingDetailsHeroProps) {
  return (
    <div className={styles.bookingHeaderWrapper}>
      <span className={`${styles.headerText} font-bold`}>Booking Details</span>
      <p className={styles.bookingDescription}>
        Thank you
        <span className={`${styles.userDetails} font-bold`}>
          &nbsp;{guestName},
        </span>{" "}
        here is a summary of your booking.
      </p>
      <div className={styles.bookingId}>
        <span className={styles.bookingLabel}>Booking code: </span>
        <span className={`${styles.bookingNo} font-bold`}>
          {bookingCode ? `#${bookingCode}` : "—"}
        </span>
      </div>
    </div>
  );
}
