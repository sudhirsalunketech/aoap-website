import { format, isValid, parse } from "date-fns";

/** Earliest selectable year in shared DOB / form date pickers */
export const FORM_DATE_PICKER_EARLIEST_YEAR = 1920;

/** Year used only for month-name labels (leap-year safe for February) */
export const FORM_DATE_PICKER_MONTH_LABEL_REFERENCE_YEAR = 2020;

/**
 * Single DOB display pattern for FormDatePicker and form state (US-style, 2-digit year).
 * API/profile wire format remains yyyy-MM-dd — convert at boundaries only.
 */
export const FORM_DOB_DISPLAY_DATE_FNS = "MM-dd-yy";

const API_DOB_DATE_FNS = "yyyy-MM-dd";

/**
 * Parse form DOB value. Only accepts the display format MM-dd-yy.
 */
export function parseDobFormValue(value: string): Date | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  const d = parse(trimmed, FORM_DOB_DISPLAY_DATE_FNS, new Date());
  return isValid(d) ? d : null;
}

export function formatDobFormValue(date: Date): string {
  return format(date, FORM_DOB_DISPLAY_DATE_FNS);
}

/** Profile/API yyyy-MM-dd → form display MM-dd-yy */
export function apiIsoDobToFormDisplay(isoYYYYMMDD: string): string {
  const trimmed = isoYYYYMMDD?.trim();
  if (!trimmed) return "";
  const d = parse(trimmed, API_DOB_DATE_FNS, new Date());
  return isValid(d) ? format(d, FORM_DOB_DISPLAY_DATE_FNS) : "";
}

/** Form MM-dd-yy → API yyyy-MM-dd */
export function dobFormValueToApiIso(formValue: string): string | null {
  const d = parseDobFormValue(formValue);
  if (!d || !isValid(d)) return null;
  return format(d, API_DOB_DATE_FNS);
}
