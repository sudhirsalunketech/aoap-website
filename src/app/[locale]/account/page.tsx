"use client";

import OverviewView from "@/components/account/OverviewView";
import { useRouter } from "@/i18n/navigation";

export default function AccountOverviewPage() {
  const router = useRouter();

  return (
    <OverviewView
      onViewBookingDetails={(bookingIdentifier) =>
        router.push(`/account/booking-details/${bookingIdentifier}`)
      }
    />
  );
}
