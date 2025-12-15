"use client";

import InputField from "@/components/common/InputField";
import ToggleOption from "@/components/common/ToggleOption";
import styles from "@/styles/scss/Checkout.module.scss";
import Image from "next/image";
import React, { useState } from "react";
import {
  addressDetails,
  personalDetails,
} from "../../../data/checkoutFormConfig";
import line from "../../../public/images/svg/line.svg";

// 1. Import RHF and Zod dependencies
import CTAButton from "@/components/common/CTAButton";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  CheckoutFormValues,
  checkoutSchema,
} from "../../../data/checkoutSchema";

const CheckoutForm: React.FC = () => {
  // --- NEW: Split fields for custom rendering ---
  const phoneFieldIndex = personalDetails.findIndex(
    (f) => f.id === "countryCode"
  );
  const fieldsBeforePhone = personalDetails.slice(0, phoneFieldIndex);
  // We take the next two fields (countryCode and phone)
  const phoneFields = personalDetails.slice(
    phoneFieldIndex,
    phoneFieldIndex + 2
  );
  const fieldsAfterPhone = personalDetails.slice(phoneFieldIndex + 2);
  // Initialize React Hook Form with Zod resolver
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onBlur", // Validate when user leaves a field
    defaultValues: {
      // Include all keys from your Zod schema to prevent RHF warnings
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address1: "",
      address2: "",
      city: "",
      stateProvince: "",
      postalCode: "",
      country: "",
      // dob: '' // Assuming DOB is in the schema
    },
  });
  const [isGuest, setIsGuest] = useState(true);
  // 3. Update handleSubmit function to receive validated data
  const onSubmit = (data: CheckoutFormValues) => {
    console.log("✅ Form Data is Valid and ready for submission:", data);
    // Navigate or submit data to a server action/API endpoint here
  };

  return (
    <div className={`${styles.card} !bg-white`}>
      {/* Checkout Steps (unchanged) */}
      <div className={styles.steps}>
        <div className={`${styles.step} ${styles.stepActive}`}>
          <span className={styles.stepNumber}>1</span>
          Your Information
        </div>
        <div className={`${styles.step} ${styles.stepInactive}`}>
          <span className={styles.stepNumber}>2</span>
          Payment Details
        </div>
      </div>

      <div>
        <p className={styles.formSectionHeader}> Your Information </p>
        <Image
          src={line}
          alt="line-svg"
          width={4}
          height={2}
          className={styles.line}
        />
      </div>

      <div className={`${styles.loginToggle} !mt-6`}>
        {/* 1. Continue as Guest */}
        <ToggleOption
          heading="Continue as Guest"
          description="Create an account later"
          isActive={isGuest}
          onClick={() => setIsGuest(true)}
        />

        {/* 2. Login or Sign up to book */}
        <ToggleOption
          heading="Log in or Sign up to book" // Adjusted text for clarity
          description="Checkout faster with saved details"
          isActive={!isGuest}
          onClick={() => setIsGuest(false)}
        />
      </div>
      {/* 4. Use RHF's handleSubmit to wrap the form submission */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Personal Details Section */}
        <div className={`${styles.formSectionHeader} ${styles.heading}`}>
          Personal Details
        </div>
        <div className={`${styles.formGrid} ${styles.cols3}`}>
          {/* 1. Render all fields BEFORE phone */}
          {fieldsBeforePhone.map((field) => (
            <InputField
              key={field.id}
              field={field}
              register={register}
              error={errors}
            />
          ))}

          {/* 2. CUSTOM PHONE FIELD (Country Code + Phone) */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>
              Phone Number<span className="text-red-600">*</span>
            </label>

            <div className={styles.phoneWrapper}>
              {/* Country Code Select (using your config) */}
              <select
                {...register("countryCode")}
                className={styles.countrySelect}
                defaultValue=""
              >
                <option value="+1">+1</option>
                {phoneFields[0].options?.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>

              {/* Divider */}
              <div className={styles.divider}></div>

              {/* Phone Input */}
              <input
                type="text"
                placeholder="Phone number"
                {...register("phone")}
                className={styles.phoneInput}
              />
            </div>

            {/* Validation Error */}
            {errors.phone && (
              <p style={{ color: "#f00", fontSize: "12px" }}>
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* 3. Render all fields AFTER phone */}
          {fieldsAfterPhone.map((field) => (
            <InputField
              key={field.id}
              field={field}
              register={register}
              error={errors}
            />
          ))}
        </div>

        {/* Address Details Section */}
        <div className={`${styles.formSectionHeader} ${styles.heading}`}>
          Address Details
        </div>
        <div className={`${styles.formGrid} ${styles.cols2}`}>
          {addressDetails.slice(0, 2).map((field) => (
            <InputField
              key={field.id}
              field={field}
              register={register}
              error={errors}
            />
          ))}
        </div>

        <div className={`${styles.formGrid} ${styles.cols3}`}>
          {addressDetails.slice(2).map((field) => (
            <InputField
              key={field.id}
              field={field}
              register={register}
              error={errors}
            />
          ))}
        </div>

        {/* Button is disabled if the form is invalid */}
        <CTAButton
          text="Save and Proceed"
          isMobile={false}
          className={styles.saveButton}
          style={{ opacity: isValid ? 1 : 0.6 }}
          // --- FUNCTIONAL PROPS ---
          onClick={handleSubmit(onSubmit)}
          icon={
            <Image
              src="/icons/arrow_forward.svg"
              alt="arrow"
              width={16}
              height={16}
              unoptimized
            />
          }
        />
      </form>
    </div>
  );
};

export default CheckoutForm;
