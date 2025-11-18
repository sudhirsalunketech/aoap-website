"use client";

import CalendarIcon from "@/components/icons/CalendarIcon";
import { addDays, format, startOfToday } from "date-fns";
import React, { useState } from "react";
import { DateRange } from "./BookingCalendar";

interface MobileBookingWidgetProps {
  onDateRangeChange?: (dateRange: DateRange | undefined) => void;
  onGuestsChange?: (guests: number) => void;
}

export default function MobileBookingWidget({
  onDateRangeChange,
  onGuestsChange,
}: MobileBookingWidgetProps) {
  const today = startOfToday();
  const tomorrow = addDays(today, 1);

  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: today,
    to: tomorrow,
  });
  const [guests, setGuests] = useState<number>(0);

  const formatDateRange = () => {
    if (dateRange?.from && dateRange?.to) {
      const fromFormatted = format(dateRange.from, "EEE, MMM d");
      const toFormatted = format(dateRange.to, "EEE, MMM d");
      return `${fromFormatted} - ${toFormatted}`;
    }
    if (dateRange?.from) {
      return format(dateRange.from, "EEE, MMM d");
    }
    const fromFormatted = format(today, "EEE, MMM d");
    const toFormatted = format(tomorrow, "EEE, MMM d");
    return `${fromFormatted} - ${toFormatted}`;
  };

  const calculateNights = () => {
    if (dateRange?.from && dateRange?.to) {
      const diffTime = Math.abs(
        dateRange.to.getTime() - dateRange.from.getTime()
      );
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return 1;
  };

  const nights = calculateNights();

  return (
    <div className="flex items-center justify-between rounded-[40px] border border-gray-300 bg-white p-2">
      {/* Date Section */}
      <div className="flex items-center gap-1.5 px-1 shrink-0">
        <div
          className="shrink-0"
          style={{
            filter: "brightness(0) saturate(100%) invert(35%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(95%) contrast(90%)",
          }}
        >
          <CalendarIcon width={20} height={20} />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="booking-widget-label">
            {nights} {nights === 1 ? "NIGHT" : "NIGHTS"}
          </span>
          <span className="booking-widget-date">{formatDateRange()}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-10 w-px bg-gray-300 mx-1" />

      {/* Guests Section */}
      <div className="flex items-center gap-1.5 px-1 shrink-0">
        <svg
          className="w-5 h-5 shrink-0"
          fill="none"
          stroke="#5D5D5D"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-4 7c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4Z"
          />
        </svg>
        <div className="flex flex-col min-w-0">
          <span className="booking-widget-label">NO. OF GUESTS</span>
          <span className="booking-widget-guests">Add Guests</span>
        </div>
      </div>
    </div>
  );
}

