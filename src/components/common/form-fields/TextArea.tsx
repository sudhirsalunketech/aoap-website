"use client";

import { cn } from "@/lib/utils";
import React, { forwardRef } from "react";

type TextAreaProps = {
  label: string;
  required?: boolean;
  error?: string;
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
  characterCount?: { current: number; max: number };
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      required,
      error,
      formGroupClassName,
      labelClassName,
      inputWrapperClassName,
      inputClassName,
      characterCount,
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
          className={cn(
            inputWrapperClassName,
            error && "!border !border-[var(--error-red)]"
          )}
        >
          <textarea
            ref={ref}
            className={cn(
              inputClassName,
              !hasWrapperClass && error && "bg-[var(--error-red)]"
            )}
            {...props}
          />
        </div>
        <div className="flex justify-between mt-1">
          <div>
            {error && (
              <span className={cn("block text-xs", "text-[var(--error-red)]")}>
                {error}
              </span>
            )}{" "}
          </div>
          {characterCount && (
            <span
              className={cn(
                characterCount.current >= characterCount.max && "text-red-500",
                "text-xs text-gray-400"
              )}
            >
              {characterCount.current}/{characterCount.max}
            </span>
          )}
        </div>
      </div>
    );
  }
);

TextArea.displayName = "TextArea";

export default TextArea;
