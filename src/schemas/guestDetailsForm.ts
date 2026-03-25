import {
  EMAIL_REGEX,
  LIMITS,
  NAME_REGEX,
} from "@/app/[locale]/group-booking/proposalSchema";
import { z } from "zod";

/** National number (digits only); length bounds allow common E.164 local lengths. */
const GUEST_PHONE_DIGITS_MIN = 7;
export const GUEST_PHONE_NATIONAL_MAX = 15;

/** Shown on invalid name input (schema + blocked-key feedback in the guest modal). */
export const GUEST_NAME_NO_SPECIAL_CHARS_MESSAGE =
  "No special characters are allowed. Only letters, spaces, and hyphens.";

export const guestFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(
      LIMITS.NAME_MAX,
      `First name must be ${LIMITS.NAME_MAX} characters or less`
    )
    .regex(NAME_REGEX, GUEST_NAME_NO_SPECIAL_CHARS_MESSAGE),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(
      LIMITS.NAME_MAX,
      `Last name must be ${LIMITS.NAME_MAX} characters or less`
    )
    .regex(NAME_REGEX, GUEST_NAME_NO_SPECIAL_CHARS_MESSAGE),
  guestType: z.enum(["adult", "child"]),
  phoneCode: z.string().min(1, "Country code is required"),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d+$/.test(v), {
      message: "Only numbers are allowed",
    })
    .refine(
      (v) =>
        v === "" ||
        (v.length >= GUEST_PHONE_DIGITS_MIN &&
          v.length <= GUEST_PHONE_NATIONAL_MAX),
      {
        message: `Phone number must be ${GUEST_PHONE_DIGITS_MIN}–${GUEST_PHONE_NATIONAL_MAX} digits`,
      }
    ),
  email: z
    .string()
    .trim()
    .max(
      LIMITS.EMAIL_MAX,
      `Email must be ${LIMITS.EMAIL_MAX} characters or less`
    )
    .refine((v) => v === "" || EMAIL_REGEX.test(v), {
      message: "Please enter a valid email address",
    }),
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

function getGuestFormErrors(form: GuestFormSchemaIn): GuestFormFieldErrors {
  const parsed = guestFormSchema.safeParse(form);
  if (parsed.success) return {};
  return getGuestFormFieldErrors(parsed.error);
}

/** Error message for a single field using current full form state (group-booking style). */
export function getGuestFormFieldError(
  field: keyof GuestFormSchemaIn,
  form: GuestFormSchemaIn
): string | undefined {
  return getGuestFormErrors(form)[field];
}
