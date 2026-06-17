"use client";

import { cn } from "@/lib/utils";
import React, { useId } from "react";
import { ErrorSpan } from "@/components/common/ErrorSpan";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  normalText?: string;
  boldText?: string;
  className?: string;
  /** Merged with the base `checkbox-input` class (e.g. CSS module overrides for :checked). */
  inputClassName?: string;
  labelClassName?: string;
  id?: string;
  name?: string;
  error?: string;
  disabled?: boolean;
};

/**
 * Reusable Checkbox component that supports mixed text rendering (normal and bold)
 *
 * Usage examples:
 * 1. Simple text: <Checkbox checked={isChecked} onChange={setIsChecked} label="Simple label" />
 * 2. Mixed text: <Checkbox checked={isChecked} onChange={setIsChecked} normalText="Showing with" boldText="All Inclusive Package" />
 */
export default function Checkbox({
  checked,
  onChange,
  label,
  normalText,
  boldText,
  className,
  inputClassName,
  labelClassName,
  id,
  name,
  error,
  disabled,
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id || `checkbox-${generatedId.replace(/:/g, "")}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  return (
    <div>
      <div className={cn("flex items-center gap-2", className)}>
        <input
          type="checkbox"
          id={checkboxId}
          disabled={disabled}
          name={name}
          checked={checked}
          onChange={handleChange}
          className={cn("checkbox-input", inputClassName)}
        />
        <label
          htmlFor={checkboxId}
          className={cn(" cursor-pointer", labelClassName)}
        >
          {label ? (
            label
          ) : (
            <>
              {normalText && <span>{normalText}</span>}
              {boldText && <span className="font-semibold">{boldText}</span>}
            </>
          )}
        </label>
      </div>
      {error && <ErrorSpan error={error} />}
    </div>
  );
}
