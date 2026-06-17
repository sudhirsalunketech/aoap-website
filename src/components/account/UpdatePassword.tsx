"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm, type Control, type FieldValues } from "react-hook-form";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import NewPasswordInput from "@/components/common/form-fields/NewPasswordInput";
import PasswordInput from "@/components/common/form-fields/PasswordInput";

import styles from "./styles/YourDetailsView.module.scss";

import { PASSWORD_MAX_LENGTH } from "@/data/signUpPopupSchemas";
import { cn } from "@/lib/utils";
import {
  createSecurityPasswordSchema,
  type AddPasswordFormData,
  type ChangePasswordFormData,
  type SecurityPasswordFormData,
} from "@/schemas/profile";

interface UpdatePasswordProps {
  hasPassword: boolean;
  apiError?: string | null;
  onClearApiError?: () => void;
  onSubmit: (
    data: ChangePasswordFormData | AddPasswordFormData
  ) => void | Promise<void>;
}

const defaultValues: SecurityPasswordFormData = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const passwordInputClassNames = {
  formGroupClassName: styles.formField,
  labelClassName: styles.label,
  inputWrapperClassName: styles.passwordInputWrapper,
  inputClassName: cn(styles.input, styles.passwordInput),
};

const UpdatePassword = ({
  hasPassword,
  apiError,
  onClearApiError,
  onSubmit,
}: UpdatePasswordProps) => {
  const resolver = useMemo(
    () => zodResolver(createSecurityPasswordSchema(hasPassword)),
    [hasPassword]
  );

  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SecurityPasswordFormData>({
    resolver,
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const formError =
    errors.currentPassword?.message ??
    errors.newPassword?.message ??
    errors.confirmPassword?.message;

  const clearErrorsOnChange = () => {
    onClearApiError?.();
    clearErrors();
  };

  return (
    <form
      className={cn(styles.formContainer, styles.securityEditContainer)}
      onSubmit={handleSubmit((values) =>
        onSubmit(
          hasPassword
            ? {
                currentPassword: values.currentPassword,
                newPassword: values.newPassword,
              }
            : {
                newPassword: values.newPassword,
                confirmPassword: values.confirmPassword,
              }
        )
      )}
      noValidate
    >
      {hasPassword ? (
        <>
          <PasswordInput
            label="Current Password"
            required
            autoComplete="current-password"
            maxLength={PASSWORD_MAX_LENGTH}
            {...passwordInputClassNames}
            {...register("currentPassword", {
              onChange: clearErrorsOnChange,
            })}
          />
          <NewPasswordInput
            label="New Password"
            required
            maxLength={PASSWORD_MAX_LENGTH}
            control={control}
            {...passwordInputClassNames}
            {...register("newPassword", {
              onChange: clearErrorsOnChange,
            })}
          />
        </>
      ) : (
        <>
          <NewPasswordInput
            label="Password"
            required
            maxLength={PASSWORD_MAX_LENGTH}
            control={control}
            {...passwordInputClassNames}
            {...register("newPassword", {
              onChange: clearErrorsOnChange,
            })}
          />
          <PasswordInput
            label="Confirm Password"
            required
            autoComplete="new-password"
            maxLength={PASSWORD_MAX_LENGTH}
            {...passwordInputClassNames}
            {...register("confirmPassword", {
              onChange: clearErrorsOnChange,
            })}
          />
        </>
      )}

      {(apiError || formError) && (
        <p className={cn(styles.errorText, "text-(--error-red)")}>
          {apiError || formError}
        </p>
      )}

      <div className={styles.ctaRowLeft}>
        <CTAButtonV2
          type="submit"
          text={
            isSubmitting
              ? "Saving..."
              : hasPassword
                ? "Save Password"
                : "Create Password"
          }
          iconSrc="/images/svg/arrow-forward.svg"
          className={cn(styles.savePasswordButton, "min-w-50")}
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
};

export default UpdatePassword;
