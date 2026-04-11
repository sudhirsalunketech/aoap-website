"use client";

import Checkbox from "@/components/common/form-fields/Checkbox";
import FormDatePicker from "@/components/common/form-fields/FormDatePicker";
import PasswordInput from "@/components/common/form-fields/PasswordInput";
import TextInput from "@/components/common/form-fields/TextInput";
import InputField from "@/components/common/InputField";
import SignUpPopup from "@/components/common/SignUpPopup";
import ToggleOption from "@/components/common/ToggleOption";
import careerPhoneStyles from "@/components/ui/styles/careerform.module.scss";
import { getRegionsForCountryName } from "@/lib/geo/checkoutStateOptions";
import { getAllPhoneDialCountryOptions } from "@/lib/phone/phoneDialCountryOptions";
import { splitProfileMobile } from "@/lib/utils/profilePhone";
import styles from "@/styles/scss/Checkout.module.scss";
import Image from "next/image";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  addressDetails,
  personalDetails,
  type FormField,
} from "../../../data/checkoutFormConfig";

// 1. Import RHF and Zod dependencies
import { Link } from "@/i18n/navigation";
import { createCheckoutSession, saveGuestDetails } from "@/lib/api/catalogs";
import {
  loginGuestWithMobile,
  resendOtp,
  signInGuest,
  verifyMobileLoginOtp,
  type MobileLoginResponse,
} from "@/lib/api/guests";
import {
  AUTH_RETURN_TO_KEY,
  AUTH_TOKEN_KEY,
  POST_STRIPE_BOOKING_ID_KEY,
} from "@/lib/constants";
import {
  apiIsoDobToFormDisplay,
  dobFormValueToApiIso,
  parseDobFormValue,
} from "@/lib/constants/dobFormat";
import {
  getCheckoutPhoneIso,
  isCheckoutPhoneValid,
  parseCheckoutNationalNumber,
  validateCheckoutLoginPhone,
} from "@/lib/phone/checkoutPhoneValidation";
import type { PhoneDialCountryOption } from "@/lib/phone/phoneDialCountryOptions";
import { showToast } from "@/lib/toast";
import { cn, getBaseUrl, setToLocalStorage } from "@/lib/utils";
import {
  fetchProfileThunk,
  selectIsAuthed,
  selectProfile,
  setTokenFromCallback,
} from "@/store/features/authSlice";
import {
  selectCartId,
  selectCartSessionToken,
  selectCartTotalPrice,
} from "@/store/features/cartSlice";
import {
  setGuestDetails,
  setGuestError,
  setGuestLoading,
  setGuestRequestPayload,
  type GuestDetails,
} from "@/store/features/guestSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  Control,
  Controller,
  FieldErrors,
  useForm,
  UseFormRegister,
  UseFormSetValue,
  useWatch,
} from "react-hook-form";
import { z } from "zod";

// Login form schema
const loginSchema = z.object({
  loginEmail: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  loginPassword: z.string().min(1, "Password is required."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// Define schema inline
const MIN_AGE = 18;
const NAME_MAX_LENGTH = 40;
const ADDRESS_MAX_LENGTH = 100;
const CITY_MAX_LENGTH = 90;
const POSTAL_CODE_MIN_LENGTH = 3;
const POSTAL_CODE_MAX_LENGTH = 10;
/** National-digit input cap; validity is enforced with libphonenumber-js. */
const PHONE_NATIONAL_INPUT_MAX_LENGTH = 20;
const VALIDATION_DELAY_MS = 900;
type CountryOption = PhoneDialCountryOption;

function defaultCheckoutLoginCountry(): CountryOption {
  const list = getAllPhoneDialCountryOptions();
  return list.find((c) => c.short === "US") ?? list[0];
}

const checkoutSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "First Name is required.")
      .max(
        NAME_MAX_LENGTH,
        `First Name must be at most ${NAME_MAX_LENGTH} characters.`
      )
      .regex(/^[A-Za-z\s-]+$/, "First Name can contain letters only."),
    lastName: z
      .string()
      .min(1, "Last Name is required.")
      .max(
        NAME_MAX_LENGTH,
        `Last Name must be at most ${NAME_MAX_LENGTH} characters.`
      )
      .regex(/^[A-Za-z\s-]+$/, "Last Name can contain letters only."),
    email: z
      .string()
      .min(1, "Email is required.")
      .email("Please enter a valid email address."),
    countryCode: z.string().min(1, "Select country code."),
    phoneCountryIso: z.string().min(2, "Select country code."),
    phone: z
      .string()
      .min(1, "Phone number is required.")
      .regex(/^\d+$/, "Phone number can contain numbers only.")
      .max(PHONE_NATIONAL_INPUT_MAX_LENGTH, "Phone number is too long."),
    dob: z
      .string()
      .min(1, "Date of birth is required.")
      .refine(
        (val) => !val || val === "" || parseDobFormValue(val) !== null,
        "Please enter a valid date of birth."
      )
      .refine((val) => {
        if (!val || val === "") return true;
        const dob = parseDobFormValue(val);
        if (!dob) return false;
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        if (
          today.getMonth() < dob.getMonth() ||
          (today.getMonth() === dob.getMonth() &&
            today.getDate() < dob.getDate())
        ) {
          age--;
        }
        return age >= MIN_AGE;
      }, `Must be at least ${MIN_AGE} years old to proceed.`),
    address1: z
      .string()
      .min(5, "Address Line 1 is required.")
      .max(
        ADDRESS_MAX_LENGTH,
        `Address Line 1 must be at most ${ADDRESS_MAX_LENGTH} characters.`
      ),
    address2: z
      .string()
      .max(
        ADDRESS_MAX_LENGTH,
        `Address Line 2 must be at most ${ADDRESS_MAX_LENGTH} characters.`
      )
      .optional(),
    city: z
      .string()
      .min(1, "City is required.")
      .max(
        CITY_MAX_LENGTH,
        `City must be at most ${CITY_MAX_LENGTH} characters.`
      )
      .regex(/^[A-Za-z\s]+$/, "City can contain letters and spaces only."),
    stateProvince: z.string().min(1, "State/Province is required."),
    postalCode: z
      .string()
      .min(
        POSTAL_CODE_MIN_LENGTH,
        `Postal/Zip Code must be at least ${POSTAL_CODE_MIN_LENGTH} characters.`
      )
      .max(
        POSTAL_CODE_MAX_LENGTH,
        `Postal/Zip Code must be at most ${POSTAL_CODE_MAX_LENGTH} characters.`
      )
      .regex(
        /^[A-Za-z0-9\- ]+$/,
        "Postal/Zip Code can contain letters, numbers, spaces and hyphens only."
      ),
    country: z.string().min(1, "Country is required."),
  })
  .superRefine((data, ctx) => {
    const iso = getCheckoutPhoneIso(data.countryCode, data.phoneCountryIso);
    if (!iso) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Select your country code from the list.",
        path: ["phoneCountryIso"],
      });
    } else if (
      !isCheckoutPhoneValid(data.countryCode, data.phone, data.phoneCountryIso)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid phone number for the selected country.",
        path: ["phone"],
      });
    }

    const regions = getRegionsForCountryName(data.country);
    if (!regions || regions.length === 0) return;
    const state = data.stateProvince.trim();
    if (!state || !regions.includes(state)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Please select a valid state or region for the selected country.",
        path: ["stateProvince"],
      });
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const CHECKOUT_PHONE_OTP_LEN = 6;
const CHECKOUT_PHONE_OTP_COOLDOWN_SEC = 60;

