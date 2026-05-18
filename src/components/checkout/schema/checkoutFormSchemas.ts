import { getRegionsForCountryName } from "@/lib/geo/checkoutStateOptions";
import { parseDobFormValue } from "@/lib/constants/dobFormat";
import {
  getCheckoutPhoneIso,
  isCheckoutPhoneValid,
} from "@/lib/phone/checkoutPhoneValidation";
import {
  ADDRESS_MAX_LENGTH,
  CITY_MAX_LENGTH,
  MIN_AGE,
  NAME_MAX_LENGTH,
  PHONE_NATIONAL_INPUT_MAX_LENGTH,
  POSTAL_CODE_MAX_LENGTH,
  POSTAL_CODE_MIN_LENGTH,
} from "@/components/checkout/data/checkoutFormData";
import { z } from "zod";

export const loginSchema = z.object({
  loginEmail: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  loginPassword: z.string().min(1, "Password is required."),
});

export const checkoutSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "First Name is required.")
      .max(
        NAME_MAX_LENGTH,
        `First Name must be at most ${NAME_MAX_LENGTH} characters.`
      )
      .regex(/^[A-Za-z\s-]+$/, "First Name can contain letters only."),
    lastName: z
      .string()
      .min(1, "Last Name is required.")
      .max(
        NAME_MAX_LENGTH,
        `Last Name must be at most ${NAME_MAX_LENGTH} characters.`
      )
      .regex(/^[A-Za-z\s-]+$/, "Last Name can contain letters only."),
    email: z
      .string()
      .min(1, "Email is required.")
      .email("Please enter a valid email address."),
    countryCode: z.string().min(1, "Select country code."),
    phoneCountryIso: z.string().min(2, "Select country code."),
    phone: z
      .string()
      .min(1, "Phone number is required.")
      .regex(/^\d+$/, "Phone number can contain numbers only.")
      .max(PHONE_NATIONAL_INPUT_MAX_LENGTH, "Phone number is too long."),
    dob: z
      .string()
      .min(1, "Date of birth is required.")
      .refine(
        (val) => !val || val === "" || parseDobFormValue(val) !== null,
        "Please enter a valid date of birth."
      )
      .refine((val) => {
        if (!val || val === "") return true;
        const dob = parseDobFormValue(val);
        if (!dob) return false;
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        if (
          today.getMonth() < dob.getMonth() ||
          (today.getMonth() === dob.getMonth() &&
            today.getDate() < dob.getDate())
        ) {
          age--;
        }
        return age >= MIN_AGE;
      }, `Must be at least ${MIN_AGE} years old to proceed.`),
    address1: z
      .string()
      .min(5, "Address Line 1 is required.")
      .max(
        ADDRESS_MAX_LENGTH,
        `Address Line 1 must be at most ${ADDRESS_MAX_LENGTH} characters.`
      ),
    address2: z
      .string()
      .max(
        ADDRESS_MAX_LENGTH,
        `Address Line 2 must be at most ${ADDRESS_MAX_LENGTH} characters.`
      )
      .optional(),
    city: z
      .string()
      .min(1, "City is required.")
      .max(
        CITY_MAX_LENGTH,
        `City must be at most ${CITY_MAX_LENGTH} characters.`
      )
      .regex(/^[A-Za-z\s]+$/, "City can contain letters and spaces only."),
    stateProvince: z.string().min(1, "State/Province is required."),
    postalCode: z
      .string()
      .min(
        POSTAL_CODE_MIN_LENGTH,
        `Postal/Zip Code must be at least ${POSTAL_CODE_MIN_LENGTH} characters.`
      )
      .max(
        POSTAL_CODE_MAX_LENGTH,
        `Postal/Zip Code must be at most ${POSTAL_CODE_MAX_LENGTH} characters.`
      )
      .regex(
        /^[A-Za-z0-9\- ]+$/,
        "Postal/Zip Code can contain letters, numbers, spaces and hyphens only."
      ),
    country: z.string().min(1, "Country is required."),
  })
  .superRefine((data, ctx) => {
    const iso = getCheckoutPhoneIso(data.countryCode, data.phoneCountryIso);
    if (!iso) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Select your country code from the list.",
        path: ["phoneCountryIso"],
      });
    } else if (
      !isCheckoutPhoneValid(data.countryCode, data.phone, data.phoneCountryIso)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid phone number for the selected country.",
        path: ["phone"],
      });
    }

    const regions = getRegionsForCountryName(data.country);
    if (!regions || regions.length === 0) return;
    const state = data.stateProvince.trim();
    if (!state || !regions.includes(state)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Please select a valid state or region for the selected country.",
        path: ["stateProvince"],
      });
    }
  });
