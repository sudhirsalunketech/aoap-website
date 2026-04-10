import {
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";

/**
 * Resolves ISO for validation. Prefer `phoneCountryIso` from the picker (required for
 * shared calling codes like +1); otherwise accept any supported ISO string.
 */
export function getCheckoutPhoneIso(
  dialCode: string,
  phoneCountryIso?: string | null
): CountryCode | undefined {
  const iso = phoneCountryIso?.trim().toUpperCase();
  if (iso && isSupportedCountry(iso)) {
    return iso;
  }
  return undefined;
}

export function isCheckoutPhoneValid(
  dialCode: string,
  nationalDigits: string,
  phoneCountryIso?: string | null
): boolean {
  const iso = getCheckoutPhoneIso(dialCode, phoneCountryIso);
  if (!iso) return false;
  const raw = nationalDigits.replace(/\D/g, "");
  if (!raw) return false;
  const parsed = parsePhoneNumberFromString(raw, iso);
  return Boolean(parsed?.isValid());
}

/**
 * Validates national digits for the selected dial code; returns canonical national
 * number (no country code) for building `+dial` payloads.
 */
export function parseCheckoutNationalNumber(
  dialCode: string,
  raw: string,
  phoneCountryIso?: string | null
): { nationalNumber: string } | null {
  const iso = getCheckoutPhoneIso(dialCode, phoneCountryIso);
  if (!iso) return null;
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  const parsed = parsePhoneNumberFromString(digits, iso);
  if (!parsed?.isValid()) return null;
  return { nationalNumber: String(parsed.nationalNumber) };
}

export function validateCheckoutLoginPhone(
  dialCode: string,
  raw: string,
  phoneCountryIso?: string | null
): { value: string | null; error: string } {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return { value: null, error: "Phone number is required." };
  const iso = getCheckoutPhoneIso(dialCode, phoneCountryIso);
  if (!iso) return { value: null, error: "Select a valid country code." };
  const parsed = parsePhoneNumberFromString(digits, iso);
  if (!parsed?.isValid()) {
    return { value: null, error: "A valid phone number is required." };
  }
  return { value: String(parsed.nationalNumber), error: "" };
}
