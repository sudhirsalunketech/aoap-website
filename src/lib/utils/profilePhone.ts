import { COUNTRIES } from "@/lib/constants/countryCode";

/** Longest dial code first so +91 wins over +9-style ambiguity on numbers like +9198…. */
const DIAL_CODES_DESC = [...new Set(COUNTRIES.map((c) => c.code))].sort(
  (a, b) => b.length - a.length
);

/**
 * Split stored E.164-style profile.mobile into country dial code + national digits
 * for checkout (matches PhoneField country list).
 */
export function splitProfileMobile(mobile: string | null | undefined): {
  countryCode: string;
  nationalNumber: string;
} {
  if (!mobile?.trim()) {
    return { countryCode: "+1", nationalNumber: "" };
  }
  const m = mobile.trim();
  if (!m.startsWith("+")) {
    return { countryCode: "+1", nationalNumber: m.replace(/\D/g, "") };
  }
  for (const code of DIAL_CODES_DESC) {
    if (m.startsWith(code)) {
      return {
        countryCode: code,
        nationalNumber: m.slice(code.length).replace(/\D/g, ""),
      };
    }
  }
  return { countryCode: "+1", nationalNumber: m.slice(1).replace(/\D/g, "") };
}
