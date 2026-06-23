"use client";

import {
  FORM_DATE_PICKER_EARLIEST_YEAR,
  FORM_DATE_PICKER_MONTH_LABEL_REFERENCE_YEAR,
  formatDobFormValue,
  parseDobFormValue,
} from "@/lib/constants/dobFormat";
import { cn, parseDate } from "@/lib/utils";
import { DateFormat } from "@/types/utils";
import { format, isValid, startOfToday } from "date-fns";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  DayPicker,
  type MonthCaptionProps,
  useDayPicker,
} from "react-day-picker";
import "react-day-picker/style.css";
import styles from "./FormDatePicker.module.scss";

const FormDatePickerMonthCaption = ({
  calendarMonth,
  className,
  style,
  displayIndex: _displayIndex,
  children: _defaultCaptionFromDayPicker,
  ...divProps
}: MonthCaptionProps) => {
  const { goToMonth, previousMonth, nextMonth } = useDayPicker();
  const currentMonth = calendarMonth.date;
  const today = startOfToday();
  const todayYear = today.getFullYear();
  const todayMonthIndex = today.getMonth();
  const [isMonthOpen, setIsMonthOpen] = useState<boolean>(false);
  const [isYearOpen, setIsYearOpen] = useState<boolean>(false);
  const monthDropdownRef = useRef<HTMLDivElement | null>(null);
  const yearDropdownRef = useRef<HTMLDivElement | null>(null);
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
    <div
      className={cn(styles.monthCaption, className)}
      style={style}
      {...divProps}
    >
      <div className={styles.monthLabel}>
        <div className={styles.dropdownGroup} ref={monthDropdownRef}>
          <button
            type="button"
            className={cn(
              styles.dropdownTrigger,
              isMonthOpen && styles.dropdownTriggerActive
            )}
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
            <div className={cn(styles.dropdownMenu, styles.monthMenu)}>
              {monthOptions.map((monthLabel, monthIndex) => {
                const isFutureMonth =
                  currentMonth.getFullYear() === todayYear &&
                  monthIndex > todayMonthIndex;
                const isSelected = monthIndex === currentMonth.getMonth();
                return (
                  <button
                    key={monthLabel}
                    type="button"
                    className={cn(
                      styles.dropdownOption,
                      isSelected && styles.dropdownOptionActive,
                      isFutureMonth && styles.dropdownOptionDisabled
                    )}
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
            className={cn(
              styles.dropdownTrigger,
              isYearOpen && styles.dropdownTriggerActive
            )}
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
            <div className={cn(styles.dropdownMenu, styles.yearMenu)}>
              {yearOptions.map((year) => (
                <button
                  key={year}
                  type="button"
                  className={cn(
                    styles.dropdownOption,
                    year === currentMonth.getFullYear() &&
                      styles.dropdownOptionActive
                  )}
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
            <span
              className={cn("material-symbols-outlined", styles.navIcon)}
              aria-hidden="true"
            >
              chevron_left
            </span>
          </button>
        )}
        {nextMonth && canGoNext && (
          <button
            type="button"
            onClick={() => moveMonth(1)}
            className={styles.navButton}
            aria-label="Next month"
          >
            <span
              className={cn("material-symbols-outlined", styles.navIcon)}
              aria-hidden="true"
            >
              chevron_right
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

export type FormDatePickerProps = {
  value: string | undefined;
  onChange: (dobFormValue: string) => void;
  label: React.ReactNode;
  /** Merged with default field spacing when provided */
  fieldWrapperClassName?: string;
  labelClassName?: string;
  triggerButtonClassName: string;
  triggerButtonStyle?: React.CSSProperties;
  displayTextClassName: string;
  displayTextStyle?: React.CSSProperties;
  calendarIconClassName?: string;
  placeholder?: string;
  errorMessage?: string | null;
  children?: React.ReactNode;
  isFieldRequired?: boolean;
  minYear?: number;
  /** Inclusive lower bound, `YYYY-MM-DD` */
  minDate?: string;
  /** Inclusive upper bound, `YYYY-MM-DD` */
  maxDate?: string;
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** When true, the calendar cannot be opened and the value is display-only */
  readOnly?: boolean;
};

export default function FormDatePicker({
  value,
  onChange,
  label,
  fieldWrapperClassName,
  labelClassName,
  triggerButtonClassName,
  triggerButtonStyle,
  displayTextClassName,
  displayTextStyle,
  calendarIconClassName,
  placeholder = "MM-DD-YYYY",
  errorMessage,
  children,
  isFieldRequired,
  minYear = FORM_DATE_PICKER_EARLIEST_YEAR,
  minDate,
  maxDate,
  weekStartsOn = 1,
  readOnly = false,
}: FormDatePickerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const today = startOfToday();

  useEffect(() => {
    if (readOnly && open) setOpen(false);
  }, [readOnly, open]);

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  const parsedDob = useMemo(() => {
    if (!value?.trim()) return null;
    const d = parseDobFormValue(value);
    return d && isValid(d) ? d : null;
  }, [value]);

  const selectedDate = parsedDob ?? undefined;

  const rangeStart = useMemo(() => {
    if (minDate) {
      try {
        return parseDate(minDate, DateFormat.DATE_IN_YYYY_MM_DD);
      } catch {
        return new Date(minYear, 0);
      }
    }
    return new Date(minYear, 0);
  }, [minDate, minYear]);

  const rangeEnd = useMemo(() => {
    if (maxDate) {
      try {
        return parseDate(maxDate, DateFormat.DATE_IN_YYYY_MM_DD);
      } catch {
        return today;
      }
    }
    return today;
  }, [maxDate, today]);

  const disabledDays = useMemo(() => {
    const rules = [{ before: rangeStart }, { after: rangeEnd }];
    return rules;
  }, [rangeStart, rangeEnd]);

  return (
    <div
      ref={containerRef}
      className={cn(styles.fieldWrapper, fieldWrapperClassName)}
    >
      <label className={labelClassName}>
        {label}
        {!readOnly && isFieldRequired === true ? (
          <>
            {" "}
            <span className="text-red-600">*</span>
          </>
        ) : null}
        {!readOnly && isFieldRequired === false ? (
          <>
            {" "}
            <span className="text-sm font-normal text-gray-500">
              (Optional)
            </span>
          </>
        ) : null}
      </label>
      <button
        type="button"
        disabled={readOnly}
        onClick={() => {
          if (readOnly) return;
          setOpen((previous) => !previous);
        }}
        className={triggerButtonClassName}
        style={{
          ...{
            ...triggerButtonStyle,
            ...(errorMessage ? { borderColor: "var(--error-red)" } : {}),
          },
          ...(readOnly && {
            backgroundColor: "var(--surface-bg-soft)",
            cursor: "default",
            opacity: 1,
          }),
        }}
      >
        <span
          className={displayTextClassName}
          style={{
            color: value ? "var(--text-dark)" : "var(--placeholder-gray)",
            textAlign: "left",
            ...displayTextStyle,
          }}
        >
          {value || placeholder}
        </span>
        <span
          className={cn(
            "material-symbols-outlined",
            styles.calendarIcon,
            calendarIconClassName
          )}
        >
          calendar_month
        </span>
      </button>
      {children}
      {errorMessage ? (
        <p
          className="text-xs"
          style={{ color: "var(--error-red)", marginTop: "5px" }}
        >
          {errorMessage}
        </p>
      ) : null}

      {open && !readOnly && (
        <div className={styles.calendarPopover}>
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={(picked) => {
              if (!picked) return;
              onChange(formatDobFormValue(picked));
              setOpen(false);
            }}
            disabled={disabledDays}
            defaultMonth={parsedDob ?? rangeStart}
            startMonth={rangeStart}
            endMonth={rangeEnd}
            components={{ MonthCaption: FormDatePickerMonthCaption }}
            weekStartsOn={weekStartsOn}
            formatters={{
              formatWeekdayName: (date: Date) =>
                format(date, "EEE").toUpperCase(),
            }}
            className={styles.dayPicker}
            hideNavigation
          />
        </div>
      )}
    </div>
  );
}
