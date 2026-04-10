import { getAllDialCodesLongestFirst } from "@/lib/phone/phoneDialCountryOptions";
import parsePhoneNumberFromString from "libphonenumber-js";

/**
 * Split stored E.164-style profile.mobile into dial prefix, national digits, and ISO
 * (for libphonenumber + shared calling codes like +1).
 */
export function splitProfileMobile(mobile: string | null | undefined): {
  countryCode: string;
  nationalNumber: string;
  phoneCountryIso: string;
} {
  if (!mobile?.trim()) {
    return { countryCode: "+1", nationalNumber: "", phoneCountryIso: "US" };
  }
  const m = mobile.trim();
  if (m.startsWith("+")) {
    const parsed = parsePhoneNumberFromString(m);
    if (parsed?.country) {
      return {
        countryCode: `+${parsed.countryCallingCode}`,
        nationalNumber: String(parsed.nationalNumber),
        phoneCountryIso: parsed.country,
      };
    }
    for (const code of getAllDialCodesLongestFirst()) {
      if (m.startsWith(code)) {
        return {
          countryCode: code,
          nationalNumber: m.slice(code.length).replace(/\D/g, ""),
          phoneCountryIso: "US",
        };
      }
    }
    return {
      countryCode: "+1",
      nationalNumber: m.slice(1).replace(/\D/g, ""),
      phoneCountryIso: "US",
    };
  }
  return {
    countryCode: "+1",
    nationalNumber: m.replace(/\D/g, ""),
    phoneCountryIso: "US",
  };
}
