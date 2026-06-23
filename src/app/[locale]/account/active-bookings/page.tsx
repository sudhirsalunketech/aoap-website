"use client";

import { useState } from "react";

import ActiveBookingsView from "@/components/account/ActiveBookingsView";
import BookingDetailsView from "@/components/account/BookingDetailsView";

export default function ActiveBookingsPage() {
  const [selectedBookingIdentifier, setSelectedBookingIdentifier] = useState<
    string | null
  >(null);

  if (selectedBookingIdentifier) {
    return (
      <BookingDetailsView
        bookingIdentifier={selectedBookingIdentifier}
        type="active"
        onBack={() => setSelectedBookingIdentifier(null)}
      />
    );
  }

  return (
    <ActiveBookingsView
      type="active"
      onViewBookingDetails={(bookingIdentifier) =>
        setSelectedBookingIdentifier(bookingIdentifier)
      }
    />
  );
}
