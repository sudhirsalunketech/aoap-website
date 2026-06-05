export enum DateFormat {
  DATE_IN_WORDS = "DATE_IN_WORDS",
  DATE_IN_WORDS_WITHOUT_YEAR = "DATE_IN_WORDS_WITHOUT_YEAR",
  DATE_IN_WORDS_WITH_TIME = "DATE_IN_WORDS_WITH_TIME",
  DATE_IN_YYYY_MM_DD = "DATE_IN_YYYY_MM_DD",
  /** `yyyy-MM-dd hh:mm a` — parse combined date + time strings. */
  DATE_IN_YYYY_MM_DD_WITH_TIME = "DATE_IN_YYYY_MM_DD_WITH_TIME",
  /** `yyyyMMdd` — Google Calendar all-day event dates param. */
  DATE_IN_YYYYMMDD = "DATE_IN_YYYYMMDD",
  TIME_IN_12_HOURS = "TIME_IN_12_HOURS",
  WEEKDAY_IN_WORDS = "WEEKDAY_IN_WORDS",
  MONTH_FULL = "MONTH_FULL",
  MONTH_WITH_YEAR = "MONTH_WITH_YEAR",
  SHORT_WEEKDAY_MONTH_DAY = "SHORT_WEEKDAY_MONTH_DAY",
  SHORT_WEEKDAY_MONTH_DAY_YEAR = "SHORT_WEEKDAY_MONTH_DAY_YEAR",
  /** Parse-only — use `parseISO` via {@link parseDate}. */
  ISO_FORMAT = "ISO_FORMAT",
}

export type DebugLogType = (object | unknown)[];
