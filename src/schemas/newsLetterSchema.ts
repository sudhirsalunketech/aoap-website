import type { UseFormClearErrors, UseFormTrigger } from "react-hook-form";
import { z } from "zod";
import { COMMON_LIMITS } from "./CommonSchema";

export const NEWSLETTER_MESSAGES = {
  nameRequired: "Name is required",
  nameInvalid: "Name must contain letters only.",
  nameMaxLength: `Name must be at most ${COMMON_LIMITS.NAME_MAX} characters.`,
  emailRequired: "Email is required.",
  emailInvalid: "Please enter a valid email address.",
  privacyConsent: "Please accept the privacy policy and terms to proceed.",
} as const;

export const NEWSLETTER_FIELD_ORDER = [
  "name",
  "email",
  "privacyConsent",
] as const;

export type NewsletterFormField = (typeof NEWSLETTER_FIELD_ORDER)[number];

const newsletterNameSchema = z
  .string()
  .min(1, NEWSLETTER_MESSAGES.nameRequired)
  .max(COMMON_LIMITS.NAME_MAX, NEWSLETTER_MESSAGES.nameMaxLength)
  .regex(/^[A-Za-z\s-]+$/, NEWSLETTER_MESSAGES.nameInvalid);

const newsletterEmailSchema = z
  .string()
  .min(1, NEWSLETTER_MESSAGES.emailRequired)
  .email(NEWSLETTER_MESSAGES.emailInvalid);

export const newsletterSchema = z.object({
  name: newsletterNameSchema,
  email: newsletterEmailSchema,
  privacyConsent: z.boolean().refine((value) => value === true, {
    message: NEWSLETTER_MESSAGES.privacyConsent,
  }),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;

export async function validateNewsletterFormSequentially(
  trigger: UseFormTrigger<NewsletterFormData>,
  clearErrors: UseFormClearErrors<NewsletterFormData>
): Promise<boolean> {
  clearErrors();

  for (const field of NEWSLETTER_FIELD_ORDER) {
    const isValid = await trigger(field);
    if (!isValid) return false;
  }

  return true;
}
