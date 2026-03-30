import { parseMmDdYyyyToDate } from "@/lib/constants/dobFormat";
import { z } from "zod";

const MIN_AGE = 18;
// 1. Define the Zod Schema
export const checkoutSchema = z.object({
  // --- Personal Details ---
  firstName: z.string().min(1, "First Name is required."),

  lastName: z.string().min(1, "Last Name is required."),

  email: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),

  countryCode: z.string().min(1, "Select country code."),

  phone: z
    .string()
    .min(10, "A valid phone number is required.")
    .max(15, "Phone number is too long."),

  dob: z
    .string()
    .min(1, "Date of birth is required.")
    .refine(
      (val) => parseMmDdYyyyToDate(val) !== null,
      "Please enter date as MM-DD-YYYY."
    )
    .refine((val) => {
      const dob = parseMmDdYyyyToDate(val);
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
    }, `Must be at least ${MIN_AGE} years old to proceed.`),

  // --- Address Details ---
  address1: z.string().min(5, "Address Line 1 is required."),

  address2: z.string().optional(), // Address Line 2 is typically optional

  city: z.string().min(1, "City is required."),

  // Note: Mapped from 'state' in your config
  stateProvince: z.string().min(1, "State/Province is required."),

  // Note: Mapped from 'zip' in your config
  postalCode: z.string().min(3, "A valid Postal/Zip Code is required."),

  country: z.string().min(1, "Country is required."),

  // --- Optional/Placeholder for future fields (e.g., Toggle) ---
  // isGuest: z.boolean().default(true),
});

// 2. Define the TypeScript Type for form values using Zod's inference
// This type is used in React Hook Form's useForm hook and InputFieldProps.
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
