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
