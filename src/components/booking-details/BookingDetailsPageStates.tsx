// Components
import NoRecordsFound from "@/components/common/NoRecordsFound";
import BookingDetailsMain from "./BookingDetailsMain";
import BookingDetailsPageSkeleton from "./BookingDetailsPageSkeleton";

// Types
import type { BookingConfirmationDetails } from "@/types/booking-details";
import { BookingDetailsPageVariant } from "@/types/bookingDetailsPage";

type BookingDetailsPageStatesProps = {
  loading: boolean;
  hasBookingData: boolean;
  booking: BookingConfirmationDetails | null;
  paymentUrl?: string;
  paymentMessage?: string;
  paymentType?: string;
};

export default function BookingDetailsPageStates({
  loading,
  hasBookingData,
  booking,
  paymentUrl,
  paymentMessage,
  paymentType,
}: BookingDetailsPageStatesProps) {
  if (loading) {
    return (
      <BookingDetailsPageSkeleton
        variant={BookingDetailsPageVariant.Details}
        withWrapper={false}
      />
    );
  }

  if (!hasBookingData || !booking) {
    return (
      <div className="flex min-h-1/10 w-full flex-col items-center justify-center">
        <NoRecordsFound
          message="No booking details found"
          className="w-full !py-0"
        />
      </div>
    );
  }

  return (
    <BookingDetailsMain
      booking={booking}
      paymentUrl={paymentUrl}
      paymentMessage={paymentMessage}
      paymentType={paymentType}
    />
  );
}
