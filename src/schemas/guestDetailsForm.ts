import { z } from "zod";

const nameRegex = /^[A-Za-z][A-Za-z\s'-]*$/;

export const guestFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(60, "First name is too long")
    .regex(nameRegex, "Use only letters, spaces, apostrophes, and hyphens"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(60, "Last name is too long")
    .regex(nameRegex, "Use only letters, spaces, apostrophes, and hyphens"),
  guestType: z.enum(["adult", "child"]),
  phoneCode: z.string().min(1, "Country code is required"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .refine(
      (v) => {
        const digits = v.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15;
      },
      { message: "Enter a valid phone number (7–15 digits)" }
    ),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address")
    .max(120, "Email is too long"),
});

export type GuestFormSchemaIn = z.infer<typeof guestFormSchema>;

export type GuestFormFieldErrors = Partial<
  Record<keyof GuestFormSchemaIn, string>
>;

export function getGuestFormFieldErrors(
  error: z.ZodError<GuestFormSchemaIn>
): GuestFormFieldErrors {
  const fe = error.flatten().fieldErrors;
  return {
    firstName: fe.firstName?.[0],
    lastName: fe.lastName?.[0],
    guestType: fe.guestType?.[0],
    phoneCode: fe.phoneCode?.[0],
    phone: fe.phone?.[0],
    email: fe.email?.[0],
  };
}
