// src/schemas/profile.ts
import { z } from "zod";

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