function extractTokenFromMobileLoginResponse(
  response?: MobileLoginResponse | Record<string, unknown> | null
): string | null {
  if (!response || typeof response !== "object") return null;
  const r = response as MobileLoginResponse & Record<string, unknown>;
  const nested = r.data as Record<string, unknown> | undefined;
  const directToken =
    r.token ??
    r.accessToken ??
    nested?.token ??
    nested?.accessToken ??
    (typeof r.access_token === "string" ? r.access_token : undefined);
  if (typeof directToken === "string" && directToken) return directToken;
  const redirectUrl =
    r.redirectUrl ?? nested?.redirectUrl ?? (nested?.redirect_url as string);
  if (!redirectUrl || typeof redirectUrl !== "string") return null;
  try {
    return new URL(redirectUrl).searchParams.get("token");
  } catch {
    return null;
  }
}

// Phone Field Component
const PhoneField: React.FC<{
  control: Control<CheckoutFormValues>;
  register: UseFormRegister<CheckoutFormValues>;
  setValue: UseFormSetValue<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues> | undefined;
  countryOptions: CountryOption[];
  readOnly?: boolean;
}> = ({ control, register, setValue, errors, countryOptions, readOnly }) => {
  const [hint, setHint] = useState<string | null>(null);
  const hintTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const phoneWrapperRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<HTMLSpanElement>(null);
  const [isCodeOpen, setIsCodeOpen] = useState<boolean>(false);
  const [dialPanelSearch, setDialPanelSearch] = useState("");
  const usCountry =
    countryOptions.find((country) => country.short === "US") ||
    countryOptions[0];
  const [selectedCountry, setSelectedCountry] =
    useState<CountryOption>(usCountry);
  const [selectWidth, setSelectWidth] = useState<number>(60);
  const selectedCode = useWatch({ control, name: "countryCode" });
  const selectedIso = useWatch({ control, name: "phoneCountryIso" });

  const filteredDialCountries = useMemo(() => {
    const q = dialPanelSearch.trim().toLowerCase();
    if (!q) return countryOptions;
    return countryOptions.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.short.toLowerCase().includes(q)
    );
  }, [countryOptions, dialPanelSearch]);

  const orderedDialCountries = useMemo(() => {
    const selectedKey = `${selectedCountry.code}|${selectedCountry.short}`;
    const selected = countryOptions.find(
      (c) => `${c.code}|${c.short}` === selectedKey
    );
    if (!selected) return filteredDialCountries;
    return [
      selected,
      ...filteredDialCountries.filter(
        (c) => `${c.code}|${c.short}` !== selectedKey
      ),
    ];
  }, [countryOptions, filteredDialCountries, selectedCountry]);

  const showHint = (msg: string) => {
    setHint(msg);
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    hintTimerRef.current = setTimeout(() => setHint(null), 2000);
  };

  useEffect(() => {
    if (!isCodeOpen) setDialPanelSearch("");
  }, [isCodeOpen]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        phoneWrapperRef.current &&
        !phoneWrapperRef.current.contains(event.target as Node)
      ) {
        setIsCodeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    if (selectedCode && selectedIso) {
      const matched = countryOptions.find(
        (c) => c.code === selectedCode && c.short === selectedIso
      );
      if (
        matched &&
        (matched.code !== selectedCountry.code ||
          matched.short !== selectedCountry.short)
      ) {
        setSelectedCountry(matched);
        return;
      }
    }
    if (!measureRef.current) return;
    const text = `${selectedCountry.code} (${selectedCountry.short})`;
    measureRef.current.textContent = text;
    setSelectWidth(Math.max(60, measureRef.current.offsetWidth + 28));
  }, [selectedCode, selectedIso, countryOptions, selectedCountry]);

  const phoneRowHasError = Boolean(
    errors?.countryCode || errors?.phoneCountryIso || errors?.phone
  );

  return (
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>
        Phone Number<span className="text-red-600">*</span>
      </label>
      <div
        ref={phoneWrapperRef}
        className={`relative ${styles.phoneWrapper} ${readOnly ? styles.readOnlyFieldSurface : ""}`}
        style={phoneRowHasError ? { borderColor: "#ff0000" } : undefined}
      >
        <input type="hidden" {...register("phoneCountryIso")} />
        <span
          ref={measureRef}
          className={careerPhoneStyles.measureSpan}
          aria-hidden="true"
        />
        <Controller
          name="countryCode"
          control={control}
          render={({ field }) => (
            <>
              <div
                className={careerPhoneStyles.countryDropdown}
                style={{ width: selectWidth, alignSelf: "stretch" }}
              >
                <button
                  type="button"
                  className={`${careerPhoneStyles.countryTrigger} ${readOnly ? styles.readOnlyFieldSurface : ""}`}
                  onClick={() => !readOnly && setIsCodeOpen((prev) => !prev)}
                  disabled={readOnly}
                  aria-expanded={isCodeOpen}
                  aria-haspopup="true"
                >
                  <span className={careerPhoneStyles.countryTriggerText}>
                    {selectedCountry.code} ({selectedCountry.short})
                  </span>
                  <span
                    className={`${careerPhoneStyles.countryArrow} ${isCodeOpen ? careerPhoneStyles.arrowOpen : ""}`}
                  >
                    <Image
                      src="/images/svg/BlackArrow-dropDown.svg"
                      alt=""
                      width={9}
                      height={9}
                    />
                  </span>
                </button>
              </div>
              {isCodeOpen && !readOnly && (
                <div
                  className={`${careerPhoneStyles.countryPanel} ${styles.phoneDialDropdownFullWidth}`}
                >
                  <div className={styles.phoneDialPanelSearchWrap}>
                    <input
                      type="text"
                      className={styles.phoneDialPanelSearch}
                      value={dialPanelSearch}
                      onChange={(e) => setDialPanelSearch(e.target.value)}
                      placeholder="Search country code"
                      aria-label="Search country calling codes"
                      onClick={(e) => e.stopPropagation()}
                      onMouseDown={(e) => e.stopPropagation()}
                    />
                  </div>
                  {orderedDialCountries.map((country) => {
                    const isSelected =
                      selectedCountry.code === country.code &&
                      selectedCountry.short === country.short;
                    return (
                      <button
                        key={country.short}
                        type="button"
                        className={`${careerPhoneStyles.countryOption} ${isSelected ? careerPhoneStyles.countryOptionSelected : ""}`}
                        onClick={() => {
                          setSelectedCountry(country);
                          field.onChange(country.code);
                          setValue("phoneCountryIso", country.short, {
                            shouldValidate: true,
                            shouldDirty: true,
                            shouldTouch: true,
                          });
                          field.onBlur();
                          setIsCodeOpen(false);
                        }}
                      >
                        <span className={careerPhoneStyles.countryOptionCode}>
                          {country.code} ({country.short})
                        </span>
                        <span className={careerPhoneStyles.countryOptionName}>
                          {country.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        />
        <input
          type="text"
          placeholder="Phone number"
          {...register("phone")}
          className={`${styles.phoneInput} ${readOnly ? styles.readOnlyFieldSurface : ""}`}
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={PHONE_NATIONAL_INPUT_MAX_LENGTH}
          onFocus={() => setIsCodeOpen(false)}
          onKeyDown={(e) => {
            if (
              e.key.length === 1 &&
              !/[0-9]/.test(e.key) &&
              !e.ctrlKey &&
              !e.metaKey
            ) {
              e.preventDefault();
              showHint("Special characters are not allowed");
            }
          }}
          onInput={(e) => {
            const target = e.currentTarget;
            const cleaned = target.value
              .replace(/\D/g, "")
              .slice(0, PHONE_NATIONAL_INPUT_MAX_LENGTH);
            if (cleaned !== target.value) {
              showHint("Special characters are not allowed");
            }
            target.value = cleaned;
          }}
          readOnly={readOnly}
        />
      </div>
      {errors?.phone && (
        <p className={styles.fieldErrorText}>{errors.phone.message}</p>
      )}
      {errors?.countryCode && (
        <p className={styles.fieldErrorText}>{errors.countryCode.message}</p>
      )}
      {errors?.phoneCountryIso && (
        <p className={styles.fieldErrorText}>
          {errors.phoneCountryIso.message}
        </p>
      )}
      {!errors?.phone && hint && <p className={styles.fieldHintText}>{hint}</p>}
    </div>
  );
};

const DobField: React.FC<{
  control: Control<CheckoutFormValues>;
  register: UseFormRegister<CheckoutFormValues>;
  setValue: UseFormSetValue<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues> | undefined;
  readOnly?: boolean;
}> = ({ control, register, setValue, errors, readOnly }) => {
  const selectedDob = useWatch({ control, name: "dob" });

  return (
    <FormDatePicker
      value={selectedDob}
      onChange={(next) =>
        setValue("dob", next, {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        })
      }
      label={"Date of Birth"}
      labelClassName={styles.formLabel}
      isFieldRequired={true}
      fieldWrapperClassName={cn(
        styles.formGroup,
        styles.checkoutDobFieldWrapper
      )}
      triggerButtonClassName={`${styles.phoneWrapper} ${readOnly ? styles.readOnlyFieldSurface : ""}`}
      triggerButtonStyle={{
        width: "100%",
        minHeight: "44px",
        justifyContent: "space-between",
      }}
      displayTextClassName={styles.phoneInput}
      errorMessage={errors?.dob?.message as string | undefined}
      readOnly={readOnly}
    >
      <input type="hidden" {...register("dob")} />
    </FormDatePicker>
  );
};

// Payment Details Component
const PaymentDetails: React.FC<{
  totalPrice: number;
}> = ({ totalPrice }) => {
  const cartId = useAppSelector(selectCartId);
  const cartSessionToken = useAppSelector(selectCartSessionToken);
  const locale = useLocale();
  const [paymentOption, setPaymentOption] = useState<
    "full" | "deposit" | "custom"
  >("full");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState<boolean>(true);
  const [promoCode, setPromoCode] = useState<string>("");
  const [agreeToTerms, setAgreeToTerms] = useState<boolean>(true);
  const [emailUpdates, setEmailUpdates] = useState<boolean>(true);
  const [isProcessingPayment, setIsProcessingPayment] =
    useState<boolean>(false);

  const depositAmount = 5000;
  const loyaltyDiscount = 32;
  const loyaltyPoints = 3200;

  const handlePayNow = async () => {
    if (!cartId) {
      console.error("Cart ID is not available");
      return;
    }

    if (!cartSessionToken) {
      console.error("Session token is not available from cart");
      return;
    }

    if (!agreeToTerms) {
      return;
    }

    setIsProcessingPayment(true);

    try {
      const baseUrl = getBaseUrl();
      const successUrl = `${baseUrl}/${locale}/booking-confirmation`;
      const cancelUrl = `${baseUrl}/${locale}/checkout-page?payment=failed`;

      const payload = {
        cartId,
        sessionToken: cartSessionToken,
        successUrl,
        cancelUrl,
      };

      setToLocalStorage("checkoutSessionToken", cartSessionToken);
      setToLocalStorage("checkoutAmountTotal", totalPrice);

      const response = await createCheckoutSession(payload);

      const bookingIdFromSession =
        response?.bookingId != null && String(response.bookingId).trim() !== ""
          ? String(response.bookingId).trim()
          : "";
      if (bookingIdFromSession) {
        setToLocalStorage(POST_STRIPE_BOOKING_ID_KEY, bookingIdFromSession);
      }

      if (response?.checkoutUrl) {
        window.location.replace(response.checkoutUrl);
        return;
      } else {
        console.error("No checkoutUrl found in response:", response);
        setIsProcessingPayment(false);
      }
    } catch (error) {
      console.error("Error creating checkout session:", error);
      setIsProcessingPayment(false);
      showToast.error(
        "Payment Error",
        "Failed to initiate payment. Please try again."
      );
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
          heading="Amount"
          description="Pay the amount now and complete your booking"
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

      {/* <hr className={styles.paymentDivider} />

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
      </div> */}

      {/* <hr className={styles.paymentDivider} />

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
      </div> */}

      {/* Use Loyalty Points */}
      {/* <div className={styles.loyaltyPointsSection}>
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
      </div> */}

      {/* Promo Code */}
      {/* <div className={styles.promoCodeSection}>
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
      </div> */}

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
  const rawIsAuthed = useAppSelector(selectIsAuthed);
  const profile = useAppSelector(selectProfile);
  const dispatch = useAppDispatch();

  const [authMounted, setAuthMounted] = useState<boolean>(false);
  const isAuthed = authMounted && rawIsAuthed;

  useEffect(() => {
    setAuthMounted(true);
    if (!rawIsAuthed) return;
    void dispatch(fetchProfileThunk());
  }, [rawIsAuthed, dispatch]);

  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("payment");

  // Tab state — auto-open payment tab when returning from a failed payment
  const [activeTab, setActiveTab] = useState<"info" | "payment">(
    paymentStatus === "failed" ? "payment" : "info"
  );

  useEffect(() => {
    if (paymentStatus === "failed") {
      showToast.error(
        "Payment Failed",
        "Your payment could not be completed. Please try again.",
        { duration: 10000 }
      );
      const url = new URL(window.location.href);
      url.searchParams.delete("payment");
      window.history.replaceState({}, "", url.pathname + url.search);
    }
  }, [paymentStatus]);

  // Login mode toggle (phone first to match checkout mock)
  const [loginMode, setLoginMode] = useState<"phone" | "email">("phone");

  const [checkoutLoginSelectedCountry, setCheckoutLoginSelectedCountry] =
    useState<CountryOption>(() => defaultCheckoutLoginCountry());
  const checkoutLoginPhoneWrapperRef = useRef<HTMLDivElement>(null);
  const checkoutLoginMeasureRef = useRef<HTMLSpanElement>(null);
  const [checkoutLoginCodeOpen, setCheckoutLoginCodeOpen] = useState(false);
  const [checkoutLoginDialSearch, setCheckoutLoginDialSearch] = useState("");
  const [checkoutLoginSelectWidth, setCheckoutLoginSelectWidth] =
    useState<number>(72);
  const [checkoutLoginPhoneDigits, setCheckoutLoginPhoneDigits] =
    useState<string>("");
  const [checkoutPhoneLoginStep, setCheckoutPhoneLoginStep] = useState<
    "phone" | "otp"
  >("phone");
  const [checkoutPhoneOtp, setCheckoutPhoneOtp] = useState<string[]>(() =>
    Array.from({ length: CHECKOUT_PHONE_OTP_LEN }, () => "")
  );
  const checkoutPhoneOtpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [checkoutPhoneOtpTimer, setCheckoutPhoneOtpTimer] = useState(0);
  const [checkoutPhoneOtpToken, setCheckoutPhoneOtpToken] = useState<
    string | null
  >(null);
  const [checkoutPhoneLoginFullMobile, setCheckoutPhoneLoginFullMobile] =
    useState("");
  const [checkoutSendingPhoneOtp, setCheckoutSendingPhoneOtp] = useState(false);
  const [checkoutVerifyingPhoneOtp, setCheckoutVerifyingPhoneOtp] =
    useState(false);
  const [checkoutResendingPhoneOtp, setCheckoutResendingPhoneOtp] =
    useState(false);
  const [
    checkoutPhoneLoginReentryFromOtp,
    setCheckoutPhoneLoginReentryFromOtp,
  ] = useState(false);

  const resetCheckoutPhoneLogin = useCallback(() => {
    setCheckoutLoginSelectedCountry(defaultCheckoutLoginCountry());
    setCheckoutLoginCodeOpen(false);
    setCheckoutLoginPhoneDigits("");
    setCheckoutPhoneLoginStep("phone");
    setCheckoutPhoneOtp(
      Array.from({ length: CHECKOUT_PHONE_OTP_LEN }, () => "")
    );
    setCheckoutPhoneOtpTimer(0);
    setCheckoutPhoneOtpToken(null);
    setCheckoutPhoneLoginFullMobile("");
    setCheckoutPhoneLoginReentryFromOtp(false);
    setCheckoutLoginDialSearch("");
  }, []);

  useEffect(() => {
    if (!checkoutLoginCodeOpen) setCheckoutLoginDialSearch("");
  }, [checkoutLoginCodeOpen]);

  useEffect(() => {
    if (!checkoutLoginMeasureRef.current) return;
    const text = `${checkoutLoginSelectedCountry.code} (${checkoutLoginSelectedCountry.short})`;
    checkoutLoginMeasureRef.current.textContent = text;
    setCheckoutLoginSelectWidth(
      checkoutLoginMeasureRef.current.offsetWidth + 28
    );
  }, [checkoutLoginSelectedCountry]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        checkoutLoginPhoneWrapperRef.current &&
        !checkoutLoginPhoneWrapperRef.current.contains(e.target as Node)
      ) {
        setCheckoutLoginCodeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (checkoutPhoneLoginStep !== "otp") return;
    const interval = setInterval(() => {
      setCheckoutPhoneOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [checkoutPhoneLoginStep]);

  const getCheckoutPhoneOtpAuthToken = () =>
    checkoutPhoneOtpToken ??
    (typeof window !== "undefined"
      ? localStorage.getItem(AUTH_TOKEN_KEY)
      : null) ??
    undefined;

  const handleCheckoutPhoneOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...checkoutPhoneOtp];
    next[index] = digit;
    setCheckoutPhoneOtp(next);
    if (digit && index < CHECKOUT_PHONE_OTP_LEN - 1) {
      checkoutPhoneOtpRefs.current[index + 1]?.focus();
    }
  };

  const handleCheckoutPhoneOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !checkoutPhoneOtp[index] && index > 0) {
      checkoutPhoneOtpRefs.current[index - 1]?.focus();
    }
  };

  const handleCheckoutPhoneOtpPaste = (
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CHECKOUT_PHONE_OTP_LEN);
    const next = Array.from({ length: CHECKOUT_PHONE_OTP_LEN }, () => "");
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i] ?? "";
    }
    setCheckoutPhoneOtp(next);
    const focusIdx = Math.min(
      Math.max(pasted.length - 1, 0),
      CHECKOUT_PHONE_OTP_LEN - 1
    );
    checkoutPhoneOtpRefs.current[focusIdx]?.focus();
  };

  const handleCheckoutSendPhoneOtp = async () => {
    if (checkoutSendingPhoneOtp) return;
    const { value: digits, error } = validateCheckoutLoginPhone(
      checkoutLoginSelectedCountry.code,
      checkoutLoginPhoneDigits,
      checkoutLoginSelectedCountry.short
    );
    if (!digits) {
      showToast.error("Error!", error);
      return;
    }
    setCheckoutSendingPhoneOtp(true);
    try {
      const fullMobile = `${checkoutLoginSelectedCountry.code}${digits}`;
      const response = await loginGuestWithMobile({ mobile: fullMobile });
      const token = extractTokenFromMobileLoginResponse(response);
      if (token) {
        localStorage.setItem(AUTH_TOKEN_KEY, token);
        dispatch(setTokenFromCallback(token));
        setCheckoutPhoneOtpToken(token);
      } else {
        setCheckoutPhoneOtpToken(null);
      }
      setCheckoutPhoneLoginFullMobile(fullMobile);
      setCheckoutPhoneOtp(
        Array.from({ length: CHECKOUT_PHONE_OTP_LEN }, () => "")
      );
      setCheckoutLoginCodeOpen(false);
      setCheckoutPhoneLoginStep("otp");
      setCheckoutPhoneOtpTimer(CHECKOUT_PHONE_OTP_COOLDOWN_SEC);
      showToast.success("Success!", "OTP has been sent successfully.");
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      const message =
        error?.response?.data?.message ||
        "Failed to send OTP. Please try again.";
      showToast.error("Error!", message);
    } finally {
      setCheckoutSendingPhoneOtp(false);
    }
  };

  const handleCheckoutResendPhoneOtp = async () => {
    if (checkoutPhoneOtpTimer > 0 || checkoutResendingPhoneOtp) return;
    if (!checkoutPhoneLoginFullMobile) return;
    setCheckoutResendingPhoneOtp(true);
    try {
      const sessionToken = getCheckoutPhoneOtpAuthToken();
      try {
        await resendOtp({ type: "PHONE" }, sessionToken);
      } catch {
        const response = await loginGuestWithMobile({
          mobile: checkoutPhoneLoginFullMobile,
        });
        const token = extractTokenFromMobileLoginResponse(response);
        if (token) {
          localStorage.setItem(AUTH_TOKEN_KEY, token);
          dispatch(setTokenFromCallback(token));
          setCheckoutPhoneOtpToken(token);
        }
      }
      setCheckoutPhoneOtp(
        Array.from({ length: CHECKOUT_PHONE_OTP_LEN }, () => "")
      );
      setCheckoutPhoneOtpTimer(CHECKOUT_PHONE_OTP_COOLDOWN_SEC);
      showToast.success("Success!", "A new OTP has been sent.");
    } catch {
      showToast.error("Error!", "Failed to resend OTP. Please try again.");
    } finally {
      setCheckoutResendingPhoneOtp(false);
    }
  };

  const handleCheckoutEditLoginPhone = () => {
    setCheckoutPhoneLoginReentryFromOtp(true);
    setCheckoutPhoneLoginStep("phone");
    setCheckoutPhoneOtp(
      Array.from({ length: CHECKOUT_PHONE_OTP_LEN }, () => "")
    );
    setCheckoutPhoneOtpTimer(0);
    setCheckoutLoginCodeOpen(false);
  };

  const handleCheckoutVerifyPhoneOtp = async () => {
    if (checkoutVerifyingPhoneOtp) return;
    const otp = checkoutPhoneOtp.join("");
    if (otp.length !== CHECKOUT_PHONE_OTP_LEN) {
      showToast.error("Error!", "Please enter the full OTP.");
      return;
    }
    setCheckoutVerifyingPhoneOtp(true);
    try {
      const response = await verifyMobileLoginOtp(
        { mobile: checkoutPhoneLoginFullMobile, otp },
        getCheckoutPhoneOtpAuthToken()
      );
      const token = extractTokenFromMobileLoginResponse(response);
      if (token) {
        localStorage.setItem(AUTH_TOKEN_KEY, token);
        dispatch(setTokenFromCallback(token));
      }
      try {
        await dispatch(fetchProfileThunk()).unwrap();
      } catch {
        // non-blocking
      }
      showToast.success("Success!", "Logged in successfully.");
      resetCheckoutPhoneLogin();
    } catch {
      showToast.error("Error!", "OTP verification failed. Please try again.");
    } finally {
      setCheckoutVerifyingPhoneOtp(false);
    }
  };

  const isCheckoutPhoneOtpComplete = checkoutPhoneOtp.every((d) => d !== "");

  const countryOptions = useMemo(() => getAllPhoneDialCountryOptions(), []);
  const countryCodeOptions = useMemo(
    () => [...new Set(countryOptions.map((c) => c.code))].sort(),
    [countryOptions]
  );
  const checkoutLoginFilteredCountries = useMemo(() => {
    const q = checkoutLoginDialSearch.trim().toLowerCase();
    if (!q) return countryOptions;
    return countryOptions.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.short.toLowerCase().includes(q)
    );
  }, [countryOptions, checkoutLoginDialSearch]);

  const checkoutLoginOrderedCountries = useMemo(() => {
    const selectedKey = `${checkoutLoginSelectedCountry.code}|${checkoutLoginSelectedCountry.short}`;
    const selected = countryOptions.find(
      (c) => `${c.code}|${c.short}` === selectedKey
    );
    if (!selected) return checkoutLoginFilteredCountries;
    return [
      selected,
      ...checkoutLoginFilteredCountries.filter(
        (c) => `${c.code}|${c.short}` !== selectedKey
      ),
    ];
  }, [
    countryOptions,
    checkoutLoginFilteredCountries,
    checkoutLoginSelectedCountry,
  ]);

  // Split fields for rendering
  const phoneFieldIndex = personalDetails.findIndex(
    (f) => f.id === "countryCode"
  );
  const fieldsBeforePhone = personalDetails
    .slice(0, phoneFieldIndex)
    .filter((field) => field.id !== "dob");
  const fieldsAfterPhone = personalDetails.slice(phoneFieldIndex + 2);

  const getFieldValidationProps = (fieldId: FormField["id"]) => {
    if (fieldId === "firstName" || fieldId === "lastName") {
      return {
        allowPattern: /[A-Za-z\s-]/,
        maxLength: NAME_MAX_LENGTH,
        hintMessage: "Special characters are not allowed",
        casing: "titlecase" as const,
      };
    }

    if (fieldId === "dob") {
      return {
        allowPattern: /[0-9-]/,
        maxLength: 10,
        hintMessage: "Use MM-DD-YYYY",
      };
    }

    if (fieldId === "email") {
      return {
        allowPattern: /[A-Za-z0-9@._+\-']/,
        maxLength: 120,
        hintMessage: "Only English characters are allowed",
        casing: "lowercase" as const,
      };
    }

    if (fieldId === "address1" || fieldId === "address2") {
      return {
        allowPattern: /[A-Za-z0-9\s,.'#/\-]/,
        maxLength: ADDRESS_MAX_LENGTH,
        hintMessage: "Special characters are not allowed",
      };
    }

    if (fieldId === "city") {
      return {
        allowPattern: /[A-Za-z\s]/,
        maxLength: CITY_MAX_LENGTH,
        hintMessage: "Special characters are not allowed",
        casing: "titlecase" as const,
      };
    }

    if (fieldId === "state") {
      return {
        allowPattern: /[A-Za-z\s\-'.]/,
        maxLength: CITY_MAX_LENGTH,
        hintMessage: "Special characters are not allowed",
        casing: "titlecase" as const,
      };
    }

    if (fieldId === "zip") {
      return {
        allowPattern: /[A-Za-z0-9\- ]/,
        maxLength: POSTAL_CODE_MAX_LENGTH,
        hintMessage: "Only letters, numbers, spaces and hyphens are allowed",
      };
    }

    return {};
  };

  // Initialize React Hook Form with Zod resolver
  // Pre-fill from profile if user is logged in
  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    getValues,
    formState: { errors, isValid },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    delayError: VALIDATION_DELAY_MS,
    defaultValues: (() => {
      const {
        countryCode: profileDial,
        nationalNumber,
        phoneCountryIso,
      } = splitProfileMobile(profile?.mobile);
      return {
        firstName: profile?.firstName || "",
        lastName: profile?.lastName || "",
        email: profile?.email || "",
        phone: nationalNumber,
        countryCode: profileDial,
        phoneCountryIso,
        address1: profile?.addressLine1 || "",
        address2: profile?.addressLine2 || "",
        city: profile?.city || "",
        stateProvince: profile?.state || "",
        postalCode: profile?.postalCode || "",
        country: profile?.country?.trim() || "United States",
        dob: profile?.dob ? apiIsoDobToFormDisplay(profile.dob) : "",
      };
    })(),
  });

  useEffect(() => {
    if (!profile) return;
    reset((prev) => {
      const {
        countryCode: dial,
        nationalNumber,
        phoneCountryIso,
      } = splitProfileMobile(profile.mobile);
      return {
        ...prev,
        firstName: profile.firstName || prev.firstName,
        lastName: profile.lastName || prev.lastName,
        email: profile.email || prev.email,
        ...(profile.mobile
          ? {
              phone: nationalNumber,
              countryCode: dial,
              phoneCountryIso,
            }
          : {}),
        dob: profile.dob ? apiIsoDobToFormDisplay(profile.dob) : prev.dob,
        address1: profile.addressLine1 ?? prev.address1,
        address2: profile.addressLine2 ?? prev.address2,
        city: profile.city ?? prev.city,
        stateProvince: profile.state ?? prev.stateProvince,
        postalCode: profile.postalCode ?? prev.postalCode,
        country: profile.country?.trim() || prev.country,
      };
    });
  }, [profile, reset]);

  const selectedCountry = watch("country");
  const mergedStateField = useMemo(() => {
    const base = addressDetails.find((f) => f.id === "state");
    if (!base) return null;
    const regions = getRegionsForCountryName(selectedCountry || "");
    if (!regions || regions.length === 0) {
      return { ...base, type: "text" as const, options: [] };
    }
    return { ...base, type: "select" as const, options: regions };
  }, [selectedCountry]);

  useEffect(() => {
    const regions = getRegionsForCountryName(selectedCountry || "");
    if (!regions || regions.length === 0) return;
    const current = getValues("stateProvince");
    if (current && !regions.includes(current)) {
      setValue("stateProvince", "", {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }, [selectedCountry, getValues, setValue]);

  /** RHF `isValid` can stay false with `delayError` + resolver; mirror Zod for the CTA. */
  const formValues = watch();
  const isFormSubmittable = checkoutSchema.safeParse(formValues).success;

  // Login form (for the login section)
  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const [isGuest, setIsGuest] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (isGuest || loginMode !== "phone") {
      resetCheckoutPhoneLogin();
    }
  }, [isGuest, loginMode, resetCheckoutPhoneLogin]);

  const handleGoogleLogin = () => {
    const apiBase =
      process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9191/api";
    const callbackUrl = `${window.location.origin}/callback`;
    const googleAuthUrl = `${apiBase}/auth/google/callback?state=${callbackUrl}&url=${callbackUrl}`;
    localStorage.setItem(AUTH_RETURN_TO_KEY, window.location.pathname);
    window.location.href = googleAuthUrl;
  };

  const onLoginSubmit = async (data: LoginFormValues) => {
    try {
      const response = await signInGuest({
        email: data.loginEmail,
        password: data.loginPassword,
      });

      // Extract token from redirectUrl
      if (response.redirectUrl) {
        const url = new URL(response.redirectUrl);
        const token = url.searchParams.get("token");
        if (token) {
          localStorage.setItem(AUTH_TOKEN_KEY, token);
          dispatch(setTokenFromCallback(token));
        }
      }

      // Fetch and store normalized profile in Redux (also stores guestId in localStorage)
      try {
        await dispatch(fetchProfileThunk()).unwrap();
      } catch {
        // Non-blocking
      }

      showToast.success("Success!", "Logged in successfully.");
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      const message =
        error?.response?.data?.message ||
        "Invalid email or password. Please try again.";
      showToast.error("Error!", message);
    }
  };

  const onSubmit = async (data: CheckoutFormValues) => {
    console.log("onSubmit data: -> ", data);
    if (!cartId) {
      console.error("Cart ID is not available");
      return;
    }

    setIsSubmitting(true);
    dispatch(setGuestLoading(true));
    dispatch(setGuestError(null));

    try {
      const normalized = parseCheckoutNationalNumber(
        data.countryCode,
        data.phone,
        data.phoneCountryIso
      );
      const nationalDigits = normalized?.nationalNumber ?? data.phone;
      const fullPhone = `${data.countryCode}${nationalDigits}`;

      // Form state is MM-dd-yyyy; API expects yyyy-MM-dd
      let formattedDob = "";
      if (data.dob) {
        formattedDob = dobFormValueToApiIso(data.dob) ?? "";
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
          <div className="flex items-center justify-between">
            <p className={styles.formSectionHeader}> Your Information </p>
            {isAuthed && (
              <Link
                href="/account/profile"
                className={`text-sm font-medium underline hover:opacity-80 ${styles.accountEditLink}`}
              >
                <span className={`material-symbols-outlined text-20`}>
                  edit
                </span>
                Edit
              </Link>
            )}
          </div>
          <hr className={styles.line} />

          {/* Only show toggle and login section if user is NOT logged in */}
          {!isAuthed && (
            <>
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
                  heading="Log in or Sign up to book"
                  description="Checkout faster with saved details"
                  isActive={!isGuest}
                  onClick={() => setIsGuest(false)}
                />
              </div>

              {/* Login/Signup Form - Show when isGuest is false */}
              {!isGuest && (
                <div className={styles.loginSignupForm}>
                  {/* Left Section - Email or Phone Login */}
                  <div className={styles.loginLeftSection}>
                    {loginMode === "email" && (
                      <form onSubmit={handleLoginSubmit(onLoginSubmit)}>
                        <div className={styles.formGroup}>
                          <TextInput
                            label="Email Id"
                            placeholder="Enter your email"
                            required
                            inputWrapperClassName={styles.phoneWrapper}
                            inputClassName={styles.phoneInput}
                            {...registerLogin("loginEmail")}
                            error={loginErrors.loginEmail?.message}
                          />
                        </div>

                        <div className={`${styles.formGroup} mt-4`}>
                          <PasswordInput
                            label="Password"
                            placeholder="Enter your password"
                            required
                            inputWrapperClassName={styles.phoneWrapper}
                            inputClassName={styles.phoneInput}
                            {...registerLogin("loginPassword")}
                            error={loginErrors.loginPassword?.message}
                          />
                        </div>

                        <div className={`${styles.loginContinueButton} mt-6`}>
                          <button
                            type="submit"
                            className="filter-apply-button w-full"
                            style={{
                              justifyContent: "center",
                              position: "relative",
                            }}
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
                      </form>
                    )}

                    {loginMode === "phone" && (
                      <>
                        <div className={styles.formGroup}>
                          <div className="flex items-center justify-between gap-3 mb-1">
                            <label
                              className={`${styles.formLabel} !mb-0 inline-block`}
                            >
                              Phone No.<span className="text-red-600">*</span>
                            </label>
                            {checkoutPhoneLoginStep === "otp" && (
                              <button
                                type="button"
                                onClick={handleCheckoutEditLoginPhone}
                                className={styles.loginPhoneEditButton}
                              >
                                <span
                                  className={`material-symbols-outlined ${styles.loginPhoneEditIcon}`}
                                  aria-hidden
                                >
                                  edit
                                </span>
                                Edit
                              </button>
                            )}
                          </div>
                          <div
                            ref={checkoutLoginPhoneWrapperRef}
                            className={`relative ${styles.phoneWrapper} ${
                              checkoutPhoneLoginStep === "otp"
                                ? styles.phoneLoginFieldsDisabled
                                : ""
                            }`}
                          >
                            <span
                              ref={checkoutLoginMeasureRef}
                              className={careerPhoneStyles.measureSpan}
                              aria-hidden="true"
                            />
                            <div
                              className={careerPhoneStyles.countryDropdown}
                              style={{
                                width: checkoutLoginSelectWidth,
                                alignSelf: "stretch",
                              }}
                            >
                              <button
                                type="button"
                                className={careerPhoneStyles.countryTrigger}
                                onClick={() =>
                                  checkoutPhoneLoginStep !== "otp" &&
                                  setCheckoutLoginCodeOpen((prev) => !prev)
                                }
                                disabled={checkoutPhoneLoginStep === "otp"}
                                aria-expanded={checkoutLoginCodeOpen}
                                aria-haspopup="true"
                              >
                                <span
                                  className={
                                    careerPhoneStyles.countryTriggerText
                                  }
                                >
                                  {checkoutLoginSelectedCountry.code} (
                                  {checkoutLoginSelectedCountry.short})
                                </span>
                                <span
                                  className={`${careerPhoneStyles.countryArrow} ${
                                    checkoutLoginCodeOpen
                                      ? careerPhoneStyles.arrowOpen
                                      : ""
                                  }`}
                                >
                                  <Image
                                    src="/images/svg/BlackArrow-dropDown.svg"
                                    alt=""
                                    width={9}
                                    height={9}
                                  />
                                </span>
                              </button>
                            </div>
                            {checkoutLoginCodeOpen &&
                              checkoutPhoneLoginStep !== "otp" && (
                                <div
                                  className={`${careerPhoneStyles.countryPanel} ${styles.phoneDialDropdownFullWidth}`}
                                >
                                  <div
                                    className={styles.phoneDialPanelSearchWrap}
                                  >
                                    <span
                                      className={`material-symbols-outlined ${styles.phoneDialPanelSearchIcon}`}
                                      aria-hidden
                                    >
                                      search
                                    </span>
                                    <input
                                      type="text"
                                      className={styles.phoneDialPanelSearch}
                                      value={checkoutLoginDialSearch}
                                      onChange={(e) =>
                                        setCheckoutLoginDialSearch(
                                          e.target.value
                                        )
                                      }
                                      placeholder="Search country or code"
                                      aria-label="Search country calling codes"
                                      onClick={(e) => e.stopPropagation()}
                                      onMouseDown={(e) => e.stopPropagation()}
                                    />
                                  </div>
                                  {checkoutLoginOrderedCountries.map((c) => {
                                    const isSelected =
                                      checkoutLoginSelectedCountry.code ===
                                        c.code &&
                                      checkoutLoginSelectedCountry.short ===
                                        c.short;
                                    return (
                                      <button
                                        key={c.short}
                                        type="button"
                                        onClick={() => {
                                          setCheckoutLoginSelectedCountry(c);
                                          setCheckoutLoginCodeOpen(false);
                                        }}
                                        className={`${careerPhoneStyles.countryOption} ${
                                          isSelected
                                            ? careerPhoneStyles.countryOptionSelected
                                            : ""
                                        }`}
                                      >
                                        <span
                                          className={
                                            careerPhoneStyles.countryOptionCode
                                          }
                                        >
                                          {c.code} ({c.short})
                                        </span>
                                        <span
                                          className={
                                            careerPhoneStyles.countryOptionName
                                          }
                                        >
                                          {c.name}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            <input
                              type="tel"
                              placeholder="512-670-3358"
                              className={styles.phoneInput}
                              value={checkoutLoginPhoneDigits}
                              onChange={(e) => {
                                const cleaned = e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, PHONE_NATIONAL_INPUT_MAX_LENGTH);
                                setCheckoutLoginPhoneDigits(cleaned);
                              }}
                              disabled={checkoutPhoneLoginStep === "otp"}
                              inputMode="numeric"
                              autoComplete="tel-national"
                              onFocus={() => setCheckoutLoginCodeOpen(false)}
                              onKeyDown={(e) => {
                                if (
                                  e.key.length === 1 &&
                                  !/[0-9]/.test(e.key) &&
                                  !e.ctrlKey &&
                                  !e.metaKey
                                ) {
                                  e.preventDefault();
                                }
                              }}
                            />
                          </div>
                        </div>

                        <p className={styles.phoneInfoText}>
                          We&apos;ll call or text you to confirm your number.
                          Standard message and data rates apply.{" "}
                          <Link
                            href="/privacy-policy"
                            className={styles.privacyLink}
                          >
                            Privacy Policy
                          </Link>
                        </p>

                        {checkoutPhoneLoginStep === "otp" && (
                          <div className={styles.checkoutOtpSection}>
                            <p className={styles.checkoutOtpLabel}>
                              Enter OTP
                              <span className="text-red-600">*</span>
                            </p>
                            <div className={styles.checkoutOtpInputs}>
                              {checkoutPhoneOtp.map((digit, i) => (
                                <div
                                  key={`checkout-phone-otp-${i}`}
                                  className={styles.checkoutOtpDigitWrap}
                                >
                                  <input
                                    ref={(el) => {
                                      checkoutPhoneOtpRefs.current[i] = el;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) =>
                                      handleCheckoutPhoneOtpChange(
                                        i,
                                        e.target.value
                                      )
                                    }
                                    onKeyDown={(e) =>
                                      handleCheckoutPhoneOtpKeyDown(i, e)
                                    }
                                    onPaste={handleCheckoutPhoneOtpPaste}
                                    className={`${styles.checkoutOtpDigit} ${
                                      digit ? styles.checkoutOtpDigitFilled : ""
                                    }`}
                                    aria-label={`OTP digit ${i + 1}`}
                                  />
                                </div>
                              ))}
                            </div>
                            <div className={styles.checkoutOtpResendRow}>
                              <div className={styles.checkoutOtpTimer}>
                                <span
                                  className={`${styles.checkoutOtpClock} material-symbols-outlined`}
                                  aria-hidden
                                >
                                  schedule
                                </span>
                                <span className={styles.checkoutOtpTimerValue}>
                                  {checkoutPhoneOtpTimer}s
                                </span>
                              </div>
                              <button
                                type="button"
                                className={styles.checkoutOtpResendBtn}
                                disabled={
                                  checkoutPhoneOtpTimer > 0 ||
                                  checkoutResendingPhoneOtp
                                }
                                onClick={() => {
                                  void handleCheckoutResendPhoneOtp();
                                }}
                              >
                                Re-Send OTP
                              </button>
                            </div>
                          </div>
                        )}

                        <div
                          className={`${styles.loginContinueButton} ${checkoutPhoneLoginStep === "phone" ? "" : "mt-4"}`}
                        >
                          {checkoutPhoneLoginStep === "phone" ? (
                            <button
                              type="button"
                              className="filter-apply-button w-full"
                              style={{
                                justifyContent: "center",
                                position: "relative",
                                opacity: checkoutSendingPhoneOtp ? 0.6 : 1,
                                cursor: checkoutSendingPhoneOtp
                                  ? "not-allowed"
                                  : "pointer",
                              }}
                              disabled={checkoutSendingPhoneOtp}
                              onClick={() => {
                                void handleCheckoutSendPhoneOtp();
                              }}
                            >
                              <span style={{ position: "relative", zIndex: 1 }}>
                                {checkoutSendingPhoneOtp
                                  ? checkoutPhoneLoginReentryFromOtp
                                    ? "Updating..."
                                    : "Sending..."
                                  : checkoutPhoneLoginReentryFromOtp
                                    ? "Update Number"
                                    : "Send OTP"}
                              </span>
                              <div
                                className="filter-apply-button-icon"
                                style={{
                                  position: "absolute",
                                  right: "0.75rem",
                                }}
                              >
                                <Image
                                  src="/icons/orange-circle-arrow.svg"
                                  alt="Processing Icon"
                                  width={28}
                                  height={28}
                                  className="w-7 h-7"
                                  unoptimized
                                />
                              </div>
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="filter-apply-button w-full"
                              style={{
                                justifyContent: "center",
                                position: "relative",
                                opacity:
                                  isCheckoutPhoneOtpComplete &&
                                  !checkoutVerifyingPhoneOtp
                                    ? 1
                                    : 0.6,
                                cursor:
                                  isCheckoutPhoneOtpComplete &&
                                  !checkoutVerifyingPhoneOtp
                                    ? "pointer"
                                    : "not-allowed",
                              }}
                              disabled={
                                !isCheckoutPhoneOtpComplete ||
                                checkoutVerifyingPhoneOtp
                              }
                              onClick={() => {
                                void handleCheckoutVerifyPhoneOtp();
                              }}
                            >
                              <span style={{ position: "relative", zIndex: 1 }}>
                                {checkoutVerifyingPhoneOtp
                                  ? "Verifying..."
                                  : "Verify and Continue"}
                              </span>
                              <div
                                className="filter-apply-button-icon"
                                style={{
                                  position: "absolute",
                                  right: "0.75rem",
                                }}
                              >
                                <Image
                                  src="/icons/orange-circle-arrow.svg"
                                  alt="processing icon"
                                  width={28}
                                  height={28}
                                  className="w-7 h-7"
                                  unoptimized
                                />
                              </div>
                            </button>
                          )}
                        </div>
                      </>
                    )}

                    <p className={styles.termsText}>
                      By verifying, you accept the{" "}
                      <Link
                        href="/terms-and-conditions"
                        className={styles.termsLink}
                      >
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy-policy" className={styles.termsLink}>
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>

                  {/* Vertical Divider */}
                  <div className={styles.loginDivider}></div>

                  {/* Right Section - Social Login & Toggle */}
                  <div className={styles.loginRightSection}>
                    <p className={styles.orContinueText}>Or Continue with</p>

                    <div className={styles.socialButtons}>
                      <button
                        type="button"
                        className={styles.socialButton}
                        onClick={handleGoogleLogin}
                      >
                        <Image
                          src="/images/svg/google.svg"
                          alt="Google"
                          width={24}
                          height={24}
                          unoptimized
                        />
                      </button>
                    </div>

                    {/* Toggle between email and phone */}
                    <button
                      type="button"
                      className={`${styles.emailButton} w-full`}
                      onClick={() => {
                        if (loginMode === "email") {
                          setLoginMode("phone");
                        } else {
                          setLoginMode("email");
                        }
                      }}
                    >
                      {loginMode === "email" ? (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.01-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.01l-2.2 2.21z"
                            fill="currentColor"
                          />
                        </svg>
                      ) : (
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
                      )}
                      <span>
                        {loginMode === "email"
                          ? "Continue with Phone no."
                          : "Continue with Email"}
                      </span>
                    </button>

                    <p className={styles.signUpText}>
                      Don&apos;t have an account?{" "}
                      <SignUpPopup
                        countryCodeOptions={countryCodeOptions}
                        defaultView="register"
                      >
                        <button
                          type="button"
                          className={styles.signUpLinkButton}
                        >
                          Sign Up
                        </button>
                      </SignUpPopup>
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Guest Form - Show when isGuest is true OR user is already logged in */}
          {(isGuest || isAuthed) && (
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Personal Details Section */}
              <div className={`${styles.heading} mb-4`}>
                PERSONAL INFORMATION
              </div>
              <div className={`${styles.formGrid} ${styles.cols3}`}>
                {fieldsBeforePhone.map((field) => (
                  <InputField
                    key={field.id}
                    field={field}
                    control={control}
                    register={register}
                    error={errors}
                    readOnly={isAuthed}
                    {...getFieldValidationProps(field.id)}
                  />
                ))}

                <DobField
                  control={control}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  readOnly={isAuthed}
                />

                <PhoneField
                  control={control}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  countryOptions={countryOptions}
                  readOnly={isAuthed}
                />

                {fieldsAfterPhone.map((field) => (
                  <InputField
                    key={field.id}
                    field={field}
                    control={control}
                    register={register}
                    error={errors}
                    readOnly={isAuthed}
                    {...getFieldValidationProps(field.id)}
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
                    control={control}
                    register={register}
                    error={errors}
                    readOnly={isAuthed}
                    {...getFieldValidationProps(field.id)}
                  />
                ))}
              </div>

              <div className={`${styles.formGrid} ${styles.cols3} mb-4`}>
                {addressDetails.slice(2).map((field) => {
                  const mergedField =
                    field.id === "state" ? (mergedStateField ?? field) : field;
                  const validationId =
                    field.id === "state" && mergedField.type === "text"
                      ? "state"
                      : field.id;
                  return (
                    <InputField
                      key={field.id}
                      field={mergedField}
                      control={control}
                      register={register}
                      error={errors}
                      readOnly={isAuthed}
                      {...getFieldValidationProps(validationId)}
                    />
                  );
                })}
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  className="filter-apply-button w-64"
                  style={{
                    justifyContent: "center",
                    position: "relative",
                    opacity: isFormSubmittable && !isSubmitting ? 1 : 0.6,
                    cursor:
                      isFormSubmittable && !isSubmitting
                        ? "pointer"
                        : "not-allowed",
                  }}
                  disabled={!isFormSubmittable || isSubmitting}
                >
                  <span style={{ position: "relative", zIndex: 1 }}>
                    {isSubmitting
                      ? "Saving..."
                      : isAuthed
                        ? "Proceed to Payment"
                        : "Save and Proceed"}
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
            <hr className={`${styles.line} mb-0`} />
          </div>
          <PaymentDetails totalPrice={totalPrice} />
        </>
      )}
    </div>
  );
};

export default CheckoutForm;
