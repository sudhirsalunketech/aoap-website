"use client";

import React, { forwardRef, useState } from "react";
import { Eye, EyeClosed } from "lucide-react";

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
    const [isHoveringToggle, setIsHoveringToggle] = useState(false);
    const toggleColor = isHoveringToggle
      ? "var(--brand-orange-200)"
      : "var(--medium-gray)";

    return (
      <div className={formGroupClassName}>
        <label className={labelClassName}>
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
        <div
          className={inputWrapperClassName}
          style={{
            position: "relative",
            ...(error ? { borderColor: "var(--error-red)" } : {}),
          }}
        >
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
            onMouseEnter={() => setIsHoveringToggle(true)}
            onMouseLeave={() => setIsHoveringToggle(false)}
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
              color: toggleColor,
            }}
          >
            {!visible ? (
              <EyeClosed size={18} color={toggleColor} strokeWidth={2} />
            ) : (
              <Eye size={18} color={toggleColor} strokeWidth={2} />
            )}
          </button>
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

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
