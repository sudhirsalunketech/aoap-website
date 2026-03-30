/**
 * Checkout DOB display format: MM-DD-YYYY (US-style, hyphen-separated).
 */

const MDY_DISPLAY = /^(\d{2})-(\d{2})-(\d{4})$/;
const ISO_DATE_PREFIX = /^(\d{4})-(\d{2})-(\d{2})(?:T|\s|$)/;

/** Parse MM-DD-YYYY into a local calendar Date, or null if invalid. */
export function parseMmDdYyyyToDate(s: string): Date | null {
  const m = MDY_DISPLAY.exec(s.trim());
  if (!m) return null;
  const month = Number(m[1]);
  const day = Number(m[2]);
  const year = Number(m[3]);
  if (month < 1 || month > 12) return null;
  const d = new Date(year, month - 1, day);
  if (
    d.getFullYear() !== year ||
    d.getMonth() !== month - 1 ||
    d.getDate() !== day
  ) {
    return null;
  }
  return d;
}

/** Convert MM-DD-YYYY → YYYY-MM-DD for APIs. */
export function mmDdYyyyToIso(s: string): string {
  const d = parseMmDdYyyyToDate(s);
  if (!d) return "";
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${mo}-${day}`;
}

/**
 * Normalize profile/API values (e.g. YYYY-MM-DD) to MM-DD-YYYY for the form.
 * Leaves a valid MM-DD-YYYY string unchanged.
 */
export function formatDobAsMmDdYyyy(raw: string | null | undefined): string {
  if (raw == null || typeof raw !== "string") return "";
  const t = raw.trim();
  if (!t) return "";

  if (MDY_DISPLAY.test(t) && parseMmDdYyyyToDate(t)) return t;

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
      return `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}-${year}`;
    }
  }

  const parsed = new Date(t);
  if (Number.isNaN(parsed.getTime())) return t;
  return `${String(parsed.getMonth() + 1).padStart(2, "0")}-${String(parsed.getDate()).padStart(2, "0")}-${parsed.getFullYear()}`;
}
