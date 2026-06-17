"use client";

import {
  ForwardedRef,
  forwardRef,
  useMemo,
  useState,
  type ChangeEvent,
} from "react";
import {
  FieldPath,
  useWatch,
  type Control,
  type FieldValues,
} from "react-hook-form";

import PasswordInput from "@/components/common/form-fields/PasswordInput";
import PasswordValidationList from "@/components/common/form-fields/PasswordValidationList";

import { getPasswordValidationStatus } from "@/lib/constants/password";
import { cn } from "@/lib/utils";

type NewPasswordInputProps<T extends FieldValues> = {
  label?: string;
  required?: boolean;
  showValidation?: boolean;
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
  validationListClassName?: string;
  control?: Control<T>;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

function NewPasswordInputInner<T extends FieldValues>(
  props: NewPasswordInputProps<T>,
  ref: ForwardedRef<HTMLInputElement>
) {
  const {
    label = "New Password",
    required = true,
    showValidation,
    formGroupClassName,
    labelClassName,
    inputWrapperClassName,
    inputClassName,
    validationListClassName,
    control,
    name = "",
    value: valueProp,
    onChange,
    style,
    ...inputProps
  } = props;

  const [localValue, setLocalValue] = useState<string>("");
  const isControlled = valueProp !== undefined;
  const isUsingForm = Boolean(control && name);

  const watchedValue = useWatch({
    control,
    name: (name ?? "") as FieldPath<T>,
    disabled: !isUsingForm,
  });

  const validationValue = isControlled
    ? String(valueProp)
    : isUsingForm
      ? String(watchedValue ?? "")
      : localValue;

  const validationStatus = useMemo(
    () => getPasswordValidationStatus(validationValue),
    [validationValue]
  );
  const isValid = Object.values(validationStatus).every(Boolean);
  const shouldShowValidation = showValidation ?? validationValue.length > 0;
  const showInvalidBorder = validationValue.length > 0 && !isValid;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled && !isUsingForm) {
      setLocalValue(event.target.value);
    }
    onChange?.(event);
  };

  return (
    <>
      <PasswordInput
        ref={ref}
        label={label}
        required={required}
        name={name}
        formGroupClassName={formGroupClassName}
        labelClassName={labelClassName}
        inputWrapperClassName={inputWrapperClassName}
        inputClassName={cn(
          inputClassName,
          showInvalidBorder && "border-(--error-red)"
        )}
        autoComplete="new-password"
        style={style}
        {...(isControlled ? { value: valueProp } : {})}
        onChange={handleChange}
        {...inputProps}
      />
      {shouldShowValidation && (
        <PasswordValidationList
          status={validationStatus}
          className={validationListClassName}
        />
      )}
    </>
  );
}

const NewPasswordInput = forwardRef(NewPasswordInputInner) as <
  T extends FieldValues,
>(
  props: NewPasswordInputProps<T> & { ref?: ForwardedRef<HTMLInputElement> }
) => React.ReactElement;

export default NewPasswordInput;
