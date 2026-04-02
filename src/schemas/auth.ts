// src/schemas/auth.ts
import { z } from "zod";
import {
  EMAIL_FORMAT_MESSAGE,
  isValidEmailIndustry,
} from "@/data/signUpPopupSchemas";

const today = new Date();
const minBirthDate = new Date();
minBirthDate.setFullYear(today.getFullYear() - 13);

export const RegisterFormSchema = z
  .object({
    firstName: z.string().min(1, "First Name is required"),
    lastName: z.string().min(1, "Last Name is required"),

    gender: z
      .string()
      .min(1, "Gender is required")
      .refine((val) => ["MALE", "FEMALE", "OTHER"].includes(val), {
        message: "Please select a valid Gender",
      }),

    dob: z.coerce
      .date()
      .refine((d) => !isNaN(d.getTime()), "Date of Birth is required")
      .refine((d) => d <= today, "Date cannot be in the future")
      .refine((d) => d <= minBirthDate, "You must be at least 13 years old"),

    mobile: z
      .string()
      .min(1, "Mobile is required")
      .regex(/^\+?[0-9\s\-()]{7,}$/, "Invalid Phone Number"),

    email: z
      .string()
      .refine(isValidEmailIndustry, { message: EMAIL_FORMAT_MESSAGE }),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    profilePic: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const LoginFormSchema = z.object({
  email: z
    .string()
    .refine(isValidEmailIndustry, { message: EMAIL_FORMAT_MESSAGE }),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
