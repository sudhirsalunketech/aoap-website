/**
 * Checkout DOB: single display format MM-DD-YY (see `FORM_DOB_DISPLAY_DATE_FNS` in dobFormFormat).
 * API uses YYYY-MM-DD — normalize at boundaries only.
 */

import { format, isValid, parse } from "date-fns";

const MM_DD_YY = "MM-dd-yy";
const API_YYYY_MM_DD = "yyyy-MM-dd";

/** Parse MM-dd-yy into a local calendar Date, or null if invalid. */
export function parseMmDdYyToDate(s: string): Date | null {
  const trimmed = s?.trim();
  if (!trimmed) return null;
  const d = parse(trimmed, MM_DD_YY, new Date());
  return isValid(d) ? d : null;
}

/** @deprecated Use parseMmDdYyToDate — kept for existing imports */
export const parseMmDdYyyyToDate = parseMmDdYyToDate;

/** Convert MM-dd-yy → YYYY-MM-DD for APIs. */
export function mmDdYyToIso(s: string): string {
  const d = parseMmDdYyToDate(s);
  if (!d) return "";
  return format(d, API_YYYY_MM_DD);
}

/** @deprecated Use mmDdYyToIso */
export const mmDdYyyyToIso = mmDdYyToIso;

const MDY_YY = /^(\d{2})-(\d{2})-(\d{2})$/;
const ISO_DATE_PREFIX = /^(\d{4})-(\d{2})-(\d{2})(?:T|\s|$)/;

/**
 * Normalize profile/API values (YYYY-MM-DD) to MM-dd-yy for the form.
 * Leaves a valid MM-dd-yy string unchanged.
 */
export function formatDobAsMmDdYy(raw: string | null | undefined): string {
  if (raw == null || typeof raw !== "string") return "";
  const t = raw.trim();
  if (!t) return "";

  if (MDY_YY.test(t) && parseMmDdYyToDate(t)) return t;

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
      return format(d, MM_DD_YY);
    }
  }

  const parsed = new Date(t);
  if (Number.isNaN(parsed.getTime())) return t;
  return format(parsed, MM_DD_YY);
}

/** @deprecated Use formatDobAsMmDdYy */
export const formatDobAsMmDdYyyy = formatDobAsMmDdYy;
