import {
  PASSWORD_MIN_LENGTH,
  PASSWORD_NUMBER_REGEX,
  PASSWORD_SPECIAL_CHAR_REGEX,
  PASSWORD_UPPERCASE_REGEX,
} from "@/data/signUpPopupSchemas";

import type { PasswordValidationStatus } from "@/types/password";

export const PASSWORD_VALIDATION_RULES = [
  {
    key: "hasMinLength" as const,
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
  },
  {
    key: "hasUppercase" as const,
    label: "At least an uppercase letter",
  },
  {
    key: "hasNumber" as const,
    label: "At least a number",
  },
  {
    key: "hasSpecialChar" as const,
    label: "At least a special character",
  },
];

export const getPasswordValidationStatus = (
  password: string
): PasswordValidationStatus => ({
  hasMinLength: password.length >= PASSWORD_MIN_LENGTH,
  hasUppercase: PASSWORD_UPPERCASE_REGEX.test(password),
  hasNumber: PASSWORD_NUMBER_REGEX.test(password),
  hasSpecialChar: PASSWORD_SPECIAL_CHAR_REGEX.test(password),
});
