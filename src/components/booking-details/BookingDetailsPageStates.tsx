import LoadingSpinner from "@/components/common/LoadingSpinner";
import NoRecordsFound from "@/components/common/NoRecordsFound";
import type { BookingConfirmationDetails } from "@/types/booking-details";
import BookingDetailsMain from "./BookingDetailsMain";

type BookingDetailsPageStatesProps = {
  loading: boolean;
  hasBookingData: boolean;
  booking: BookingConfirmationDetails | null;
};

export default function BookingDetailsPageStates({
  loading,
  hasBookingData,
  booking,
}: BookingDetailsPageStatesProps) {
  if (loading) {
    return (
      <div className="flex min-h-1/10 w-full flex-col items-center justify-center">
        <LoadingSpinner
          message="Loading booking details..."
          className="w-full !py-0"
        />
      </div>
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

  return <BookingDetailsMain booking={booking} />;
}
