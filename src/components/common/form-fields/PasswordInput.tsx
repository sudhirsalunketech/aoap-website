"use client";

import React, { forwardRef, useState } from "react";

type PasswordInputProps = {
  label: string;
  required?: boolean;
  error?: string;
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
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
    const [visible, setVisible] = useState(false);

    return (
      <div className={formGroupClassName}>
        <label className={labelClassName}>
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
        <div className={inputWrapperClassName} style={{ position: "relative" }}>
          <input
            ref={ref}
            type={visible ? "text" : "password"}
            className={inputClassName}
            style={{
              ...style,
              paddingRight: style?.paddingRight ?? "44px",
            }}
            {...props}
          />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            tabIndex={-1}
            aria-label={visible ? "Hide password" : "Show password"}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              position: "absolute",
              right: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "20px", color: "#888" }}
            >
              {visible ? "visibility" : "visibility_off"}
            </span>
          </button>
        </div>
        {error && (
          <span className="text-red-500 text-xs mt-1 block">{error}</span>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
