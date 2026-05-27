import {
  ADDRESS_MAX_LENGTH,
  CITY_MAX_LENGTH,
  MIN_AGE,
  NAME_MAX_LENGTH,
  PHONE_NATIONAL_INPUT_MAX_LENGTH,
  POSTAL_CODE_MAX_LENGTH,
  POSTAL_CODE_MIN_LENGTH,
} from "@/components/checkout/data/checkoutFormData";
import { parseDobFormValue } from "@/lib/constants/dobFormat";
import { getRegionsForCountryName } from "@/lib/geo/checkoutStateOptions";
import {
  getCheckoutPhoneIso,
  isCheckoutPhoneValid,
} from "@/lib/phone/checkoutPhoneValidation";
import { z } from "zod";

const checkoutNameFieldSchema = (label: "First" | "Last") =>
  z
    .string()
    .min(1, `${label} Name is required.`)
    .max(
      NAME_MAX_LENGTH,
      `${label} Name must be at most ${NAME_MAX_LENGTH} characters.`
    )
    .regex(/^[A-Za-z\s-]+$/, `${label} Name can contain letters only.`);

export const loginSchema = z.object({
  loginEmail: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  loginPassword: z.string().min(1, "Password is required."),
});

export const checkoutSchema = z.object({
  firstName: checkoutNameFieldSchema("First"),
  lastName: checkoutNameFieldSchema("Last"),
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
        (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())
      ) {
        age--;
      }
      return age >= MIN_AGE;
    }, `Must be at least ${MIN_AGE} years old to proceed.`)
    .optional(),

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
    .max(CITY_MAX_LENGTH, `City must be at most ${CITY_MAX_LENGTH} characters.`)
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
});
