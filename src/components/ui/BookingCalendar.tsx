"use client";

import { addDays, format, startOfToday } from "date-fns";
import React, { useEffect, useRef, useState } from "react";
import { DateRange, DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import styles from "./styles/BookingCalendar.module.scss";

export type { DateRange };

interface BookingCalendarProps {
  isMobile?: boolean;
  onDateRangeChange?: (dateRange: DateRange | undefined) => void;
}

export default function BookingCalendar({
  isMobile = false,
  onDateRangeChange,
}: BookingCalendarProps) {
  const today = startOfToday();
  const tomorrow = addDays(today, 1);

  const [isOpen, setIsOpen] = useState(false);
  // Final committed date range (what's displayed)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: today,
    to: tomorrow,
  });
  // Temporary editing range (used only in calendar)
  const [editingRange, setEditingRange] = useState<DateRange | undefined>(
    undefined
  );
  const calendarRef = useRef<HTMLDivElement>(null);

  // Close calendar when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        // Reset editing range when closing without selection
        setEditingRange(undefined);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleDateSelect = (range: DateRange | undefined) => {
    // Update the editing range
    setEditingRange(range);

    // Only commit and close calendar when both dates are selected AND they are different
    // This ensures proper range selection: first click sets 'from', second click sets 'to'
    if (
      range?.from &&
      range?.to &&
      range.from.getTime() !== range.to.getTime()
    ) {
      // Commit the range to the final state
      setDateRange(range);
      onDateRangeChange?.(range);
      setTimeout(() => {
        setIsOpen(false);
        setEditingRange(undefined);
      }, 300);
    }
  };

  // Notify parent of initial date range
  useEffect(() => {
    if (dateRange && onDateRangeChange) {
      onDateRangeChange(dateRange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only on mount

  // Reset editing range when calendar opens to allow fresh selection
  const handleCalendarOpen = () => {
    setIsOpen(true);
    // Reset editing range so user can start fresh
    setEditingRange(undefined);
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

  const formatDateRange = () => {
    if (dateRange?.from && dateRange?.to) {
      const fromFormatted = format(dateRange.from, "EEE, MMM d");
      const toFormatted = format(dateRange.to, "EEE, MMM d");
      return `${fromFormatted} – ${toFormatted}`;
    }
    if (dateRange?.from) {
      return format(dateRange.from, "EEE, MMM d");
    }
    // Fallback to today and tomorrow
    const fromFormatted = format(today, "EEE, MMM d");
    const toFormatted = format(tomorrow, "EEE, MMM d");
    return `${fromFormatted} – ${toFormatted}`;
  };

  const nights = calculateNights();

  return (
    <div className={styles.container} ref={calendarRef}>
      {/* Compact Date Display - Clickable */}
      <div
        onClick={() => (isOpen ? setIsOpen(false) : handleCalendarOpen())}
        className={`${styles.dateDisplay} ${isMobile ? styles.mobile : ""}`}
      >
        <svg
          className={`${styles.calendarIcon} ${isMobile ? styles.mobile : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 7V3m8 4V3M4 11h16M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"
          />
        </svg>
        <div className={styles.dateInfo}>
          <span
            className={`${styles.nightsLabel} ${isMobile ? styles.mobile : ""}`}
          >
            {nights} {nights === 1 ? "Night" : "Nights"}
          </span>
          <span
            className={`${styles.dateRange} ${isMobile ? styles.mobile : ""}`}
          >
            {formatDateRange()}
          </span>
        </div>
      </div>

      {/* Expanded Calendar Popup */}
      {isOpen && (
        <div
          className={`${styles.calendarPopup} ${isMobile ? styles.mobile : ""}`}
        >
          <div className={styles.calendarContent}>
            <DayPicker
              mode="range"
              selected={editingRange}
              onSelect={handleDateSelect}
              numberOfMonths={isMobile ? 1 : 2}
              disabled={{ before: today }}
              defaultMonth={editingRange?.from || dateRange?.from || today}
              className="rounded-md"
              navLayout="around"
              classNames={{
                months:
                  "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                month: "space-y-4",
                caption: "flex justify-center pt-1 relative items-center",
                caption_label: "text-sm font-medium text-gray-900 font-syne",
                nav: "space-x-1 flex items-center",
                nav_button:
                  "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 cursor-pointer",
                nav_button_previous: "absolute left-1",
                nav_button_next: "absolute right-1",
                table: "w-full border-collapse space-y-1",
                head_row: "flex",
                head_cell:
                  "text-gray-500 rounded-md w-9 font-normal text-[0.8rem] uppercase font-syne",
                row: "flex w-full mt-2",
                cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-[#FFF5EA] first:[&:has([aria-selected])]:rounded-l-[38.027px] last:[&:has([aria-selected])]:rounded-r-[38.027px] focus-within:relative focus-within:z-20",
                day: "h-9 w-9 p-0 font-normal font-syne rounded-md",
                day_range_start:
                  "day-range-start bg-[#FFE1BD] text-gray-900 rounded-l-[38.027px]",
                day_range_end:
                  "day-range-end bg-[#FFE1BD] text-gray-900 rounded-r-[38.027px]",
                day_selected: "bg-[#FFE1BD] text-gray-900",
                day_today: "bg-gray-100 text-gray-900 font-semibold",
                day_outside:
                  "day-outside text-gray-400 opacity-50 aria-selected:bg-[#FFF5EA] aria-selected:text-gray-400 aria-selected:opacity-30",
                day_disabled: "text-gray-400 opacity-50 cursor-not-allowed",
                day_range_middle:
                  "aria-selected:bg-[#FFF5EA] aria-selected:text-gray-900",
                day_hidden: "invisible",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
