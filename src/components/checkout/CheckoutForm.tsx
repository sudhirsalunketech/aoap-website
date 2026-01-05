"use client";

import InputField from "@/components/common/InputField";
import ToggleOption from "@/components/common/ToggleOption";
import Checkbox from "@/components/common/form-fields/Checkbox";
import SignUpPopup from "@/components/common/SignUpPopup";
import styles from "@/styles/scss/Checkout.module.scss";
import Image from "next/image";
import React, { useState } from "react";
import {
  addressDetails,
  personalDetails,
} from "../../../data/checkoutFormConfig";
import line from "../../../public/images/svg/line.svg";

// 1. Import RHF and Zod dependencies
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, UseFormRegister, FieldErrors } from "react-hook-form";
import { z } from "zod";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectCartId, selectCartTotalPrice } from "@/store/features/cartSlice";
import {
  setGuestDetails,
  setGuestRequestPayload,
  setGuestLoading,
  setGuestError,
  type GuestDetails,
} from "@/store/features/guestSlice";
import { saveGuestDetails, createCheckoutSession } from "@/lib/api/catalogs";
import {
  generateSessionToken,
  getBaseUrl,
  setToLocalStorage,
} from "@/lib/utils";
import { useLocale } from "next-intl";
import { showToast } from "@/lib/toast";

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
  const cartId = useAppSelector(selectCartId);
  const locale = useLocale();
  const [paymentOption, setPaymentOption] = useState<
    "full" | "deposit" | "custom"
  >("full");
  const [customAmount, setCustomAmount] = useState("");
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const depositAmount = 5000;
  const loyaltyDiscount = 32;
  const loyaltyPoints = 3200;

  const handlePayNow = async () => {
    if (!cartId) {
      console.error("Cart ID is not available");
      return;
    }

    if (!agreeToTerms) {
      // TODO: Show error message that user must agree to terms
      return;
    }

    setIsProcessingPayment(true);

    try {
      const sessionToken = generateSessionToken();
      const baseUrl = getBaseUrl();
      const successUrl = `${baseUrl}/${locale}/booking-confirmation`;
      const cancelUrl = baseUrl;

      const payload = {
        cartId,
        sessionToken,
        successUrl,
        cancelUrl,
      };

      // Store sessionToken and totalPrice in localStorage for webhook call on confirmation page
      setToLocalStorage("checkoutSessionToken", sessionToken);
      setToLocalStorage("checkoutAmountTotal", totalPrice);

      const response = await createCheckoutSession(payload);
      console.log("✅ Checkout session created successfully:", response);
      console.log("🔍 Response type:", typeof response);
      console.log("🔍 Response keys:", Object.keys(response || {}));
      console.log("🔍 Response checkoutUrl:", response?.checkoutUrl);
      console.log(
        "🔍 Response.checkoutUrl exists?",
        "checkoutUrl" in (response || {})
      );

      // Redirect to checkout URL from the response
      if (response?.checkoutUrl) {
        console.log("🔄 Redirecting to:", response.checkoutUrl);
        // Use replace instead of href to avoid back button issues
        // Don't set state after redirect as it won't execute
        window.location.replace(response.checkoutUrl);
        return; // Exit early to prevent state updates
      } else {
        console.error("❌ No checkoutUrl found in response:", response);
        setIsProcessingPayment(false);
      }
    } catch (error) {
      console.error("❌ Error creating checkout session:", error);
      setIsProcessingPayment(false);
      // TODO: Show error message to user
    }
  };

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
        <button
          type="button"
          className="filter-apply-button w-64"
          style={{
            justifyContent: "center",
            position: "relative",
            opacity: !isProcessingPayment && agreeToTerms ? 1 : 0.6,
            cursor:
              !isProcessingPayment && agreeToTerms ? "pointer" : "not-allowed",
          }}
          onClick={
            !isProcessingPayment && agreeToTerms
              ? () => {
                  handlePayNow().catch((error) => {
                    console.error("Payment error:", error);
                  });
                }
              : undefined
          }
          disabled={isProcessingPayment || !agreeToTerms}
        >
          <span style={{ position: "relative", zIndex: 1 }}>
            {isProcessingPayment ? "Processing..." : "Pay Now"}
          </span>
          {!isProcessingPayment && (
            <div
              className="filter-apply-button-icon"
              style={{ position: "absolute", right: "0.75rem" }}
            >
              <Image
                src="/icons/orange-circle-arrow.svg"
                alt="Arrow in circle"
                width={28}
                height={28}
                className="w-7 h-7"
                unoptimized
              />
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

const CheckoutForm: React.FC = () => {
  // Get cartId and totalPrice from Redux
  const cartId = useAppSelector(selectCartId);
  const totalPrice = useAppSelector(selectCartTotalPrice);
  const dispatch = useAppDispatch();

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
    dispatch(setGuestLoading(true));
    dispatch(setGuestError(null));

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
      const apiPayload: GuestDetails & { cart_guest_info_id?: number } = {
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
        // cart_guest_info_id: 1, // Temporary field, will be removed later
      };

      // Store request payload in redux (in case response doesn't have full details)
      dispatch(setGuestRequestPayload(apiPayload));

      const response = await saveGuestDetails(apiPayload);
      console.log("✅ Guest details saved successfully:", response);

      // Check if response has full guest details
      const responseData = response as unknown as
        | GuestDetails
        | Record<string, unknown>;

      // If response has all required fields, use it; otherwise keep the request payload
      if (
        responseData &&
        typeof responseData === "object" &&
        "firstName" in responseData &&
        "lastName" in responseData &&
        "email" in responseData
      ) {
        // Response has full details, store it
        dispatch(setGuestDetails(responseData as GuestDetails));
      } else {
        // Response doesn't have full details, request payload is already stored
        // Use request payload as guest details
        dispatch(setGuestDetails(apiPayload));
      }

      dispatch(setGuestLoading(false));

      // Switch to Payment Details tab after successful submission
      setActiveTab("payment");
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      console.error(
        "❌ Error saving guest details:",
        axiosError?.response?.data?.message
      );
      const errorMessage =
        axiosError?.response?.data?.message ||
        (error instanceof Error
          ? error.message
          : "Failed to save guest details.");
      dispatch(setGuestError(errorMessage));
      showToast.error("Error!", errorMessage);
    } finally {
      setIsSubmitting(false);
      dispatch(setGuestLoading(false));
    }
  };

  return (
    <div className={`${styles.card} !bg-white mt-4`}>
      {/* Checkout Steps - Tabs */}
      <div className={styles.steps}>
        <div
          className={`${styles.step} ${activeTab === "info" ? styles.stepActive : styles.stepInactive}`}
          onClick={() => setActiveTab("info")}
          style={{ cursor: "pointer" }}
        >
          <span className={styles.stepNumber}>
            {activeTab === "payment" ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 17 17"
                fill="none"
              >
                <path
                  d="M7.16667 12.1667L13.0417 6.29167L11.875 5.125L7.16667 9.83333L4.79167 7.45833L3.625 8.625L7.16667 12.1667ZM8.33333 16.6667C7.18055 16.6667 6.09722 16.4479 5.08333 16.0104C4.06944 15.5729 3.1875 14.9792 2.4375 14.2292C1.6875 13.4792 1.09375 12.5972 0.65625 11.5833C0.21875 10.5694 0 9.48611 0 8.33333C0 7.18055 0.21875 6.09722 0.65625 5.08333C1.09375 4.06944 1.6875 3.1875 2.4375 2.4375C3.1875 1.6875 4.06944 1.09375 5.08333 0.65625C6.09722 0.21875 7.18055 0 8.33333 0C9.48611 0 10.5694 0.21875 11.5833 0.65625C12.5972 1.09375 13.4792 1.6875 14.2292 2.4375C14.9792 3.1875 15.5729 4.06944 16.0104 5.08333C16.4479 6.09722 16.6667 7.18055 16.6667 8.33333C16.6667 9.48611 16.4479 10.5694 16.0104 11.5833C15.5729 12.5972 14.9792 13.4792 14.2292 14.2292C13.4792 14.9792 12.5972 15.5729 11.5833 16.0104C10.5694 16.4479 9.48611 16.6667 8.33333 16.6667Z"
                  fill="white"
                />
              </svg>
            ) : (
              "1"
            )}
          </span>
          Your Information
        </div>
        <hr className={styles.stepSeparator} />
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

          {/* Login/Signup Form - Show when isGuest is false */}
          {!isGuest && (
            <div className={styles.loginSignupForm}>
              {/* Left Section - Phone Verification */}
              <div className={styles.loginLeftSection}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>
                    Phone No.<span className="text-red-600">*</span>
                  </label>
                  <div className={styles.phoneWrapper}>
                    <select className={styles.countrySelect} defaultValue="+1">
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
                      placeholder="512-670-3358"
                      className={styles.phoneInput}
                    />
                  </div>
                </div>

                <p className={styles.phoneInfoText}>
                  We&apos;ll call or text you to confirm your number. Standard
                  message and data rates apply.{" "}
                  <a href="#" className={styles.privacyLink}>
                    Privacy Policy
                  </a>
                </p>

                <div className={styles.loginContinueButton}>
                  <button
                    type="button"
                    className="filter-apply-button w-full"
                    style={{ justifyContent: "center", position: "relative" }}
                  >
                    <span style={{ position: "relative", zIndex: 1 }}>
                      Continue
                    </span>
                    <div
                      className="filter-apply-button-icon"
                      style={{ position: "absolute", right: "0.75rem" }}
                    >
                      <Image
                        src="/icons/orange-circle-arrow.svg"
                        alt="Arrow in circle"
                        width={28}
                        height={28}
                        className="w-7 h-7"
                        unoptimized
                      />
                    </div>
                  </button>
                </div>

                <p className={styles.termsText}>
                  By verifying, you accept the{" "}
                  <a href="#" className={styles.termsLink}>
                    Terms & Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className={styles.termsLink}>
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>

              {/* Vertical Divider */}
              <div className={styles.loginDivider}></div>

              {/* Right Section - Social Login */}
              <div className={styles.loginRightSection}>
                <p className={styles.orContinueText}>Or Continue with</p>

                <div className={styles.socialButtons}>
                  <button type="button" className={styles.socialButton}>
                    <Image
                      src="/images/svg/google.svg"
                      alt="Google"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </button>
                  <button type="button" className={styles.socialButton}>
                    <Image
                      src="/images/svg/facebook.svg"
                      alt="Facebook"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </button>
                  <button type="button" className={styles.socialButton}>
                    <Image
                      src="/images/svg/apple.svg"
                      alt="Apple"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </button>
                </div>

                <button
                  type="button"
                  className={`${styles.emailButton} w-full`}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.5 5L9.0755 10.0504C9.63533 10.4783 10.3647 10.4783 10.9245 10.0504L17.5 5M3.33333 15.8333H16.6667C17.5871 15.8333 18.3333 15.0871 18.3333 14.1667V5.83333C18.3333 4.91286 17.5871 4.16667 16.6667 4.16667H3.33333C2.41286 4.16667 1.66667 4.91286 1.66667 5.83333V14.1667C1.66667 15.0871 2.41286 15.8333 3.33333 15.8333Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Continue with Email</span>
                </button>

                <p className={styles.signUpText}>
                  Don&apos;t have an account?{" "}
                  <SignUpPopup countryCodeOptions={countryCodeOptions}>
                    <button type="button" className={styles.signUpLinkButton}>
                      Sign Up
                    </button>
                  </SignUpPopup>
                </p>
              </div>
            </div>
          )}

          {/* Guest Form - Show when isGuest is true */}
          {isGuest && (
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Personal Details Section */}
              <div className={`${styles.heading} mb-4`}>
                PERSONAL INFORMATION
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
              <div className={`${styles.heading} mb-4`}>Mailing Address</div>
              <div className={`${styles.formGrid} ${styles.cols2} mb-5`}>
                {addressDetails.slice(0, 2).map((field) => (
                  <InputField
                    key={field.id}
                    field={field}
                    register={register}
                    error={errors}
                  />
                ))}
              </div>

              <div className={`${styles.formGrid} ${styles.cols3} mb-4`}>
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
                <button
                  type="button"
                  className="filter-apply-button w-64"
                  style={{
                    justifyContent: "center",
                    position: "relative",
                    opacity: isValid && !isSubmitting ? 1 : 0.6,
                    cursor:
                      isValid && !isSubmitting ? "pointer" : "not-allowed",
                  }}
                  onClick={!isSubmitting ? handleSubmit(onSubmit) : undefined}
                  disabled={!isValid || isSubmitting}
                >
                  <span style={{ position: "relative", zIndex: 1 }}>
                    {isSubmitting ? "Saving..." : "Save and Proceed"}
                  </span>
                  {!isSubmitting && (
                    <div
                      className="filter-apply-button-icon"
                      style={{ position: "absolute", right: "0.75rem" }}
                    >
                      <Image
                        src="/icons/orange-circle-arrow.svg"
                        alt="Arrow in circle"
                        width={28}
                        height={28}
                        className="w-7 h-7"
                        unoptimized
                      />
                    </div>
                  )}
                </button>
              </div>
            </form>
          )}
        </>
      ) : (
        <>
          <div>
            <p className={styles.formSectionHeader}> Payment Details </p>
            <Image
              src={line}
              alt="line-svg"
              width={4}
              height={2}
              className={styles.line}
              style={{ marginBottom: "0" }}
            />
          </div>
          <PaymentDetails totalPrice={totalPrice} />
        </>
      )}
    </div>
  );
};

export default CheckoutForm;
