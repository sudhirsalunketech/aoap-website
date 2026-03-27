"use client";

import { format, startOfToday } from "date-fns";
import React, {
  type ComponentProps,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  FORM_DATE_PICKER_EARLIEST_YEAR,
  FORM_DATE_PICKER_MONTH_LABEL_REFERENCE_YEAR,
} from "@/lib/constants";
import {
  DayPicker,
  type MonthCaptionProps,
  useDayPicker,
} from "react-day-picker";
import "react-day-picker/style.css";

import styles from "./FormDatePicker.module.scss";

type DayPickerComponentProps = ComponentProps<typeof DayPicker>;

/**
 * Custom month/year header for react-day-picker. Use with
 * `components={{ MonthCaption: FormDatePickerMonthCaption }}`.
 */
export function FormDatePickerMonthCaption({
  calendarMonth,
}: MonthCaptionProps) {
  const { goToMonth, previousMonth, nextMonth } = useDayPicker();
  const currentMonth = calendarMonth.date;
  const today = startOfToday();
  const todayYear = today.getFullYear();
  const todayMonthIndex = today.getMonth();
  const [isMonthOpen, setIsMonthOpen] = useState(false);
  const [isYearOpen, setIsYearOpen] = useState(false);
  const monthDropdownRef = React.useRef<HTMLDivElement | null>(null);
  const yearDropdownRef = React.useRef<HTMLDivElement | null>(null);
  const monthOptions = useMemo(
    () =>
      Array.from({ length: 12 }, (_, monthIndex) =>
        format(
          new Date(FORM_DATE_PICKER_MONTH_LABEL_REFERENCE_YEAR, monthIndex, 1),
          "MMMM"
        )
      ),
    []
  );
  const yearOptions = useMemo(
    () =>
      Array.from(
        { length: todayYear - FORM_DATE_PICKER_EARLIEST_YEAR + 1 },
        (_, index) => todayYear - index
      ),
    [todayYear]
  );
  const canGoNext =
    currentMonth.getFullYear() < todayYear ||
    (currentMonth.getFullYear() === todayYear &&
      currentMonth.getMonth() < todayMonthIndex);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        monthDropdownRef.current &&
        !monthDropdownRef.current.contains(target)
      ) {
        setIsMonthOpen(false);
      }
      if (
        yearDropdownRef.current &&
        !yearDropdownRef.current.contains(target)
      ) {
        setIsYearOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const moveMonth = (offset: -1 | 1) => {
    const target = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + offset,
      1
    );
    goToMonth(target);
  };

  const handleSelectMonth = (monthIndex: number) => {
    const maxMonthForCurrentYear =
      currentMonth.getFullYear() === todayYear ? todayMonthIndex : 11;
    const safeMonth = Math.min(monthIndex, maxMonthForCurrentYear);
    goToMonth(new Date(currentMonth.getFullYear(), safeMonth, 1));
    setIsMonthOpen(false);
  };

  const handleSelectYear = (year: number) => {
    const maxMonthForYear = year === todayYear ? todayMonthIndex : 11;
    const safeMonth = Math.min(currentMonth.getMonth(), maxMonthForYear);
    goToMonth(new Date(year, safeMonth, 1));
    setIsYearOpen(false);
  };

  return (
    <div className={styles.monthCaption}>
      <div className={styles.monthLabel}>
        <div className={styles.dropdownGroup} ref={monthDropdownRef}>
          <button
            type="button"
            className={`${styles.dropdownTrigger} ${
              isMonthOpen ? styles.dropdownTriggerActive : ""
            }`}
            aria-label="Open month dropdown"
            aria-expanded={isMonthOpen}
            onClick={() => {
              setIsMonthOpen((prev) => !prev);
              setIsYearOpen(false);
            }}
          >
            {format(currentMonth, "MMMM")}
            <span
              className={styles.dropdownCaret}
              aria-hidden="true"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setIsMonthOpen((prev) => !prev);
                setIsYearOpen(false);
              }}
            />
          </button>
          {isMonthOpen && (
            <div className={`${styles.dropdownMenu} ${styles.monthMenu}`}>
              {monthOptions.map((monthLabel, monthIndex) => {
                const isFutureMonth =
                  currentMonth.getFullYear() === todayYear &&
                  monthIndex > todayMonthIndex;
                const isSelected = monthIndex === currentMonth.getMonth();
                return (
                  <button
                    key={monthLabel}
                    type="button"
                    className={`${styles.dropdownOption} ${
                      isSelected ? styles.dropdownOptionActive : ""
                    } ${isFutureMonth ? styles.dropdownOptionDisabled : ""}`}
                    disabled={isFutureMonth}
                    onClick={() => handleSelectMonth(monthIndex)}
                  >
                    {monthLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className={styles.dropdownGroup} ref={yearDropdownRef}>
          <button
            type="button"
            className={`${styles.dropdownTrigger} ${
              isYearOpen ? styles.dropdownTriggerActive : ""
            }`}
            aria-label="Open year dropdown"
            aria-expanded={isYearOpen}
            onClick={() => {
              setIsYearOpen((prev) => !prev);
              setIsMonthOpen(false);
            }}
          >
            {currentMonth.getFullYear()}
            <span
              className={styles.dropdownCaret}
              aria-hidden="true"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setIsYearOpen((prev) => !prev);
                setIsMonthOpen(false);
              }}
            />
          </button>
          {isYearOpen && (
            <div className={`${styles.dropdownMenu} ${styles.yearMenu}`}>
              {yearOptions.map((year) => (
                <button
                  key={year}
                  type="button"
                  className={`${styles.dropdownOption} ${
                    year === currentMonth.getFullYear()
                      ? styles.dropdownOptionActive
                      : ""
                  }`}
                  onClick={() => handleSelectYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={styles.monthNav}>
        {previousMonth && (
          <button
            type="button"
            onClick={() => moveMonth(-1)}
            className={styles.navButton}
            aria-label="Previous month"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6L9 12L15 18" />
            </svg>
          </button>
        )}
        {nextMonth && canGoNext && (
          <button
            type="button"
            onClick={() => moveMonth(1)}
            className={styles.navButton}
            aria-label="Next month"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6L15 12L9 18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

/** Same props as `DayPicker`; `components` / `formatters` merge with shared defaults. */
export type FormDatePickerProps = DayPickerComponentProps;

/**
 * Styled single-date calendar for forms (DOB, travel dates, etc.).
 * Uses shared month/year dropdowns and day grid styling.
 * (Props are spread without destructuring so `mode: "single"` + `selected` stay typed.)
 */
export function FormDatePicker(props: FormDatePickerProps) {
  return (
    <DayPicker
      {...props}
      components={{
        MonthCaption: FormDatePickerMonthCaption,
        ...props.components,
      }}
      formatters={{
        formatWeekdayName: (date: Date) => format(date, "EEE").toUpperCase(),
        ...props.formatters,
      }}
      className={[styles.dayPickerRoot, props.className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}

export { styles as formDatePickerStyles };
