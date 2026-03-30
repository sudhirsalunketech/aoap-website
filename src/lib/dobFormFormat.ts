import { format, isValid, parse, parseISO, startOfToday } from "date-fns";

/** Earliest selectable year in shared DOB / form date pickers */
export const FORM_DATE_PICKER_EARLIEST_YEAR = 1920;

/** Year used only for month-name labels (leap-year safe for February) */
export const FORM_DATE_PICKER_MONTH_LABEL_REFERENCE_YEAR = 2020;

/** date-fns pattern: DOB shown in FormDatePicker and stored in form state (API uses yyyy-MM-dd) */
export const FORM_DOB_DISPLAY_DATE_FNS = "MM-dd-yyyy";

const API_DOB_DATE_FNS = "yyyy-MM-dd";
/** Legacy display before MM-dd-yyyy (still accepted when parsing saved values). */
const LEGACY_DOB_DISPLAY_DD_MM_YY = "dd-MM-yy";
const LEGACY_DOB_DISPLAY_DD_MM_YYYY = "dd-MM-yyyy";

/**
 * Parse a DOB string from form state (MM-dd-yyyy), legacy display (dd-MM-yy), or API/profile (yyyy-MM-dd).
 */
export function parseDobFormValue(value: string): Date | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  let d = parse(trimmed, FORM_DOB_DISPLAY_DATE_FNS, startOfToday());
  if (isValid(d)) return d;

  d = parse(trimmed, LEGACY_DOB_DISPLAY_DD_MM_YYYY, startOfToday());
  if (isValid(d)) return d;

  d = parse(trimmed, LEGACY_DOB_DISPLAY_DD_MM_YY, startOfToday());
  if (isValid(d)) return d;

  d = parse(
    trimmed,
    API_DOB_DATE_FNS,
    new Date(FORM_DATE_PICKER_EARLIEST_YEAR, 0, 1)
  );
  if (isValid(d)) return d;

  const fromIso = parseISO(trimmed);
  return isValid(fromIso) ? fromIso : null;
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

/** Form MM-dd-yyyy (or legacy parseable string) → API yyyy-MM-dd */
export function dobFormValueToApiIso(formValue: string): string | null {
  const d = parseDobFormValue(formValue);
  if (!d || !isValid(d)) return null;
  return format(d, API_DOB_DATE_FNS);
}
