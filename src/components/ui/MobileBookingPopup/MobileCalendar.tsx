"use client";

import { format } from "date-fns";
import React, { useState } from "react";
import { DateRange, DayPicker, type Matcher } from "react-day-picker";
import styles from "./MobileCalendar.module.scss";

const formatWeekdayName = (date: Date) => format(date, "EEE").toUpperCase();

const ChevronLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M15 6L9 12L15 18"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 6L15 12L9 18"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type { DateRange };

export type MobileCalendarProps = {
  selected: DateRange | undefined;
  onSelect: (range: DateRange | undefined) => void;
  defaultMonth?: Date;
  disabled?: Matcher | Matcher[];
};

export default function MobileCalendar({
  selected,
  onSelect,
  defaultMonth,
  disabled,
}: MobileCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState<Date>(
    defaultMonth || selected?.from || new Date()
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.monthCaption}>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => {
            const prev = new Date(
              currentMonth.getFullYear(),
              currentMonth.getMonth() - 1
            );
            setCurrentMonth(prev);
          }}
          aria-label="Previous month"
        >
          <ChevronLeft />
        </button>
        <span className={styles.monthLabel}>
          {format(currentMonth, "MMMM yyyy")}
        </span>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => {
            const next = new Date(
              currentMonth.getFullYear(),
              currentMonth.getMonth() + 1
            );
            setCurrentMonth(next);
          }}
          aria-label="Next month"
        >
          <ChevronRight />
        </button>
      </div>

      <DayPicker
        mode="range"
        month={currentMonth}
        onMonthChange={(m) => m && setCurrentMonth(m)}
        selected={selected}
        onSelect={onSelect}
        numberOfMonths={1}
        disabled={disabled}
        defaultMonth={currentMonth}
        weekStartsOn={1}
        formatters={{ formatWeekdayName }}
        className={styles.dayPicker}
        hideNavigation
      />
    </div>
  );
}
