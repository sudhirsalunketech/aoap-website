import { useCallback, useEffect, useState } from "react";

import { bookingService, mapBookingToUI } from "@/services/bookingService";

import type { FormattedBooking } from "@/services/bookingService";

export const useActiveBookings = (type: "active" | "past" = "active") => {
  const [bookings, setBookings] = useState<FormattedBooking[]>([]);
  const [upcomingBookings, setUpcomingBookings] = useState<FormattedBooking[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (type === "active") {
        const data = await bookingService.fetchUserBookings();
        setBookings((data.active ?? []).map(mapBookingToUI));
        setUpcomingBookings((data.upcoming ?? []).map(mapBookingToUI));
      } else {
        const formattedBookings =
          await bookingService.getFormattedBookings(type);
        setBookings(formattedBookings);
        setUpcomingBookings([]);
      }
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
      setError(err instanceof Error ? err : new Error("Unknown error"));
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  return { bookings, upcomingBookings, loading, error };
};
