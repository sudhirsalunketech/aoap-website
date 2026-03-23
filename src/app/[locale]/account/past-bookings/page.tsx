"use client";

import ActiveBookingsView from "@/components/account/ActiveBookingsView";
import { useRouter } from "@/i18n/navigation";

export default function PastBookingsPage() {
  const router = useRouter();

  return (
    <ActiveBookingsView
      type="past"
      onViewBookingDetails={(bookingIdentifier) =>
        router.push(`/account/booking-details/${bookingIdentifier}`)
      }
    />
  );
}
