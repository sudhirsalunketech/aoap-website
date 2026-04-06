"use client";

import { addDays, format, startOfToday } from "date-fns";
import React, { useEffect, useRef, useState } from "react";
import {
  DateRange,
  DayPicker,
  MonthCaptionProps,
  useDayPicker,
} from "react-day-picker";
import "react-day-picker/style.css";
import styles from "./styles/BookingCalendar.module.scss";

// Custom formatter for weekday names (MON, TUE, WED, etc.)
const formatWeekdayName = (date: Date) => {
  return format(date, "EEE").toUpperCase();
};

// Thin Chevron Left Icon (matching Figma)
const ChevronLeft = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15 6L9 12L15 18"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Thin Chevron Right Icon (matching Figma)
const ChevronRight = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 6L15 12L9 18"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Month header with prev/next — shared by booking widget and group-booking form */
export function BookingCalendarMonthCaption({
  calendarMonth,
}: MonthCaptionProps) {
  const { goToMonth, previousMonth, nextMonth } = useDayPicker();

  const handlePreviousClick = () => {
    if (previousMonth) {
      goToMonth(previousMonth);
    }
  };

  const handleNextClick = () => {
    if (nextMonth) {
      goToMonth(nextMonth);
    }
  };

  // Format: "October 2025"
  const monthLabel = format(calendarMonth.date, "MMMM yyyy");

  return (
    <div className={styles.monthCaption}>
      <button
        type="button"
        className={styles.navButton}
        onClick={handlePreviousClick}
        disabled={!previousMonth}
        aria-label="Go to previous month"
      >
        <ChevronLeft />
      </button>
      <span className={styles.monthLabel}>{monthLabel}</span>
      <button
        type="button"
        className={styles.navButton}
        onClick={handleNextClick}
        disabled={!nextMonth}
        aria-label="Go to next month"
      >
        <ChevronRight />
      </button>
    </div>
  );
}

export type { DateRange };

interface BookingCalendarProps {
  isMobile?: boolean;
  /** Navbar mobile pill: single-line dates, no icon / nights row */
  navMobileBarLayout?: boolean;
  onDateRangeChange?: (dateRange: DateRange | undefined) => void;
  onOpenChange?: (open: boolean) => void;
  /** Returns the booking bar rect so the popover can match its width and left edge. */
  getBarRect?: () => DOMRect | null;
  /** When set and isMobile, trigger click opens this instead of the inline calendar dropdown. */
  onOpenMobilePopup?: () => void;
  /** External date range (e.g. set by MobileBookingPopup). When provided, syncs the internal display. */
  externalDateRange?: DateRange;
  /** Initial date range to display. Only used on first render (useState initializer). Defaults to today/tomorrow. */
  initialDateRange?: DateRange;
}

