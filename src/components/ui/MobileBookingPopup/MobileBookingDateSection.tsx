"use client";

import { addDays, format, startOfToday } from "date-fns";
import React, { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import MobileCalendar from "./MobileCalendar";
import styles from "./MobileBookingDateSection.module.scss";

export type { DateRange };

export type MobileBookingDateSectionProps = {
  dateRange: DateRange | undefined;
  onDateRangeChange: (range: DateRange | undefined) => void;
};

export default function MobileBookingDateSection({
  dateRange,
  onDateRangeChange,
}: MobileBookingDateSectionProps) {
  const today = startOfToday();
  const tomorrow = addDays(today, 1);

  const [editingRange, setEditingRange] = useState<DateRange | undefined>(
    dateRange ?? { from: today, to: tomorrow }
  );

  useEffect(() => {
    if (dateRange) setEditingRange(dateRange);
    else setEditingRange({ from: today, to: tomorrow });
  }, [dateRange?.from?.getTime(), dateRange?.to?.getTime()]);

  useEffect(() => {
    if (!dateRange && onDateRangeChange) {
      onDateRangeChange({ from: today, to: tomorrow });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDateSelect = (range: DateRange | undefined) => {
    if (editingRange?.from && editingRange?.to && range?.from) {
      const isNewSelection =
        range.from.getTime() !== editingRange.from.getTime() ||
        (range.to && range.to.getTime() !== editingRange.to.getTime());
      if (isNewSelection) {
        const clickedDate =
          range.to && range.to.getTime() !== editingRange.to?.getTime()
            ? range.to
            : range.from;
        setEditingRange({ from: clickedDate, to: undefined });
        return;
      }
    }
    setEditingRange(range);
    if (
      range?.from &&
      range?.to &&
      range.from.getTime() !== range.to.getTime()
    ) {
      onDateRangeChange(range);
    }
  };

  const formatDateRangeDisplay = () => {
    if (dateRange?.from && dateRange?.to) {
      return `${format(dateRange.from, "EEE, MMM d")} – ${format(dateRange.to, "EEE, MMM d")}`;
    }
    if (dateRange?.from) {
      return format(dateRange.from, "EEE, MMM d");
    }
    return `${format(today, "EEE, MMM d")} – ${format(tomorrow, "EEE, MMM d")}`;
  };

  return (
    <section className={styles.root}>
      <div className={styles.dateSectionHeader}>
        <div className={styles.headerRow}>
          <div className={`${styles.headerIconWrap} mr-3`}>
            <span
              className={`material-symbols-outlined ${styles.calendarIcon}`}
              aria-hidden
            >
              calendar_month
            </span>
          </div>
          <div className={styles.headerLabelWrap}>
            <span className={styles.selectDatesLabel}>Select your dates</span>
            <p className={styles.dateRangeValue}>{formatDateRangeDisplay()}</p>
          </div>
        </div>
      </div>

      <div className={styles.calendarWrap}>
        <MobileCalendar
          selected={editingRange}
          onSelect={handleDateSelect}
          defaultMonth={editingRange?.from || dateRange?.from || today}
          disabled={{ before: today }}
        />
      </div>
    </section>
  );
}
