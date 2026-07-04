import parsePhoneNumberFromString from "libphonenumber-js";

import type { ApiError } from "@/types/error";
import { DateFormat, DebugLogType } from "@/types/utils";
import { clsx, type ClassValue } from "clsx";
import {
  addDays,
  differenceInDays,
  differenceInYears,
  format,
  isValid,
  parse,
  parseISO,
  startOfDay,
} from "date-fns";
import { twMerge } from "tailwind-merge";
import { CartItem } from "@/types/cart";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getTodaysDate() {
  return startOfDay(new Date());
}

export const getACPFromAttributes = (
  adults: number,
  children: number,
  pets: number,
  isShort: boolean = false
) => {
  if (isShort) {
    return `${adults}A, ${children}C, ${pets}P`;
  }
  const adultLabel = pluralize({
    length: adults,
    singular: "Adult",
    plural: "Adults",
    showCount: true,
  });
  const childrenLabel = pluralize({
    length: children,
    singular: "Child",
    plural: "Children",
    showCount: true,
  });
  const petLabel = pluralize({
    length: pets,
    singular: "Pet",
    plural: "Pets",
    showCount: true,
  });

  return `${adultLabel}, ${childrenLabel}, ${petLabel}`;
};

export const getNightDifference = (startDate: string, endDate: string) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return isValid(start) && isValid(end) ? differenceInDays(end, start) : 0;
};

export const getCurrencyFormat = (
  value: number,
  isCompact: boolean = false
) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: isCompact ? "compact" : "standard",
  }).format(value);
};

export type PluralizeOptions = {
  length: number;
  singular: string;
  plural: string;
  showCount?: boolean;
};

export function isDev(): boolean {
  return process.env.NODE_ENV.toLowerCase() === "development";
}

export const debugLog = {
  info: (...args: DebugLogType) => {
    if (isDev()) {
      console.log(...args);
    }
  },
  error: (...args: DebugLogType) => {
    if (isDev()) {
      console.error(...args);
    }
  },
  dir: (...args: DebugLogType) => {
    if (isDev()) {
      console.dir(...args);
    }
  },
};

/**
 * Pick the singular or plural form of a noun based on `length`, optionally
 * prefixed with the count.
 *
 * @example pluralize({ length: 1, singular: "Night", plural: "Nights" }) // "Night"
 * @example pluralize({ length: 2, singular: "Night", plural: "Nights", showCount: true }) // "2 Nights"
 * @example pluralize({ length: 0, singular: "Guest", plural: "Guests", showCount: true }) // "0 Guest"
 */
export const pluralize = (options: PluralizeOptions): string => {
  let pluralizedWord = options.showCount ? options.length.toString() + " " : "";

  if (options.length > 1) {
    pluralizedWord += options.plural;
  } else {
    pluralizedWord += options.singular;
  }

  return pluralizedWord;
};

export const deepClone = <T>(obj: T): T => {
  try {
    if (typeof obj === "object") {
      return JSON.parse(JSON.stringify(obj));
    }
  } catch (error) {
    console.log("Deep clone error:", error);
  }
  return obj;
};

export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email; // Return original if not a valid email format

  if (local.length <= 1) return email;

  return `${local[0]}${"•".repeat(local.length - 1)}@${domain}`;
}

export const maskPhone = (phone: string): string => {
  if (!phone) return "";

  const number = phone.trim();
  const parsed = parsePhoneNumberFromString(number);

  if (parsed) {
    const lastFour = String(parsed.nationalNumber).slice(-4);
    if (lastFour.length < 4) return phone;
    return `+${parsed.countryCallingCode} ••• ••• ${lastFour}`;
  }

  if (!number.startsWith("+") || number.length < 7) return phone;

  const lastFour = number.slice(3).slice(-4);
  if (lastFour.length < 4) return phone;

  return `+•• ••• ••• ${lastFour}`;
};

/**
 * Get data from localStorage
 * Handles both JSON stringified values and plain strings
 */
