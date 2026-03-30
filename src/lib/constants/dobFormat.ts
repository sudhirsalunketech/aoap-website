/**
 * Shared DOB display (MM-dd-yyyy) and API wire format (yyyy-MM-dd).
 * Normalize only at form/API boundaries.
 */

import { format, isValid, parse } from "date-fns";

/** Earliest selectable year in shared DOB / form date pickers */
export const FORM_DATE_PICKER_EARLIEST_YEAR = 1920;

/** Year used only for month-name labels (leap-year safe for February) */
export const FORM_DATE_PICKER_MONTH_LABEL_REFERENCE_YEAR = 2020;

/**
 * Single DOB display pattern for FormDatePicker and form state (US-style, 4-digit year).
 */
export const FORM_DOB_DISPLAY_DATE_FNS = "MM-dd-yyyy";

const API_DOB_DATE_FNS = "yyyy-MM-dd";

const MDY_YYYY = /^(\d{2})-(\d{2})-(\d{4})$/;
const ISO_DATE_PREFIX = /^(\d{4})-(\d{2})-(\d{2})(?:T|\s|$)/;

/** Parse MM-dd-yyyy into a local calendar Date, or null if invalid. */
export function parseMmDdYyyyToDate(s: string): Date | null {
  const trimmed = s?.trim();
  if (!trimmed) return null;
  const d = parse(trimmed, FORM_DOB_DISPLAY_DATE_FNS, new Date());
  return isValid(d) ? d : null;
}

/** @deprecated Use parseMmDdYyyyToDate */
export const parseMmDdYyToDate = parseMmDdYyyyToDate;

/**
 * Parse form DOB value. Only accepts the display format MM-dd-yyyy.
 */
export function parseDobFormValue(value: string): Date | null {
  return parseMmDdYyyyToDate(value);
}

export function formatDobFormValue(date: Date): string {
  return format(date, FORM_DOB_DISPLAY_DATE_FNS);
}

/** Profile/API yyyy-MM-dd → form display MM-dd-yyyy */
export function apiIsoDobToFormDisplay(isoYYYYMMDD: string): string {
  const trimmed = isoYYYYMMDD?.trim();
  if (!trimmed) return "";
  const d = parse(trimmed, API_DOB_DATE_FNS, new Date());
  return isValid(d) ? format(d, FORM_DOB_DISPLAY_DATE_FNS) : "";
}

/** Form MM-dd-yyyy → API yyyy-MM-dd */
export function dobFormValueToApiIso(formValue: string): string | null {
  const d = parseDobFormValue(formValue);
  if (!d || !isValid(d)) return null;
  return format(d, API_DOB_DATE_FNS);
}

/** Convert MM-dd-yyyy → YYYY-MM-DD for APIs. Returns "" if invalid. */
export function mmDdYyyyToIso(s: string): string {
  const d = parseMmDdYyyyToDate(s);
  if (!d) return "";
  return format(d, API_DOB_DATE_FNS);
}

/** @deprecated Use mmDdYyyyToIso */
export const mmDdYyToIso = mmDdYyyyToIso;

/**
 * Normalize profile/API values (YYYY-MM-DD) to MM-dd-yyyy for the form.
 * Leaves a valid MM-dd-yyyy string unchanged.
 */
export function formatDobAsMmDdYyyy(raw: string | null | undefined): string {
  if (raw == null || typeof raw !== "string") return "";
  const t = raw.trim();
  if (!t) return "";

  if (MDY_YYYY.test(t) && parseMmDdYyyyToDate(t)) return t;

  const iso = ISO_DATE_PREFIX.exec(t);
  if (iso) {
    const year = Number(iso[1]);
    const month = Number(iso[2]);
    const day = Number(iso[3]);
    const d = new Date(year, month - 1, day);
    if (
      d.getFullYear() === year &&
      d.getMonth() === month - 1 &&
      d.getDate() === day
    ) {
      return format(d, FORM_DOB_DISPLAY_DATE_FNS);
    }
  }

  const parsed = new Date(t);
  if (Number.isNaN(parsed.getTime())) return t;
  return format(parsed, FORM_DOB_DISPLAY_DATE_FNS);
}

/** @deprecated Use formatDobAsMmDdYyyy */
export const formatDobAsMmDdYy = formatDobAsMmDdYyyy;