const BookingCalendar = ({
  isMobile = false,
  navMobileBarLayout = false,
  onDateRangeChange,
  onOpenChange,
  getBarRect,
  onOpenMobilePopup,
  externalDateRange,
  initialDateRange,
}: BookingCalendarProps) => {
  const today = startOfToday();
  const tomorrow = addDays(today, 1);

  const [isOpen, setIsOpen] = useState(false);
  // Final committed date range (what's displayed)
  const [dateRange, setDateRange] = useState<DateRange | undefined>(
    initialDateRange ?? { from: today, to: tomorrow }
  );
  // Temporary editing range (used only in calendar)
  const [editingRange, setEditingRange] = useState<DateRange | undefined>(
    undefined
  );
  const calendarRef = useRef<HTMLDivElement>(null);
  const [popoverStyle, setPopoverStyle] = useState<{
    left: number;
    width: number;
  } | null>(null);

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

  // Align popover with booking bar: same width and same left edge (red line)
  useEffect(() => {
    if (!isOpen || !getBarRect || !calendarRef.current) {
      setPopoverStyle(null);
      return;
    }
    const update = () => {
      const bar = getBarRect();
      const trigger = calendarRef.current?.getBoundingClientRect();
      if (bar && trigger && bar.width > 0) {
        setPopoverStyle({
          left: bar.left - trigger.left,
          width: bar.width,
        });
      } else {
        setPopoverStyle(null);
      }
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [isOpen, getBarRect]);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  const handleDateSelect = (range: DateRange | undefined) => {
    // If user already has a complete range selected (both from and to),
    // and clicks a new date, start fresh with that date as the new 'from'
    if (editingRange?.from && editingRange?.to && range?.from) {
      // Check if this is a new click (not just the same range)
      const isNewSelection =
        range.from.getTime() !== editingRange.from.getTime() ||
        (range.to && range.to.getTime() !== editingRange.to.getTime());

      if (isNewSelection) {
        // Start a fresh selection with the clicked date as 'from'
        // Find the newly clicked date (it could be range.from or range.to depending on click position)
        const clickedDate =
          range.to && range.to.getTime() !== editingRange.to?.getTime()
            ? range.to
            : range.from;

        setEditingRange({ from: clickedDate, to: undefined });
        return;
      }
    }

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

  // Sync internal state when external date range changes (e.g. from MobileBookingPopup)
  useEffect(() => {
    if (
      externalDateRange?.from &&
      externalDateRange?.to &&
      (externalDateRange.from.getTime() !== dateRange?.from?.getTime() ||
        externalDateRange.to.getTime() !== dateRange?.to?.getTime())
    ) {
      setDateRange(externalDateRange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalDateRange?.from?.getTime(), externalDateRange?.to?.getTime()]);

  // Notify parent of initial date range
  useEffect(() => {
    if (dateRange && onDateRangeChange) {
      onDateRangeChange(dateRange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only on mount

  // When calendar opens, show the current selected range
  const handleCalendarOpen = () => {
    setIsOpen(true);
    // Initialize editing range with current dateRange so user can see their selection
    setEditingRange(dateRange);
  };

  const handleTriggerClick = () => {
    if (isMobile && onOpenMobilePopup) {
      onOpenMobilePopup();
      return;
    }
    if (isOpen) setIsOpen(false);
    else handleCalendarOpen();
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
    const fmt = "EEE, MMM d";
    const sep = navMobileBarLayout && isMobile ? " - " : " – ";
    if (dateRange?.from && dateRange?.to) {
      return `${format(dateRange.from, fmt)}${sep}${format(dateRange.to, fmt)}`;
    }
    if (dateRange?.from) {
      return format(dateRange.from, fmt);
    }
    return `${format(today, fmt)}${sep}${format(tomorrow, fmt)}`;
  };

  const nights = calculateNights();

  return (
    <div
      className={`${styles.container} ${isMobile ? styles.mobileContainer : ""} ${
        navMobileBarLayout ? styles.navMobileBarLayout : ""
      }`}
      ref={calendarRef}
    >
      {/* Compact Date Display - Clickable */}
      <div
        onClick={handleTriggerClick}
        className={
          navMobileBarLayout && isMobile
            ? "flex w-full min-w-0 cursor-pointer items-center justify-center"
            : "flex cursor-pointer flex-col gap-1"
        }
      >
        {navMobileBarLayout && isMobile ? (
          <span className="font-poppins block w-full min-w-0 truncate text-center text-sm font-semibold leading-tight text-black">
            {formatDateRange()}
          </span>
        ) : (
          <div
            className={`flex flex-shrink-0 items-start ${isMobile ? "gap-1.5" : "gap-3"}`}
          >
            <span className={`material-symbols-outlined ${styles.bookingIcon}`}>
              calendar_month
            </span>
            <div className={`flex flex-col gap-1`}>
              <span className={`${styles.nightsPlaceholderText}`}>
                {nights} {nights === 1 ? "night" : "nights"}
              </span>
              <span
                className={`font-medium ${isMobile ? "block overflow-hidden text-ellipsis whitespace-nowrap text-[12px]" : "text-[13px]"}`}
              >
                {formatDateRange()}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Expanded Calendar Popup (desktop only when onOpenMobilePopup is used on mobile) */}
      {isOpen && !(isMobile && onOpenMobilePopup) && (
        <div
          className={`${styles.calendarPopup} ${isMobile ? styles.mobile : ""}`}
          style={
            popoverStyle
              ? {
                  left: popoverStyle.left,
                  width: popoverStyle.width,
                  maxWidth: popoverStyle.width,
                }
              : undefined
          }
        >
          <div className={styles.calendarContent}>
            <DayPicker
              mode="range"
              selected={editingRange}
              onSelect={handleDateSelect}
              numberOfMonths={isMobile ? 1 : 2}
              disabled={{ before: today }}
              defaultMonth={editingRange?.from || dateRange?.from || today}
              weekStartsOn={1}
              formatters={{ formatWeekdayName }}
              className={styles.dayPicker}
              hideNavigation
              components={{
                MonthCaption: BookingCalendarMonthCaption,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingCalendar;
