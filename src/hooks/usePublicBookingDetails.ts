"use client";

import { getBookingPublicDetailsById } from "@/lib/api/bookings";
import type { BookingConfirmationDetails } from "@/types/booking-details";
import { useCallback, useEffect, useState } from "react";

export function usePublicBookingDetails(bookingCode: string) {
  const [bookingDetails, setBookingDetails] =
    useState<BookingConfirmationDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBookingDetails = useCallback(async () => {
    if (!bookingCode) {
      setBookingDetails(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      setBookingDetails(await getBookingPublicDetailsById(bookingCode));
    } catch {
      setBookingDetails(null);
    } finally {
      setLoading(false);
    }
  }, [bookingCode]);

  useEffect(() => {
    void fetchBookingDetails();
  }, [fetchBookingDetails]);

  return {
    bookingDetails,
    loading,
    hasBookingData: bookingDetails != null,
  };
}
