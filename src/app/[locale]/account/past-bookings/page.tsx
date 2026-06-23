"use client";

import { useState } from "react";

import ActiveBookingsView from "@/components/account/ActiveBookingsView";
import BookingDetailsView from "@/components/account/BookingDetailsView";

export default function PastBookingsPage() {
  const [selectedBookingIdentifier, setSelectedBookingIdentifier] = useState<
    string | null
  >(null);

  if (selectedBookingIdentifier) {
    return (
      <BookingDetailsView
        bookingIdentifier={selectedBookingIdentifier}
        type="past"
        onBack={() => setSelectedBookingIdentifier(null)}
      />
    );
  }

  return (
    <ActiveBookingsView
      type="past"
      onViewBookingDetails={(bookingIdentifier) =>
        setSelectedBookingIdentifier(bookingIdentifier)
      }
    />
  );
}
