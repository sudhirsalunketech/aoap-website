import { getAllPhoneDialCountryOptions } from "@/lib/phone/phoneDialCountryOptions";
import type { CountryOption } from "@/components/checkout/types/checkoutFormTypes";

export const MIN_AGE = 18;
export const NAME_MAX_LENGTH = 40;
export const ADDRESS_MAX_LENGTH = 100;
export const CITY_MAX_LENGTH = 90;
export const POSTAL_CODE_MIN_LENGTH = 3;
export const POSTAL_CODE_MAX_LENGTH = 10;
/** National-digit input cap; validity is enforced with libphonenumber-js. */
export const PHONE_NATIONAL_INPUT_MAX_LENGTH = 20;
export const VALIDATION_DELAY_MS = 900;

export function defaultCheckoutLoginCountry(): CountryOption {
  const list = getAllPhoneDialCountryOptions();
  return list.find((c) => c.short === "US") ?? list[0];
}
