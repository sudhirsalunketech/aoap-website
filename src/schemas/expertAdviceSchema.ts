import type {
  UseFormClearErrors,
  UseFormGetValues,
  UseFormSetError,
  UseFormTrigger,
} from "react-hook-form";
import { z } from "zod";

import {
  EXPERT_ADVICE_FIELD_ORDER,
  EXPERT_ADVICE_FORM_DEFAULT_VALUES,
  EXPERT_ADVICE_MESSAGES,
  type ExpertAdviceFormField,
} from "@/constants/expertAdvice";
import { COMMON_LIMITS } from "./CommonSchema";

export function sanitizeExpertAdviceNameInput(raw: string): string {
  return raw.replace(/[^A-Za-z\s]/g, "");
}

export function formatExpertAdviceName(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function processExpertAdviceNameInput(raw: string): {
  value: string;
  hadInvalidChars: boolean;
} {
  const sanitized = sanitizeExpertAdviceNameInput(raw);
  return {
    value: formatExpertAdviceName(sanitized),
    hadInvalidChars: raw !== sanitized,
  };
}

const expertAdviceNameSchema = z
  .string()
  .transform(sanitizeExpertAdviceNameInput)
  .transform(formatExpertAdviceName)
  .pipe(
    z
      .string()
      .min(1, EXPERT_ADVICE_MESSAGES.nameRequired)
      .max(
        COMMON_LIMITS.NAME_MAX,
        `Name must be at most ${COMMON_LIMITS.NAME_MAX} characters`
      )
      .regex(/^[A-Za-z\s]+$/, EXPERT_ADVICE_MESSAGES.nameInvalid)
  );

const expertAdviceEmailSchema = z
  .string()
  .min(1, EXPERT_ADVICE_MESSAGES.emailRequired)
  .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
    message: EXPERT_ADVICE_MESSAGES.email,
  });

const expertAdvicePhoneSchema = z
  .string()
  .transform((val) => val.replace(/\D/g, ""))
  .refine(
    (value) =>
      value === "" ||
      (/^\d+$/.test(value) &&
        value.length >= COMMON_LIMITS.PHONE_MIN &&
        value.length <= COMMON_LIMITS.PHONE_MAX),
    {
      message: EXPERT_ADVICE_MESSAGES.phone,
    }
  );

export const expertAdviceSchema = z.object({
  groupSize: z.string().min(1, EXPERT_ADVICE_MESSAGES.requiredField),
  tripType: z.string().min(1, EXPERT_ADVICE_MESSAGES.requiredField),
  experienceLevel: z.string().min(1, EXPERT_ADVICE_MESSAGES.requiredField),
  priority: z.string().min(1, EXPERT_ADVICE_MESSAGES.requiredField),
  name: expertAdviceNameSchema,
  email: expertAdviceEmailSchema,
  phone: expertAdvicePhoneSchema,
  smsConsent: z.boolean().refine((value) => value === true, {
    message: EXPERT_ADVICE_MESSAGES.smsConsent,
  }),
  privacyConsent: z.boolean().refine((value) => value === true, {
    message: EXPERT_ADVICE_MESSAGES.privacyConsent,
  }),
});

export type ExpertAdviceFormData = z.infer<typeof expertAdviceSchema>;

export const ExpertAdviceFormDefaultValues = EXPERT_ADVICE_FORM_DEFAULT_VALUES;

export {
  EXPERT_ADVICE_FIELD_ORDER,
  EXPERT_ADVICE_MESSAGES,
  type ExpertAdviceFormField,
};

export async function validateExpertAdviceFormSequentially(
  trigger: UseFormTrigger<ExpertAdviceFormData>,
  getValues: UseFormGetValues<ExpertAdviceFormData>,
  setError: UseFormSetError<ExpertAdviceFormData>,
  clearErrors: UseFormClearErrors<ExpertAdviceFormData>
): Promise<
  { isValid: true } | { isValid: false; field: ExpertAdviceFormField }
> {
  clearErrors();

  for (const field of EXPERT_ADVICE_FIELD_ORDER) {
    if (field === "email") {
      const isEmailValid = await trigger("email");
      if (!isEmailValid) return { isValid: false, field: "email" };

      continue;
    }

    if (field === "phone") {
      const { phone } = getValues();

      if (phone.trim()) {
        const isPhoneValid = await trigger("phone");
        if (!isPhoneValid) return { isValid: false, field: "phone" };
      }

      continue;
    }

    const isValid = await trigger(field);
    if (!isValid) return { isValid: false, field };
  }

  return { isValid: true };
}
