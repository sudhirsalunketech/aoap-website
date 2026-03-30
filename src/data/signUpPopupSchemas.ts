import { startOfToday, subYears } from "date-fns";
import { parseDobFormValue } from "@/lib/constants/dobFormat";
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
    .min(1, `${label} Name is required`)
    .max(50, `${label} Name must be at most 50 characters`)
    .regex(NAME_REGEX, `${label} Name can only contain letters and spaces`);

const emailFieldSchema = z
  .string()
  .trim()
  .min(1, "Email Address is required")
  .max(254, "Email Address must be at most 254 characters")
  .email("Please enter a valid Email Address")
  .transform(normalizeEmail);

const phoneFieldSchema = z
  .string()
  .trim()
  .min(1, "Phone Number is required")
  .regex(PHONE_DIGITS_REGEX, "Phone Number must contain only digits")
  .min(10, "Phone Number must be 10 digits")
  .max(10, "Phone Number must be 10 digits");

const dobFieldSchema = z
  .string()
  .trim()
  .optional()
  .refine((value) => !value || parseDobFormValue(value) !== null, {
    message: "Please select a valid Date of Birth",
  })
  .refine(
    (value) => {
      if (!value) return true;
      const d = parseDobFormValue(value);
      return !d || d <= startOfToday();
    },
    {
      message: "Date of Birth cannot be in the future",
    }
  )
  .refine(
    (value) => {
      if (!value) return true;
      const d = parseDobFormValue(value);
      return !d || d <= subYears(startOfToday(), 18);
    },
    {
      message: "You must be at least 18 years old",
    }
  );

const passwordFieldSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(15, "Password must be at most 15 characters")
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
      .min(1, "Please confirm your Password")
      .max(15, "Confirm Password must be at most 15 characters"),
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
    .max(15, "Password must be at most 15 characters")
    .refine((value) => value.trim().length > 0, {
      message: "Password is required",
    }),
});

export type SignUpFormData = z.infer<typeof signUpSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
