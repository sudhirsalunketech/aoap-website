"use client";

import ActiveBookingsView from "@/components/account/ActiveBookingsView";
import { useRouter } from "@/i18n/navigation";

export default function ActiveBookingsPage() {
  const router = useRouter();

  return (
    <ActiveBookingsView
      type="active"
      onViewBookingDetails={(bookingIdentifier) =>
        router.push(`/account/booking-details/${bookingIdentifier}`)
      }
    />
  );
}
