import { Country } from "country-state-city";

/** One row per country for the phone dial-code picker (ISO + display name + E.164 prefix). */
export type PhoneDialCountryOption = {
  name: string;
  code: string;
  short: string;
};

let cached: PhoneDialCountryOption[] | null = null;

/**
 * All countries from the ISO dataset with a calling code, sorted by name.
 * `short` is ISO 3166-1 alpha-2 (used with libphonenumber-js).
 */
export function getAllPhoneDialCountryOptions(): PhoneDialCountryOption[] {
  if (cached) return cached;
  const digits = (s: string) => s.replace(/\D/g, "");
  const rows = Country.getAllCountries()
    .filter((c) => c.isoCode && c.phonecode && digits(c.phonecode).length > 0)
    .map((c) => ({
      name: c.name,
      code: `+${digits(c.phonecode)}`,
      short: c.isoCode,
    }))
    .sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
    );
  cached = rows;
  return rows;
}

/** Unique dial prefixes, longest first (for parsing `+` numbers without lib parse). */
export function getAllDialCodesLongestFirst(): string[] {
  return [...new Set(getAllPhoneDialCountryOptions().map((o) => o.code))].sort(
    (a, b) => b.length - a.length
  );
}

const NANP_DIAL_CODE = "+1";
const DEFAULT_NANP_ISO = "US";

/** Normalize dial codes to E.164 prefix form (e.g. `1` → `+1`). */
export function normalizeDialCode(code: string): string {
  const trimmed = code.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("+")) {
    const digits = trimmed.slice(1).replace(/\D/g, "");
    return digits ? `+${digits}` : "";
  }
  const digits = trimmed.replace(/\D/g, "");
  return digits ? `+${digits}` : "";
}

/**
 * Resolve a unique country row when several share the same dial code (+1, +44, …).
 * Prefer `countryShort` (ISO), then `countryName`, then NANP → US for `+1`.
 */
export function resolvePhoneCountryOption(
  options: PhoneDialCountryOption[],
  dialCode: string,
  countryShort?: string | null,
  countryName?: string | null
): PhoneDialCountryOption | undefined {
  if (!options.length) return undefined;

  const normalizedDial = normalizeDialCode(dialCode);
  const short = countryShort?.trim().toUpperCase();
  const name = countryName?.trim().toLowerCase();

  if (short) {
    const byShort = options.find(
      (o) =>
        normalizeDialCode(o.code) === normalizedDial &&
        o.short.toUpperCase() === short
    );
    if (byShort) return byShort;
  }

  if (name) {
    const byName = options.find(
      (o) =>
        normalizeDialCode(o.code) === normalizedDial &&
        o.name.trim().toLowerCase() === name
    );
    if (byName) return byName;
  }

  if (!normalizedDial) {
    return options.find((o) => o.short === DEFAULT_NANP_ISO) ?? options[0];
  }

  const dialMatches = options.filter(
    (o) => normalizeDialCode(o.code) === normalizedDial
  );
  if (dialMatches.length === 0) {
    return options.find((o) => o.short === DEFAULT_NANP_ISO) ?? options[0];
  }
  if (dialMatches.length === 1) return dialMatches[0];

  if (normalizedDial === NANP_DIAL_CODE) {
    return (
      dialMatches.find((o) => o.short === DEFAULT_NANP_ISO) ?? dialMatches[0]
    );
  }

  return dialMatches[0];
}

export function isSamePhoneCountryOption(
  a: PhoneDialCountryOption,
  b: PhoneDialCountryOption
): boolean {
  return a.code === b.code && a.short === b.short;
}
