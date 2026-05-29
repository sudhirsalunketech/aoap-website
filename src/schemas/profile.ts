// src/schemas/profile.ts
import { getRegionsForCountryName } from "@/lib/geo/checkoutStateOptions";
import { z } from "zod";
import { checkoutNameFieldSchema } from "./CommonSchema";

const ADDRESS_MAX_LENGTH = 100;
const CITY_MAX_LENGTH = 90;
const POSTAL_CODE_MIN_LENGTH = 3;
const POSTAL_CODE_MAX_LENGTH = 10;

const isAtLeast18YearsOld = (dob: string): boolean => {
  const parsed = Date.parse(dob);
  if (Number.isNaN(parsed)) return false;

  const birthDate = new Date(parsed);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }

  return age >= 18;
};

export const UpdateProfileSchema = z
  .object({
    firstName: checkoutNameFieldSchema("First"),
    lastName: checkoutNameFieldSchema("Last"),
    dob: z
      .string()
      .min(1, "Date of birth is required")
      .refine(isAtLeast18YearsOld, "You must be at least 18 years old"),
    profilePicUrl: z
      .string()
      .refine(
        (val) =>
          !val ||
          val === "" ||
          val.startsWith("/") ||
          val.startsWith("blob:") ||
          z.string().url().safeParse(val).success,
        "Invalid profile picture URL"
      )
      .optional(),
    addressLine1: z
      .string()
      .min(5, "Address line 1 is required")
      .max(
        ADDRESS_MAX_LENGTH,
        `Address line 1 must be at most ${ADDRESS_MAX_LENGTH} characters`
      )
      .regex(/^[A-Za-z0-9\s,.'#/\-]+$/, "Special characters are not allowed"),
    addressLine2: z
      .string()
      .max(
        ADDRESS_MAX_LENGTH,
        `Address line 2 must be at most ${ADDRESS_MAX_LENGTH} characters`
      )
      .regex(/^$|^[A-Za-z0-9\s,.'#/\-]+$/, "Special characters are not allowed")
      .optional(),
    city: z
      .string()
      .min(1, "City is required")
      .max(
        CITY_MAX_LENGTH,
        `City must be at most ${CITY_MAX_LENGTH} characters`
      )
      .regex(/^[A-Za-z\s]+$/, "Special characters are not allowed"),
    state: z.string().optional(),
    country: z.string().min(1, "Country is required"),
    postalCode: z
      .string()
      .min(
        POSTAL_CODE_MIN_LENGTH,
        `Postal code must be at least ${POSTAL_CODE_MIN_LENGTH} characters`
      )
      .max(
        POSTAL_CODE_MAX_LENGTH,
        `Postal code must be at most ${POSTAL_CODE_MAX_LENGTH} characters`
      )
      .regex(
        /^[A-Za-z0-9\- ]+$/,
        "Only letters, numbers, spaces and hyphens are allowed"
      ),
  })
  .superRefine((data, ctx) => {
    const regions = getRegionsForCountryName(data.country);
    const state = data.state?.trim() ?? "";
    if (!regions?.length) {
      if (!state) {
        ctx.addIssue({
          code: "custom",
          message: "State/Region is required.",
          path: ["state"],
        });
      }
      return;
    }
    if (!state) {
      ctx.addIssue({
        code: "custom",
        message: "State/Region is required.",
        path: ["state"],
      });
      return;
    }
    if (!regions.includes(state)) {
      ctx.addIssue({
        code: "custom",
        message:
          "Please select a valid state or region for the selected country.",
        path: ["state"],
      });
    }
  });
