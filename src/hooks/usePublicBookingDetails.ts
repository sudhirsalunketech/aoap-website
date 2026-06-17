"use client";

// Built-in / External / Framework
import { useCallback, useEffect, useState } from "react";

// Utils / API
import { getBookingPublicDetailsById } from "@/lib/api/bookings";

// Types
import type { BookingConfirmationDetails } from "@/types/booking-details";

export function usePublicBookingDetails(bookingCode: string) {
  const [bookingDetails, setBookingDetails] =
    useState<BookingConfirmationDetails | null>(null);
  const [paymentUrl, setPaymentUrl] = useState<string | undefined>();
  const [paymentMessage, setPaymentMessage] = useState<string | undefined>();
  const [paymentType, setPaymentType] = useState<string | undefined>();
  const [loading, setLoading] = useState<boolean>(true);

  const fetchBookingDetails = useCallback(async () => {
    if (!bookingCode) {
      setBookingDetails(null);
      setPaymentUrl(undefined);
      setPaymentMessage(undefined);
      setPaymentType(undefined);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const result = await getBookingPublicDetailsById(bookingCode);
      setBookingDetails(result.booking);
      setPaymentUrl(result.paymentUrl);
      setPaymentMessage(result.paymentMessage);
      setPaymentType(result.paymentType);
    } catch {
      setBookingDetails(null);
      setPaymentUrl(undefined);
      setPaymentMessage(undefined);
      setPaymentType(undefined);
    } finally {
      setLoading(false);
    }
  }, [bookingCode]);

  useEffect(() => {
    void fetchBookingDetails();
  }, [fetchBookingDetails]);

  return {
    bookingDetails,
    paymentUrl,
    paymentMessage,
    paymentType,
    loading,
    hasBookingData: bookingDetails != null,
  };
}
