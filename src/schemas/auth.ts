// src/schemas/auth.ts
import { z } from "zod";

const today = new Date();
const minBirthDate = new Date();
minBirthDate.setFullYear(today.getFullYear() - 13);

export const RegisterFormSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),

    gender: z
      .string()
      .min(1, "Gender is required")
      .refine((val) => ["MALE", "FEMALE", "OTHER"].includes(val), {
        message: "Please select a valid gender",
      }),

    dob: z.coerce
      .date()
      .refine((d) => !isNaN(d.getTime()), "Date of birth is required")
      .refine((d) => d <= today, "Date cannot be in the future")
      .refine((d) => d <= minBirthDate, "You must be at least 13 years old"),

    mobile: z
      .string()
      .min(1, "Mobile is required")
      .regex(/^\+?[0-9\s\-()]{7,}$/, "Invalid phone number"),

    email: z.string().email("Invalid email address"),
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
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const UpdateProfileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  gender: z
    .string()
    .min(1, "Gender is required")
    .refine((val) => ["MALE", "FEMALE", "OTHER"].includes(val), {
      message: "Please select a valid gender",
    }),
  dob: z.string().min(1, "Date of birth is required"),
  profilePicUrl: z
    .string()
    .refine(
      (val) => !val || val === "" || z.string().url().safeParse(val).success,
      "Invalid profile picture URL"
    )
    .optional(),
  addressLine1: z.string().optional(),
  addressLine2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
});