export const getFromLocalStorage = <T>(key: string): T | null => {
  if (typeof window === "undefined") return null;
  try {
    const item = localStorage.getItem(key);
    if (item === null || item === "") return null;

    // Try to parse as JSON, if it fails return the raw string
    try {
      return JSON.parse(item) as T;
    } catch {
      // Not valid JSON, return as plain string
      return item as T;
    }
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return null;
  }
};

/**
 * Set data to localStorage
 */
export const setToLocalStorage = <T>(key: string, value: T): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting ${key} to localStorage:`, error);
  }
};

/**
 * Remove data from localStorage
 */
export const removeFromLocalStorage = (key: string): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
  }
};

/**
 * Extract error message from various error formats
 */
export const getErrorMessage = (
  err: unknown,
  fallbackMessage = "An error occurred"
): string => {
  const error = err as ApiError;

  return error.response?.data?.message || error.message || fallbackMessage;
};

/**
 * Convert MM/DD/YYYY to YYYY-MM-DD (ISO 8601) format
 * @param dateString - Date string in MM/DD/YYYY format or YYYY-MM-DD format
 * @returns ISO 8601 formatted date string (YYYY-MM-DD) or empty string if invalid
 */
export const convertToISODate = (dateString: string): string => {
  if (!dateString) return "";

  // Trim whitespace
  const trimmed = dateString.trim();

  // Try to parse MM/DD/YYYY format
  const parts = trimmed.split("/");
  if (parts.length === 3) {
    const month = parts[0].padStart(2, "0");
    const day = parts[1].padStart(2, "0");
    const year = parts[2];

    // Validate the date is valid
    const date = new Date(`${year}-${month}-${day}`);
    if (!isNaN(date.getTime())) {
      return `${year}-${month}-${day}`;
    }
  }

  // If already in YYYY-MM-DD format, return as-is
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  return ""; // Return empty string if format is invalid
};

/**
 * Convert YYYY-MM-DD (ISO 8601) to MM/DD/YYYY format for display
 * @param isoDate - Date string in YYYY-MM-DD format
 * @returns Date string in MM/DD/YYYY format or original string if invalid
 */
export const convertFromISODate = (isoDate: string): string => {
  if (!isoDate) return "";

  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const [, year, month, day] = match;
    return `${parseInt(month)}/${parseInt(day)}/${year}`;
  }

  return isoDate;
};

/**
 * Normalize date string to YYYY-MM-DD format
 * Supports DD-MM-YYYY and returns original value for other formats
 */
export const normalizeDateString = (date?: string | null): string => {
  if (!date) return "";

  const trimmedDate = date.trim();

  const parsedDate = parse(trimmedDate, "dd-MM-yyyy", new Date());

  if (isValid(parsedDate)) {
    return format(parsedDate, "yyyy-MM-dd");
  }

  return trimmedDate;
};

/** date-fns pattern for each {@link DateFormat} (parse + format). */
const getDateFnsPattern = (dateFormat: DateFormat): string => {
  switch (dateFormat) {
    case DateFormat.DATE_IN_WORDS:
      return "PP";
    case DateFormat.DATE_IN_WORDS_WITHOUT_YEAR:
      return "MMM dd";
    case DateFormat.DATE_IN_WORDS_WITH_TIME:
      return "PP hh:mm a";
    case DateFormat.DATE_IN_YYYY_MM_DD:
      return "yyyy-MM-dd";
    case DateFormat.DATE_IN_YYYY_MM_DD_WITH_TIME:
      return "yyyy-MM-dd hh:mm a";
    case DateFormat.DATE_IN_YYYYMMDD:
      return "yyyyMMdd";
    case DateFormat.TIME_IN_12_HOURS:
      return "hh:mm a";
    case DateFormat.WEEKDAY_IN_WORDS:
      return "EEE";
    case DateFormat.MONTH_FULL:
      return "MMMM";
    case DateFormat.MONTH_WITH_YEAR:
      return "MMMM yyyy";
    case DateFormat.SHORT_WEEKDAY_MONTH_DAY:
      return "EEE, MMM d";
    case DateFormat.SHORT_WEEKDAY_MONTH_DAY_YEAR:
      return "EEE, MMM d, yyyy";
    case DateFormat.ISO_FORMAT:
      return "yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'";
    default:
      return "yyyy-MM-dd";
  }
};

export const parseDate = (date: string, dateFormat: DateFormat): Date => {
  const trimmed = date.trim();
  if (!trimmed) throw new TypeError("Incorrect Date String");

  const parsed =
    dateFormat === DateFormat.ISO_FORMAT
      ? parseISO(trimmed)
      : parse(trimmed, getDateFnsPattern(dateFormat), new Date());

  if (!isValid(parsed)) throw new TypeError("Incorrect Date String");
  return parsed;
};

/**
 * Generic date formatter
 */
export const getDateFormat = (
  date: string | Date | null | undefined,
  dateFormat?: DateFormat
): string => {
  if (!date) return "N/A";

  let dateObj: Date;

  if (date instanceof Date) {
    dateObj = date;
  } else {
    const trimmed = String(date).trim();
    if (!trimmed) return "N/A";

    // Fallback logic chain: Try parsing with target format, then fallback to ISO/Normalized parsing
    try {
      dateObj = dateFormat
        ? parseDate(trimmed, dateFormat)
        : parseDate(trimmed, DateFormat.ISO_FORMAT);
    } catch {
      dateObj = new Date(normalizeDateString(trimmed));
    }
  }

  if (!isValid(dateObj)) return "N/A";
  if (dateFormat === DateFormat.ISO_FORMAT) return dateObj.toISOString();

  // If a valid pattern exists, format it; otherwise use the default locale string
  const pattern = dateFormat ? getDateFnsPattern(dateFormat) : null;
  return pattern
    ? format(dateObj, pattern)
    : dateObj.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

export function isMinimumAge(
  dob: Date | string,
  minYears: number = 18
): boolean {
  if (!dob) return false;

  let birthDate: Date;

  if (typeof dob === "string") {
    birthDate = parseISO(dob);
  } else {
    birthDate = dob;
  }

  if (!isValid(birthDate)) return false;

  const age = differenceInYears(new Date(), birthDate);

  return age >= minYears;
}

/**
 * Helper function to format date
 */
export const formatDate = (dateString: string): string => {
  return getDateFormat(dateString, DateFormat.DATE_IN_WORDS);
};

export const capitalize = (str?: string): string =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

/**
 * Helper function to get full name
 */
export function getFullName(firstName?: string, lastName?: string): string {
  const formattedFirst = capitalize(firstName);
  const formattedLast = capitalize(lastName);

  return `${formattedFirst} ${formattedLast}`.trim() || "N/A";
}

export function getNameInitials(firstName?: string, lastName?: string): string {
  return (
    (firstName ? firstName.charAt(0).toUpperCase() : "") +
    (lastName ? lastName.charAt(0).toUpperCase() : "")
  );
}

// Helper function to extract guestId from JWT token
export const getGuestIdFromToken = (): string => {
  const token = getFromLocalStorage<string>("token");
  if (!token || typeof token !== "string") return "";

  const parts = token.split(".");
  if (parts.length < 2 || !parts[1]) return "";

  try {
    const payload = JSON.parse(atob(parts[1]));
    return payload.sub || "";
  } catch {
    return "";
  }
};

/**
 * Generate a UUID v4 session token
 * @returns A UUID v4 string
 */
export const generateSessionToken = (): string => {
  // UUID v4 format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

/**
 * Get the base URL (origin) dynamically from the current window location
 * @returns The base URL (e.g., "http://localhost:3000" or "https://example.com")
 */
export const getBaseUrl = (): string => {
  console.log(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000");
  if (typeof window === "undefined") {
    // Server-side fallback
    return process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  }
  return window.location.origin;
};

/**
 * Open a URL with fallback behavior if the app doesn't open
 * Useful for tel: and mailto: links that may not have a handler
 * @param url - The URL to open (e.g., tel:+1234567890, mailto:email@example.com)
 * @param options - Configuration options
 */
export const openUrlWithFallback = (
  url: string,
  options: {
    onSuccess?: () => void;
    onFallback?: () => void;
    timeout?: number;
  } = {}
): void => {
  const { onSuccess, onFallback, timeout = 1500 } = options;

  let appOpened = false;

  const handleBlur = () => {
    appOpened = true;
  };

  window.addEventListener("blur", handleBlur);

  // Attempt to open the URL
  window.location.href = url;

  setTimeout(() => {
    window.removeEventListener("blur", handleBlur);

    if (!appOpened && document.hasFocus()) {
      // App didn't open, trigger fallback
      onFallback?.();
    } else {
      // App opened successfully
      onSuccess?.();
    }
  }, timeout);
};

export const calculatePercentage = (value: number, total: number) => {
  return Math.round((value / total) * 100);
};

/**
 * Normalise itinerary schedule time strings for display.
 *
 * Itinerary times are stored as plain strings in `itineraries.data.ts` (not Date
 * objects), so this helper lives in utils as a shared formatter — keeping display
 * rules in one place rather than inside a component-specific utils file.
 *
 * Handles: spacing before AM/PM, uppercase meridiem, en-dash spacing, and
 * hyphenated time ranges (e.g. "10:00 – 10:45 AM", "8:00 AM").
 */
export const formatItineraryTime = (time: string): string => {
  let t = time;
  t = t.replace(/(\d)\s*(am|pm)/gi, (_, d, ap) => `${d} ${ap.toUpperCase()}`);
  t = t.replace(/(AM|PM)\s+(AM|PM)/gi, "$1");
  t = t.replace(/\s*\u2013\s*/g, " \u2013 ");
  t = t.replace(/(\d)\s*-\s*(\d)/g, "$1 - $2");
  return t;
};

export function getDateRangeInWords(startDate?: Date, endDate?: Date) {
  if (!startDate || !endDate) return "N/A";
  const isStartDateYearRequired =
    startDate.getFullYear() !== endDate.getFullYear();
  const formatedStartDate = getDateFormat(
    startDate.toString(),
    isStartDateYearRequired
      ? DateFormat.DATE_IN_WORDS
      : DateFormat.DATE_IN_WORDS_WITHOUT_YEAR
  );
  const formatedEndDate = getDateFormat(
    endDate.toString(),
    DateFormat.DATE_IN_WORDS
  );
  return `${formatedStartDate} - ${formatedEndDate}`;
}

type BuildListingLinkUsingSummaryOptions = {
  startDate?: Date;
  endDate?: Date;
  item?: CartItem;
};

export const buildListingLinkUsingSummary = (
  options?: BuildListingLinkUsingSummaryOptions
): string => {
  const { startDate, endDate, item } = options || {};
  const query = new URLSearchParams();
  const today = getTodaysDate();

  const adultCount = item?.attribute?.adult || 0;
  const childCount = item?.attribute?.child || 0;
  const petCount = item?.attribute?.pet || 0;

  let checkInDate = getDateFormat(today, DateFormat.DATE_IN_YYYY_MM_DD);
  let checkOutDate = getDateFormat(
    addDays(today, 1),
    DateFormat.DATE_IN_YYYY_MM_DD
  );
  let adult = "1";
  let child = "0";
  let pet = "0";

  if (isValid(startDate))
    checkInDate = getDateFormat(startDate, DateFormat.DATE_IN_YYYY_MM_DD);

  if (isValid(endDate))
    checkOutDate = getDateFormat(endDate, DateFormat.DATE_IN_YYYY_MM_DD);

  if (adultCount) adult = adultCount.toString();

  if (childCount) child = childCount.toString();

  if (petCount) pet = petCount.toString();

  query.append("checkIn", checkInDate);
  query.append("checkOut", checkOutDate);
  query.append("adults", adult);
  query.append("children", child);
  query.append("pets", pet);

  return `/listings?${query.toString()}`;
};

export function canIncrementGuests(
  adults: number,
  children: number,
  maxGuests: number
) {
  return adults + children < maxGuests;
}
