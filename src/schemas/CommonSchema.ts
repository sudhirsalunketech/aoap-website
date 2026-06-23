import { NAME_MAX_LENGTH } from "@/data/checkoutFormData";
import z from "zod";

export const COMMON_LIMITS = {
  NAME_MAX: 50,
  EMAIL_MAX: 100,
  DESCRIPTION_MIN: 20,
  DESCRIPTION_MAX: 280,
  PHONE_MIN: 10,
  PHONE_MAX: 15,
};

export const checkoutNameFieldSchema = (label: "First" | "Last") =>
  z
    .string()
    .min(1, `${label} Name is required.`)
    .max(
      NAME_MAX_LENGTH,
      `${label} Name must be at most ${NAME_MAX_LENGTH} characters.`
    )
    .regex(/^[A-Za-z\s-]+$/, `${label} Name can contain letters only.`);

export const emailFieldSchema = z
  .string()
  .min(1, "Email is required.")
  .email("Please enter a valid email address");

export const phoneSchema = z
  .string()
  .refine((value) => value === "" || /^\d{7,12}$/.test(value), {
    message: "Enter valid phone number (e.g. 1234567890)",
  });
