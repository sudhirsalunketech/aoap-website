"use client";

import styles from "@/styles/scss/Checkout.module.scss";
import React from "react";
import { FormField } from "../../../data/checkoutFormConfig";
// Import RHF and Zod types
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { CheckoutFormValues } from "@/components/checkout/CheckoutForm";

interface InputFieldProps {
  field: FormField;
  register: UseFormRegister<CheckoutFormValues>;
  error: FieldErrors<CheckoutFormValues> | undefined;
  allFields?: FormField[];
  currentIndex?: number;
  readOnly?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  field,
  register,
  error,
  allFields,
  currentIndex,
  readOnly,
}) => {
  const isSelect = field.type === "select";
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
        className={`${styles.formLabel} ${field.required ? styles.required : ""}`}
      >
        {field.label}
        {field.required !== false && <span className="text-red-600">*</span>}
      </label>
      <div style={{ position: "relative" }}>
        {isSelect ? (
          <select
            id={field.id}
            className={styles.formSelect}
            required={field.required}
            defaultValue=""
            {...(name && register(name))}
            disabled={readOnly}
            style={{
              borderColor: fieldError ? "#f00" : "#d2d8e4",
              ...(readOnly && {
                backgroundColor: "#f5f5f5",
                cursor: "default",
              }),
            }}
          >
            <option value="" disabled>
              Select {field.label}
            </option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={field.id}
            type={inputType}
            placeholder={field.placeholder}
            className={styles.formInput}
            required={field.required}
            {...(name && register(name))}
            readOnly={readOnly}
            style={{
              borderColor: fieldError ? "#f00" : "#d2d8e4",
              ...(readOnly && {
                backgroundColor: "#f5f5f5",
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
            <p className="text-xs" style={{ color: "#f00" }}>
              {fieldError.message as string}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default InputField;
