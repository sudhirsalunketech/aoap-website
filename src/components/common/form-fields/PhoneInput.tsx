"use client";

import React, { forwardRef } from "react";

type PhoneInputProps = {
  label: string;
  required?: boolean;
  error?: string;
  countryCode: string;
  onCountryCodeChange: (value: string) => void;
  countryCodeOptions?: string[];
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
  countrySelectClassName?: string;
  dividerClassName?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      label,
      required,
      error,
      countryCode,
      onCountryCodeChange,
      countryCodeOptions = [],
      formGroupClassName,
      labelClassName,
      inputWrapperClassName,
      inputClassName,
      countrySelectClassName,
      dividerClassName,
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
          <select
            className={countrySelectClassName}
            value={countryCode}
            onChange={(e) => onCountryCodeChange(e.target.value)}
          >
            <option value="+1">+1</option>
            {countryCodeOptions.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
          <div className={dividerClassName}></div>
          <input ref={ref} type="text" className={inputClassName} {...props} />
        </div>
        {error && (
          <span className="text-red-500 text-xs mt-1 block">{error}</span>
        )}
      </div>
    );
  }
);

PhoneInput.displayName = "PhoneInput";

export default PhoneInput;
