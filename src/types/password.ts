export type { SecurityPasswordFormData as SecurityPasswordValues } from "@/schemas/profile";

export type PasswordValidationStatus = {
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasSpecialChar: boolean;
};
