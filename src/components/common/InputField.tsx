"use client";

import { filterSortStringsByQuery } from "@/lib/utils/filterSortBySearchQuery";
import styles from "@/styles/scss/Checkout.module.scss";
import Image from "next/image";
import React from "react";
import { FormField } from "../../../data/checkoutFormConfig";
// Import RHF and Zod types
import type { CheckoutFormValues } from "@/types/checkoutFormTypes";
import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";

interface InputFieldProps {
  field: FormField;
  control: Control<CheckoutFormValues>;
  register: UseFormRegister<CheckoutFormValues>;
  error: FieldErrors<CheckoutFormValues> | undefined;
  allFields?: FormField[];
  currentIndex?: number;
  readOnly?: boolean;
  allowPattern?: RegExp;
  maxLength?: number;
  hintMessage?: string;
  casing?: "titlecase" | "lowercase";
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  /** Shown in the open panel when `field.options` is empty (e.g. no regions for country). */
  emptyOptionsMessage?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  field,
  control,
  register,
  error,
  allFields,
  currentIndex,
  readOnly,
  allowPattern,
  maxLength,
  hintMessage = "Special characters are not allowed",
  casing,
  inputMode,
  emptyOptionsMessage,
}) => {
  const [hint, setHint] = React.useState<string | null>(null);
  const hintTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectRef = React.useRef<HTMLDivElement>(null);
  const [isSelectOpen, setIsSelectOpen] = React.useState(false);
  const [selectQuery, setSelectQuery] = React.useState("");
  const selectSearchRef = React.useRef<HTMLInputElement>(null);

  const showHint = (msg?: string) => {
    setHint(msg || hintMessage);
    if (hintTimer.current) clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setHint(null), 2000);
  };

  const toTitleCase = (str: string) =>
    str.replace(/(^|\s|-)\S/g, (c) => c.toUpperCase());

  const isSelect = field.type === "select";
  const options = field.options || [];
  const isEmptySelect =
    isSelect && options.length === 0 && Boolean(emptyOptionsMessage);
  // RHF field name mapping: Maps the generic ID from config to the specific key in the Zod schema
  const fieldNameMap: { [key: string]: keyof CheckoutFormValues } = {
    firstName: "firstName",
    lastName: "lastName",
    phone: "phone",
    email: "email",
    address1: "address1",
    address2: "address2",
    zip: "postalCode",
    city: "city",
    state: "stateProvince",
    country: "country",
    dob: "dob",
    countryCode: "countryCode",
  };

  const name = fieldNameMap[field.id];
  const registeredField = name ? register(name) : undefined;

  React.useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsSelectOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  React.useEffect(() => {
    if (!isSelectOpen) {
      setSelectQuery("");
      return;
    }
    // Let panel render first, then focus search
    const t = setTimeout(() => selectSearchRef.current?.focus(), 0);
    return () => clearTimeout(t);
  }, [isSelectOpen]);

  // Check for an error corresponding to this field's name
  const fieldError =
    error && name
      ? error[name as keyof FieldErrors<CheckoutFormValues>]
      : undefined;

  // Determine input type for RHF
  const inputType = field.type;
  return (
    <div className={`${styles.formGroup}`}>
      <label
        htmlFor={field.id}
        className={`${styles.formLabel} ${field.required && !readOnly ? styles.required : ""}`}
      >
        {field.label}
        {!readOnly && field.required === true ? (
          <>
            {" "}
            <span className="text-red-600">*</span>
          </>
        ) : null}
        {!readOnly && field.required === false ? (
          <>
            {" "}
            <span className="text-sm font-normal text-gray-500">
              (Optional)
            </span>
          </>
        ) : null}
      </label>
      <div style={{ position: "relative" }}>
        {isSelect ? (
          name ? (
            <Controller
              name={name}
              control={control}
              render={({ field: controllerField }) => {
                const selectedOption = (controllerField.value as string) || "";
                const q = selectQuery.trim();
                const filteredOptions =
                  q.length === 0
                    ? options
                    : filterSortStringsByQuery(options, q);
                const orderedOptions =
                  q.length > 0
                    ? filteredOptions
                    : selectedOption && options.includes(selectedOption)
                      ? [
                          selectedOption,
                          ...options.filter((o) => o !== selectedOption),
                        ]
                      : options;
                return (
                  <div ref={selectRef} className={styles.customSelectWrapper}>
                    <button
                      type="button"
                      className={`${styles.customSelectTrigger} ${fieldError ? styles.customSelectError : ""}`}
                      onClick={() =>
                        !readOnly && setIsSelectOpen((prev) => !prev)
                      }
                      disabled={readOnly}
                      aria-expanded={isSelectOpen}
                      aria-haspopup="listbox"
                      style={{
                        ...(readOnly && {
                          backgroundColor: "var(--surface-bg-soft)",
                          cursor: "default",
                        }),
                      }}
                    >
                      <span
                        className={
                          selectedOption
                            ? styles.customSelectValue
                            : styles.customSelectPlaceholder
                        }
                      >
                        {selectedOption || `Select ${field.label}`}
                      </span>
                      <span
                        className={`${styles.customSelectArrow} ${isSelectOpen ? styles.customSelectArrowOpen : ""}`}
                      >
                        <Image
                          src="/images/svg/BlackArrow-dropDown.svg"
                          alt=""
                          width={10}
                          height={10}
                        />
                      </span>
                    </button>

                    {isSelectOpen && (
                      <div className={styles.customSelectPanel} role="listbox">
                        {isEmptySelect ? (
                          <div className={styles.customSelectNoResults}>
                            {emptyOptionsMessage}
                          </div>
                        ) : (
                          <>
                            <div className={styles.customSelectSearchWrap}>
                              <input
                                ref={selectSearchRef}
                                className={styles.customSelectSearch}
                                type="text"
                                value={selectQuery}
                                placeholder={`Search ${field.label}`}
                                onChange={(e) => setSelectQuery(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Escape") {
                                    e.preventDefault();
                                    setIsSelectOpen(false);
                                  }
                                }}
                                aria-label={`Search ${field.label}`}
                              />
                            </div>
                            {filteredOptions.length === 0 ? (
                              <div className={styles.customSelectNoResults}>
                                No results
                              </div>
                            ) : (
                              orderedOptions.map((option) => (
                                <button
                                  key={option}
                                  type="button"
                                  className={`${styles.customSelectOption} ${selectedOption === option ? styles.customSelectOptionSelected : ""}`}
                                  onClick={() => {
                                    controllerField.onChange(option);
                                    controllerField.onBlur();
                                    setIsSelectOpen(false);
                                  }}
                                  role="option"
                                  aria-selected={selectedOption === option}
                                >
                                  {option}
                                </button>
                              ))
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              }}
            />
          ) : null
        ) : (
          <input
            id={field.id}
            type={inputType}
            placeholder={field.placeholder}
            className={styles.formInput}
            required={field.required}
            inputMode={inputMode}
            maxLength={maxLength}
            onKeyDown={(e) => {
              if (
                allowPattern &&
                e.key.length === 1 &&
                !allowPattern.test(e.key) &&
                !e.ctrlKey &&
                !e.metaKey
              ) {
                e.preventDefault();
                showHint();
              }
            }}
            onInput={(e) => {
              if (!allowPattern) return;
              const target = e.currentTarget;
              const charClass = allowPattern.source.slice(1, -1);
              const disallowed = new RegExp(`[^${charClass}]`, "g");
              let val = target.value;
              const cleaned = val.replace(disallowed, "");
              if (cleaned !== val) {
                showHint();
                val = cleaned;
              }
              if (typeof maxLength === "number") {
                val = val.slice(0, maxLength);
              }
              if (casing === "titlecase") {
                val = toTitleCase(val);
              } else if (casing === "lowercase") {
                val = val.toLowerCase();
              }
              target.value = val;
            }}
            onPaste={
              allowPattern
                ? (e) => {
                    const pasted = e.clipboardData.getData("text");
                    const charClass = allowPattern.source.slice(1, -1);
                    const disallowed = new RegExp(`[^${charClass}]`, "g");
                    if (disallowed.test(pasted)) {
                      e.preventDefault();
                      showHint();
                      const cleaned = pasted.replace(disallowed, "");
                      if (cleaned)
                        document.execCommand("insertText", false, cleaned);
                    }
                  }
                : undefined
            }
            {...registeredField}
            readOnly={readOnly}
            style={{
              borderColor: fieldError
                ? "var(--error-red)"
                : "var(--border-light-blue)",
              ...(readOnly && {
                backgroundColor: "var(--surface-bg-soft)",
                cursor: "default",
              }),
            }}
          />
        )}
      </div>
      {/* Display Zod validation error */}
      {fieldError && (
        <div style={{ minHeight: "1.2rem", marginTop: "5px" }}>
          {fieldError && (
            <p className="text-xs" style={{ color: "var(--error-red)" }}>
              {fieldError.message as string}
            </p>
          )}
        </div>
      )}
      {!fieldError && hint && (
        <p
          className="text-xs"
          style={{ color: "var(--form-field-hint-amber)", marginTop: "5px" }}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default InputField;
