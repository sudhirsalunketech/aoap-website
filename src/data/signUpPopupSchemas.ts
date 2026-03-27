import { isValid, parseISO, startOfToday, subYears } from "date-fns";
import { z } from "zod";

const NAME_REGEX = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
const PHONE_DIGITS_REGEX = /^\d+$/;
const PASSWORD_UPPERCASE_REGEX = /[A-Z]/;
const PASSWORD_LOWERCASE_REGEX = /[a-z]/;
const PASSWORD_NUMBER_REGEX = /[0-9]/;
const PASSWORD_SPECIAL_CHAR_REGEX = /[^a-zA-Z0-9]/;

export const normalizeEmail = (value: string) => value.trim().toLowerCase();
export const normalizePhoneDigits = (value: string) =>
  value.replace(/\D/g, "").slice(0, 10);
export const normalizeLettersOnly = (value: string) =>
  value
    .replace(/[^A-Za-z\s]/g, "")
    .replace(/\s+/g, " ")
    .trimStart();
export const normalizeNameWithInitialCaps = (value: string) =>
  normalizeLettersOnly(value)
    .toLowerCase()
    .replace(/\b[a-z]/g, (char) => char.toUpperCase());

const nameFieldSchema = (label: "First" | "Last") =>
  z
    .string()
    .trim()
    .min(1, `${label} name is required`)
    .max(50, `${label} name must be at most 50 characters`)
    .regex(NAME_REGEX, `${label} name can only contain letters and spaces`);

const emailFieldSchema = z
  .string()
  .trim()
  .min(1, "Email address is required")
  .max(254, "Email address must be at most 254 characters")
  .email("Please enter a valid email address")
  .transform(normalizeEmail);

const phoneFieldSchema = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .regex(PHONE_DIGITS_REGEX, "Phone number must contain only digits")
  .min(10, "Phone number must be 10 digits")
  .max(10, "Phone number must be 10 digits");

const dobFieldSchema = z
  .string()
  .trim()
  .optional()
  .refine((value) => !value || isValid(parseISO(value)), {
    message: "Please select a valid date of birth",
  })
  .refine((value) => !value || parseISO(value) <= startOfToday(), {
    message: "Date of birth cannot be in the future",
  })
  .refine(
    (value) => !value || parseISO(value) <= subYears(startOfToday(), 18),
    {
      message: "You must be at least 18 years old",
    }
  );

const passwordFieldSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must be at most 128 characters")
  .regex(PASSWORD_UPPERCASE_REGEX, "Must contain at least one uppercase letter")
  .regex(PASSWORD_LOWERCASE_REGEX, "Must contain at least one lowercase letter")
  .regex(PASSWORD_NUMBER_REGEX, "Must contain at least one number")
  .regex(
    PASSWORD_SPECIAL_CHAR_REGEX,
    "Must contain at least one special character"
  )
  .refine((value) => !/\s/.test(value), {
    message: "Password cannot contain spaces",
  });

export const signUpSchema = z
  .object({
    firstName: nameFieldSchema("First"),
    lastName: nameFieldSchema("Last"),
    phoneNumber: phoneFieldSchema,
    email: emailFieldSchema,
    dob: dobFieldSchema,
    password: passwordFieldSchema,
    confirmPassword: z
      .string()
      .min(1, "Please confirm your password")
      .max(128, "Confirm password must be at most 128 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  loginEmail: emailFieldSchema,
  loginPassword: z
    .string()
    .min(1, "Password is required")
    .max(128, "Password must be at most 128 characters")
    .refine((value) => value.trim().length > 0, {
      message: "Password is required",
    }),
});

export type SignUpFormData = z.infer<typeof signUpSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
