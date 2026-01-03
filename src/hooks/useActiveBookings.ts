import { useState, useEffect, useCallback } from "react";
import { bookingService, FormattedBooking } from "@/services/bookingService";

export const useActiveBookings = (type: "active" | "past" = "active") => {
  const [bookings, setBookings] = useState<FormattedBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const formattedBookings = await bookingService.getFormattedBookings(type);
      setBookings(formattedBookings);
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

  return { bookings, loading, error };
};
