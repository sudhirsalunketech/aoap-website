import { z } from "zod";

import { EMAIL_REGEX, LIMITS, NAME_REGEX } from "@/schemas/proposalSchema";

/**
 * Contact page “Drop Us a Line”.
 * Uses the same limits and patterns as `validateProposalForm` in `proposalSchema.ts`
 * (single source for LIMITS / NAME_REGEX / EMAIL_REGEX).
 */
export const contactInteractiveFormSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(
      LIMITS.NAME_MAX,
      `First name must be ${LIMITS.NAME_MAX} characters or less`
    )
    .regex(
      NAME_REGEX,
      "No special characters allowed. Only letters, spaces, and hyphens."
    ),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(
      LIMITS.NAME_MAX,
      `Last name must be ${LIMITS.NAME_MAX} characters or less`
    )
    .regex(
      NAME_REGEX,
      "No special characters allowed. Only letters, spaces, and hyphens."
    ),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d+$/, "Only numbers are allowed")
    .min(
      LIMITS.PHONE_MIN,
      `Phone number must be at least ${LIMITS.PHONE_MIN} digits`
    )
    .max(
      LIMITS.PHONE_MAX,
      `Phone number must be at most ${LIMITS.PHONE_MAX} digits`
    ),
  email: z
    .string()
    .min(1, "Email address is required")
    .max(
      LIMITS.EMAIL_MAX,
      `Email must be ${LIMITS.EMAIL_MAX} characters or less`
    )
    .regex(EMAIL_REGEX, "Please enter a valid email address"),
  message: z
    .string()
    .min(
      LIMITS.DESCRIPTION_MIN,
      `Please provide at least ${LIMITS.DESCRIPTION_MIN} characters`
    )
    .max(
      LIMITS.DESCRIPTION_MAX,
      `Description must be ${LIMITS.DESCRIPTION_MAX} characters or less`
    ),
  agreeSms: z.boolean(),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Privacy Policy and Terms & Conditions",
  }),
  referralSource: z.string(),
  reasonForVisit: z.string(),
});

export type ContactInteractiveFormValues = z.infer<
  typeof contactInteractiveFormSchema
>;

export const contactInteractiveFormDefaultValues: ContactInteractiveFormValues =
  {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
    agreeSms: false,
    agreeTerms: false,
    referralSource: "",
    reasonForVisit: "",
  };
