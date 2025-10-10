// src/schemas/auth.ts
import { z } from "zod";

const today = new Date();
const minBirthDate = new Date();
minBirthDate.setFullYear(today.getFullYear() - 13);

export const RegisterFormSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),

    // @ts-expect-error: zodResolver type mismatch with RegisterFormSchema, but works as intended
    gender: z.enum(["MALE", "FEMALE", "OTHER"], {
      required_error: "Gender is required",
    }),

    dob: z.coerce
      .date()
      .refine((d) => !isNaN(d.getTime()), "Invalid date")
      .max(today, "Invalid date")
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
