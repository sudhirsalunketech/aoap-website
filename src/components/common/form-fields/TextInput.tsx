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
      ...props
    },
    ref
  ) => {
    return (
      <div className={formGroupClassName}>
        <label className={labelClassName}>
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
        <div className={inputWrapperClassName}>
          <input ref={ref} className={inputClassName} {...props} />
        </div>
        {error && (
          <span className="text-red-500 text-xs mt-1 block">{error}</span>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
