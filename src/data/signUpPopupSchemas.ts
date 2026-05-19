import { parseDobFormValue } from "@/lib/constants/dobFormat";
import { startOfToday, subYears } from "date-fns";
import { z } from "zod";

/** SignUpPopup register/login email format (local + domain + TLD). */
const SIGNUP_POPUP_EMAIL_REGEX =
  /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]+)@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/;

export const SIGNUP_POPUP_EMAIL_MAX_LENGTH = 254;

/** Shown when the user types characters not allowed in the SignUpPopup email field. */
export const SIGNUP_POPUP_EMAIL_INVALID_CHARS_MESSAGE =
  "Email can only contain letters, numbers, and @ . _ ' + -";

/** Strip characters not allowed for SignUpPopup email input (no spaces). */
export function normalizeSignUpPopupEmailInput(value: string): string {
  return value.replace(/[^a-zA-Z0-9@._'+-]/g, "");
}

/**
 * Validates email for SignUpPopup (and shared auth schemas that reuse it).
 * Returns `true` if valid, otherwise an error string for Zod / RHF `validate`.
 */
export function validateSignUpPopupEmail(value: string): true | string {
  if (!value) {
    return "Email address is required";
  }
  if (value.length > SIGNUP_POPUP_EMAIL_MAX_LENGTH) {
    return `Email must be ${SIGNUP_POPUP_EMAIL_MAX_LENGTH} characters or less`;
  }
  if (!SIGNUP_POPUP_EMAIL_REGEX.test(value)) {
    return "Enter valid email address";
  }
  return true;
}

export const NAME_MAX_LENGTH = 50;
export const NAME_REGEX = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
export const PHONE_DIGITS_REGEX = /^\d+$/;
export const PASSWORD_UPPERCASE_REGEX = /[A-Z]/;
export const PASSWORD_LOWERCASE_REGEX = /[a-z]/;
export const PASSWORD_NUMBER_REGEX = /[0-9]/;
export const PASSWORD_SPECIAL_CHAR_REGEX = /[^a-zA-Z0-9]/;
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 15;

export const normalizeEmail = (value: string) => value.trim().toLowerCase();
export const normalizePhoneDigits = (value: string) =>
  value.replace(/\D/g, "").slice(0, 10);
export const normalizeLettersOnly = (value: string) =>
  value
    .replace(/[^A-Za-z\s]/g, "")
    .replace(/\s+/g, " ")
    .trimStart()
    .slice(0, 50);
export const normalizeNameWithInitialCaps = (value: string) =>
  normalizeLettersOnly(value)
    .toLowerCase()
    .replace(/\b[a-z]/g, (char) => char.toUpperCase());

export const nameFieldSchema = (label: "First" | "Last") =>
  z
    .string()
    .trim()
    .min(1, `${label} Name is required`)
    .max(50, `${label} Name must be at most 50 characters`)
    .regex(NAME_REGEX, `${label} Name can only contain letters and spaces`);

export const emailFieldSchema = z
  .string()
  .superRefine((val, ctx) => {
    const r = validateSignUpPopupEmail(val);
    if (r !== true) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: r });
    }
  })
  .transform(normalizeEmail);

export const phoneFieldSchema = z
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

/** Same rules as signup `password` (see `passwordFieldSchema`). */
export function isSignUpPasswordValid(password: string): boolean {
  return passwordFieldSchema.safeParse(password).success;
}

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
