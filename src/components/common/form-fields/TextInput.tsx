"use client";

import React, { forwardRef } from "react";

type TextInputProps = {
  label: string;
  required?: boolean;
  error?: string;
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      required,
      error,
      formGroupClassName,
      labelClassName,
      inputWrapperClassName,
      inputClassName,
      style,
      ...props
    },
    ref
  ) => {
    const hasWrapperClass = Boolean(inputWrapperClassName);

    return (
      <div className={formGroupClassName}>
        <label className={labelClassName}>
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
        <div
          className={inputWrapperClassName}
          style={error ? { borderColor: "var(--error-red)" } : undefined}
        >
          <input
            ref={ref}
            className={inputClassName}
            style={{
              ...style,
              ...(!hasWrapperClass && error
                ? { borderColor: "var(--error-red)" }
                : {}),
            }}
            {...props}
          />
        </div>
        {error && (
          <span
            className="text-xs mt-1 block"
            style={{ color: "var(--error-red)" }}
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
