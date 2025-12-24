"use client";

import InputField from "@/components/common/InputField";
import ToggleOption from "@/components/common/ToggleOption";
import Checkbox from "@/components/common/form-fields/Checkbox";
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
import { useForm, UseFormRegister, FieldErrors } from "react-hook-form";
import { z } from "zod";
import { useAppSelector } from "@/store/hooks";
import { selectCartId, selectCartTotalPrice } from "@/store/features/cartSlice";
import { saveGuestDetails } from "@/lib/api/catalogs";

// Define schema inline
const MIN_AGE = 18;
const checkoutSchema = z.object({
  firstName: z.string().min(1, "First Name is required."),
  lastName: z.string().min(1, "Last Name is required."),
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  countryCode: z.string().min(1, "Select country code."),
  phone: z
    .string()
    .min(10, "A valid phone number is required.")
    .max(15, "Phone number is too long."),
  dob: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || new Date(val).toString() !== "Invalid Date",
      "Please enter a valid date of birth."
    )
    .refine((val) => {
      if (!val || val === "") return true;
      const dob = new Date(val);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      if (
        today.getMonth() < dob.getMonth() ||
        (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())
      ) {
        age--;
      }
      return age >= MIN_AGE;
    }, `Must be at least ${MIN_AGE} years old to proceed.`),
  address1: z.string().min(5, "Address Line 1 is required."),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required."),
  stateProvince: z.string().min(1, "State/Province is required."),
  postalCode: z.string().min(3, "A valid Postal/Zip Code is required."),
  country: z.string().min(1, "Country is required."),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

// Phone Field Component
const PhoneField: React.FC<{
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues> | undefined;
  countryCodeOptions: string[];
}> = ({ register, errors, countryCodeOptions }) => {
  return (
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>
        Phone Number<span className="text-red-600">*</span>
      </label>
      <div className={styles.phoneWrapper}>
        <select
          {...register("countryCode")}
          className={styles.countrySelect}
          defaultValue="+1"
        >
          <option value="+1">+1</option>
          {countryCodeOptions.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
        <div className={styles.divider}></div>
        <input
          type="text"
          placeholder="Phone number"
          {...register("phone")}
          className={styles.phoneInput}
        />
      </div>
      {errors?.phone && (
        <p className="text-xs" style={{ color: "#f00", marginTop: "5px" }}>
          {errors.phone.message}
        </p>
      )}
      {errors?.countryCode && (
        <p className="text-xs" style={{ color: "#f00", marginTop: "5px" }}>
          {errors.countryCode.message}
        </p>
      )}
    </div>
  );
};

// Payment Details Component
const PaymentDetails: React.FC<{
  totalPrice: number;
}> = ({ totalPrice }) => {
  const [paymentOption, setPaymentOption] = useState<
    "full" | "deposit" | "custom"
  >("full");
  const [customAmount, setCustomAmount] = useState("");
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);

  const depositAmount = 5000;
  const loyaltyDiscount = 32;
  const loyaltyPoints = 3200;

  const formatPrice = (amount: number) => {
    return `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className={styles.paymentDetails}>
      {/* Payment Options */}
      <div className={styles.paymentOptions}>
        <ToggleOption
          heading="Full Amount"
          description="Pay the full amount now and complete your booking"
          isActive={paymentOption === "full"}
          onClick={() => setPaymentOption("full")}
        />
        <div
          className={`${styles.paymentOptionPrice} ${
            paymentOption !== "full" ? styles.paymentOptionPriceInactive : ""
          }`}
        >
          {formatPrice(totalPrice)}
        </div>
      </div>

      <hr className={styles.paymentDivider} />

      <div className={styles.paymentOptions}>
        <ToggleOption
          heading="Deposit / Booking Amount"
          description="Reserve your cabins now and pay the balance amount later"
          isActive={paymentOption === "deposit"}
          onClick={() => setPaymentOption("deposit")}
        />
        <div
          className={`${styles.paymentOptionPrice} ${
            paymentOption !== "deposit" ? styles.paymentOptionPriceInactive : ""
          }`}
        >
          {formatPrice(depositAmount)}
        </div>
      </div>

      <hr className={styles.paymentDivider} />

      <div className={styles.paymentOptions}>
        <ToggleOption
          heading="Custom Amount"
          description="Pay a custom amount now towards your booking"
          isActive={paymentOption === "custom"}
          onClick={() => setPaymentOption("custom")}
        />
        {paymentOption === "custom" && (
          <div className={styles.customAmountInput}>
            <input
              type="text"
              placeholder="Enter Amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className={styles.formInput}
            />
          </div>
        )}
      </div>

      {/* Use Loyalty Points */}
      <div className={styles.loyaltyPointsSection}>
        <div className={styles.loyaltyPointsContent}>
          <Checkbox
            checked={useLoyaltyPoints}
            onChange={setUseLoyaltyPoints}
            label="Use Loyalty Points"
            labelClassName={styles.loyaltyPointsLabel}
          />
          <div className={styles.loyaltyPointsAmount}>
            <span>({loyaltyPoints} Points)</span>{" "}
            <span className={styles.loyaltyDiscount}>
              -{formatPrice(loyaltyDiscount)}
            </span>
          </div>
        </div>
      </div>

      {/* Promo Code */}
      <div className={styles.promoCodeSection}>
        <div className={styles.promoCodeContent}>
          <div className={styles.promoCodeLeft}>
            <Image
              src="/images/svg/gift-icon.svg"
              alt="Gift"
              width={24}
              height={24}
              unoptimized
            />
            <span className={styles.promoCodeLabel}>Have a Promo Code?</span>
          </div>
          <div className={styles.promoCodeRight}>
            <input
              type="text"
              placeholder="Enter Amount"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className={styles.promoCodeInput}
            />
            <button type="button" className={styles.promoCodeApply}>
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Policies */}
      <div className={styles.policiesSection}>
        <div className={styles.policySection}>
          <h4 className={styles.policyTitle}>Guarantee Policies</h4>
          <p className={styles.policyText}>
            To confirm your reservation, a 50% deposit of your total reservation
            amount is due at the time of booking. The remaining balance is
            collected 60 days before your arrival. If booked less than 60 days
            prior to arrival, full prepayment is required.
          </p>
        </div>
        <div className={styles.policySection}>
          <h4 className={styles.policyTitle}>Cancellation Policy</h4>
          <p className={styles.policyText}>
            If you need to cancel your travel plans more than 60 days before
            your arrival, your deposit will be refunded less 10% of your total
            reservation. If you need to cancel fewer than 60 days prior to your
            arrival date, your full deposit will be non-refundable.
          </p>
        </div>
      </div>

      {/* Agreements */}
      <div className={styles.agreementsSection}>
        <Checkbox
          checked={agreeToTerms}
          onChange={setAgreeToTerms}
          label="I have understood and agree to the Booking Conditions and agree to the Privacy Policy"
          labelClassName={styles.agreementLabel}
        />
        <Checkbox
          checked={emailUpdates}
          onChange={setEmailUpdates}
          label="Please email me special offers and updates"
          labelClassName={styles.agreementLabel}
        />
      </div>

      {/* Pay Now Button */}
      <div className="flex justify-center mt-6">
        <CTAButton
          text="Pay Now"
          isMobile={false}
          className={styles.saveButton}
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
      </div>
    </div>
  );
};

const CheckoutForm: React.FC = () => {
  // Get cartId and totalPrice from Redux
  const cartId = useAppSelector(selectCartId);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  // Tab state
  const [activeTab, setActiveTab] = useState<"info" | "payment">("info");

  // Get country code options from config
  const countryCodeField = personalDetails.find((f) => f.id === "countryCode");
  const countryCodeOptions = countryCodeField?.options || [];

  // Split fields for rendering
  const phoneFieldIndex = personalDetails.findIndex(
    (f) => f.id === "countryCode"
  );
  const fieldsBeforePhone = personalDetails.slice(0, phoneFieldIndex);
  const fieldsAfterPhone = personalDetails.slice(phoneFieldIndex + 2);

  // Initialize React Hook Form with Zod resolver
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onBlur",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      countryCode: "+1",
      address1: "",
      address2: "",
      city: "",
      stateProvince: "",
      postalCode: "",
      country: "",
      dob: "",
    },
  });

  const [isGuest, setIsGuest] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: CheckoutFormValues) => {
    if (!cartId) {
      console.error("Cart ID is not available");
      return;
    }

    setIsSubmitting(true);

    try {
      // Format phone number: combine countryCode + phone
      const fullPhone = `${data.countryCode}${data.phone}`;

      // Format DOB if provided (convert to YYYY-MM-DD format)
      let formattedDob = "";
      if (data.dob) {
        const dobDate = new Date(data.dob);
        formattedDob = dobDate.toISOString().split("T")[0];
      }

      // Map form data to API payload structure
      const apiPayload = {
        cartId: cartId,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: fullPhone,
        type: "ADULT",
        gender: "MALE",
        dob: formattedDob || undefined,
        addressLine1: data.address1,
        addressLine2: data.address2 || undefined,
        city: data.city,
        state: data.stateProvince,
        country: data.country,
        postalCode: data.postalCode,
        profilePicUrl: "",
        preferences: {
          newsletter: false,
        },
      };

      const response = await saveGuestDetails(apiPayload);
      console.log("✅ Guest details saved successfully:", response);

      // Switch to Payment Details tab after successful submission
      setActiveTab("payment");
    } catch (error) {
      console.error("❌ Error saving guest details:", error);
      // TODO: Show error message to user
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${styles.card} !bg-white`}>
      {/* Checkout Steps - Tabs */}
      <div className={styles.steps}>
        <div
          className={`${styles.step} ${activeTab === "info" ? styles.stepActive : styles.stepInactive}`}
          onClick={() => setActiveTab("info")}
          style={{ cursor: "pointer" }}
        >
          <span className={styles.stepNumber}>1</span>
          Your Information
        </div>
        <div
          className={`${styles.step} ${activeTab === "payment" ? styles.stepActive : styles.stepInactive}`}
          onClick={() => setActiveTab("payment")}
          style={{ cursor: "pointer" }}
        >
          <span className={styles.stepNumber}>2</span>
          Payment Details
        </div>
      </div>

      {activeTab === "info" ? (
        <>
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

              {/* Phone Field */}
              <PhoneField
                register={register}
                errors={errors}
                countryCodeOptions={countryCodeOptions}
              />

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
            <div className="flex justify-center">
              <CTAButton
                text={isSubmitting ? "Saving..." : "Save and Proceed"}
                isMobile={false}
                className={styles.saveButton}
                style={{
                  opacity: isValid && !isSubmitting ? 1 : 0.6,
                  cursor: isValid && !isSubmitting ? "pointer" : "not-allowed",
                }}
                // --- FUNCTIONAL PROPS ---
                onClick={!isSubmitting ? handleSubmit(onSubmit) : undefined}
                icon={
                  !isSubmitting && (
                    <Image
                      src="/icons/arrow_forward.svg"
                      alt="arrow"
                      width={16}
                      height={16}
                      unoptimized
                    />
                  )
                }
              />
            </div>
          </form>
        </>
      ) : (
        <PaymentDetails totalPrice={totalPrice} />
      )}
    </div>
  );
};

export default CheckoutForm;
