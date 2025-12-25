import { useState, useEffect } from "react";
import { bookingService, FormattedBooking } from "@/services/bookingService";

export const useActiveBookings = (type: "active" | "past" = "active") => {
  const [bookings, setBookings] = useState<FormattedBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      setError(null);
      try {
        const formattedBookings =
          await bookingService.getFormattedBookings(type);
        setBookings(formattedBookings);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
        setError(err instanceof Error ? err : new Error("Unknown error"));
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [type]);

  return { bookings, loading, error };
};
