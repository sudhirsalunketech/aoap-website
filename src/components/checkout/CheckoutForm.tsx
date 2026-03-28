"use client";

import Checkbox from "@/components/common/form-fields/Checkbox";
import PasswordInput from "@/components/common/form-fields/PasswordInput";
import TextInput from "@/components/common/form-fields/TextInput";
import InputField from "@/components/common/InputField";
import SignUpPopup from "@/components/common/SignUpPopup";
import ToggleOption from "@/components/common/ToggleOption";
import { COUNTRIES } from "@/lib/constants/countryCode";
import styles from "@/styles/scss/Checkout.module.scss";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  addressDetails,
  personalDetails,
  type FormField,
} from "../../../data/checkoutFormConfig";
import { splitProfileMobile } from "@/lib/utils/profilePhone";
import line from "../../../public/images/svg/line.svg";

// 1. Import RHF and Zod dependencies
import { Link } from "@/i18n/navigation";
import { createCheckoutSession, saveGuestDetails } from "@/lib/api/catalogs";
import { signInGuest } from "@/lib/api/guests";
import { AUTH_RETURN_TO_KEY, AUTH_TOKEN_KEY } from "@/lib/constants";
import { showToast } from "@/lib/toast";
import { getBaseUrl, setToLocalStorage } from "@/lib/utils";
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
import { format, startOfToday } from "date-fns";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { DayPicker, MonthCaptionProps, useDayPicker } from "react-day-picker";
import "react-day-picker/style.css";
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
const PHONE_MAX_LENGTH = 15;
const VALIDATION_DELAY_MS = 900;
type CountryOption = { name: string; code: string; short: string };

const DobMonthCaption = ({ calendarMonth }: MonthCaptionProps) => {
  const { goToMonth, previousMonth, nextMonth } = useDayPicker();
  const currentMonth = calendarMonth.date;
  const today = startOfToday();
  const todayYear = today.getFullYear();
  const todayMonthIndex = today.getMonth();
  const [isMonthOpen, setIsMonthOpen] = useState(false);
  const [isYearOpen, setIsYearOpen] = useState(false);
  const monthDropdownRef = React.useRef<HTMLDivElement | null>(null);
  const yearDropdownRef = React.useRef<HTMLDivElement | null>(null);
  const monthOptions = React.useMemo(
    () =>
      Array.from({ length: 12 }, (_, monthIndex) =>
        format(new Date(2020, monthIndex, 1), "MMMM")
      ),
    []
  );
  const yearOptions = React.useMemo(
    () =>
      Array.from(
        { length: todayYear - 1920 + 1 },
        (_, index) => todayYear - index
      ),
    [todayYear]
  );
  const canGoNext =
    currentMonth.getFullYear() < todayYear ||
    (currentMonth.getFullYear() === todayYear &&
      currentMonth.getMonth() < todayMonthIndex);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        monthDropdownRef.current &&
        !monthDropdownRef.current.contains(target)
      ) {
        setIsMonthOpen(false);
      }
      if (
        yearDropdownRef.current &&
        !yearDropdownRef.current.contains(target)
      ) {
        setIsYearOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const moveMonth = (offset: -1 | 1) => {
    const target = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + offset,
      1
    );
    goToMonth(target);
  };

  const handleSelectMonth = (monthIndex: number) => {
    const maxMonthForCurrentYear =
      currentMonth.getFullYear() === todayYear ? todayMonthIndex : 11;
    const safeMonth = Math.min(monthIndex, maxMonthForCurrentYear);
    goToMonth(new Date(currentMonth.getFullYear(), safeMonth, 1));
    setIsMonthOpen(false);
  };

  const handleSelectYear = (year: number) => {
    const maxMonthForYear = year === todayYear ? todayMonthIndex : 11;
    const safeMonth = Math.min(currentMonth.getMonth(), maxMonthForYear);
    goToMonth(new Date(year, safeMonth, 1));
    setIsYearOpen(false);
  };

  return (
    <div className={styles.dobMonthCaption}>
      <div className={styles.dobMonthLabel}>
        <div className={styles.dobDropdownGroup} ref={monthDropdownRef}>
          <button
            type="button"
            className={`${styles.dobDropdownTrigger} ${
              isMonthOpen ? styles.dobDropdownTriggerActive : ""
            }`}
            aria-label="Open month dropdown"
            aria-expanded={isMonthOpen}
            onClick={() => {
              setIsMonthOpen((prev) => !prev);
              setIsYearOpen(false);
            }}
          >
            {format(currentMonth, "MMMM")}
            <span
              className={styles.dobDropdownCaret}
              aria-hidden="true"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setIsMonthOpen((prev) => !prev);
                setIsYearOpen(false);
              }}
            />
          </button>
          {isMonthOpen && (
            <div className={`${styles.dobDropdownMenu} ${styles.dobMonthMenu}`}>
              {monthOptions.map((monthLabel, monthIndex) => {
                const isFutureMonth =
                  currentMonth.getFullYear() === todayYear &&
                  monthIndex > todayMonthIndex;
                const isSelected = monthIndex === currentMonth.getMonth();
                return (
                  <button
                    key={monthLabel}
                    type="button"
                    className={`${styles.dobDropdownOption} ${
                      isSelected ? styles.dobDropdownOptionActive : ""
                    } ${isFutureMonth ? styles.dobDropdownOptionDisabled : ""}`}
                    disabled={isFutureMonth}
                    onClick={() => handleSelectMonth(monthIndex)}
                  >
                    {monthLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className={styles.dobDropdownGroup} ref={yearDropdownRef}>
          <button
            type="button"
            className={`${styles.dobDropdownTrigger} ${
              isYearOpen ? styles.dobDropdownTriggerActive : ""
            }`}
            aria-label="Open year dropdown"
            aria-expanded={isYearOpen}
            onClick={() => {
              setIsYearOpen((prev) => !prev);
              setIsMonthOpen(false);
            }}
          >
            {currentMonth.getFullYear()}
            <span
              className={styles.dobDropdownCaret}
              aria-hidden="true"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setIsYearOpen((prev) => !prev);
                setIsMonthOpen(false);
              }}
            />
          </button>
          {isYearOpen && (
            <div className={`${styles.dobDropdownMenu} ${styles.dobYearMenu}`}>
              {yearOptions.map((year) => (
                <button
                  key={year}
                  type="button"
                  className={`${styles.dobDropdownOption} ${
                    year === currentMonth.getFullYear()
                      ? styles.dobDropdownOptionActive
                      : ""
                  }`}
                  onClick={() => handleSelectYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={styles.dobMonthNav}>
        {previousMonth && (
          <button
            type="button"
            onClick={() => moveMonth(-1)}
            className={styles.dobNavButton}
            aria-label="Previous month"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6L9 12L15 18" />
            </svg>
          </button>
        )}
        {nextMonth && canGoNext && (
          <button
            type="button"
            onClick={() => moveMonth(1)}
            className={styles.dobNavButton}
            aria-label="Next month"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6L15 12L9 18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

const checkoutSchema = z.object({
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
  phone: z
    .string()
    .regex(/^\d+$/, "Phone number can contain numbers only.")
    .min(10, "A valid phone number is required.")
    .max(PHONE_MAX_LENGTH, "Phone number is too long."),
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
    .max(CITY_MAX_LENGTH, `City must be at most ${CITY_MAX_LENGTH} characters.`)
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
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

// Phone Field Component
const PhoneField: React.FC<{
  control: Control<CheckoutFormValues>;
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues> | undefined;
  countryOptions: CountryOption[];
  readOnly?: boolean;
}> = ({ control, register, errors, countryOptions, readOnly }) => {
  const [hint, setHint] = useState<string | null>(null);
  const hintTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const countryCodeRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<HTMLSpanElement>(null);
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const usCountry =
    countryOptions.find((country) => country.short === "US") ||
    countryOptions[0];
  const [selectedCountry, setSelectedCountry] =
    useState<CountryOption>(usCountry);
  const [selectWidth, setSelectWidth] = useState<number>(60);
  const selectedCode = useWatch({ control, name: "countryCode" });

  const showHint = (msg: string) => {
    setHint(msg);
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    hintTimerRef.current = setTimeout(() => setHint(null), 2000);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        countryCodeRef.current &&
        !countryCodeRef.current.contains(event.target as Node)
      ) {
        setIsCodeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!selectedCode) return;
    const matched = countryOptions.find(
      (country) => country.code === selectedCode
    );
    if (matched) setSelectedCountry(matched);
  }, [selectedCode, countryOptions]);

  useEffect(() => {
    if (!measureRef.current) return;
    const text = `${selectedCountry.code} (${selectedCountry.short})`;
    measureRef.current.textContent = text;
    // Keep country-code trigger compact so phone input gets enough room on small desktops.
    setSelectWidth(Math.max(60, measureRef.current.offsetWidth + 10));
  }, [selectedCountry]);

  const readOnlyStyle = readOnly
    ? { backgroundColor: "#f5f5f5", cursor: "default" as const }
    : {};
  return (
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>
        Phone Number<span className="text-red-600">*</span>
      </label>
      <div className={styles.phoneWrapper} style={readOnlyStyle}>
        <span
          ref={measureRef}
          className={styles.phoneCodeMeasure}
          aria-hidden="true"
        />
        <Controller
          name="countryCode"
          control={control}
          render={({ field }) => (
            <div
              ref={countryCodeRef}
              className={styles.phoneCustomSelectWrapper}
            >
              <button
                type="button"
                className={`${styles.phoneCustomSelectTrigger} ${errors?.countryCode ? styles.customSelectError : ""}`}
                onClick={() => !readOnly && setIsCodeOpen((prev) => !prev)}
                disabled={readOnly}
                aria-expanded={isCodeOpen}
                aria-haspopup="listbox"
                style={{ width: selectWidth, ...readOnlyStyle }}
              >
                <span className="text-sm md:text-xs 2xl:text-sm">{`${selectedCountry.code} (${selectedCountry.short})`}</span>
                <span
                  className={`${styles.customSelectArrow} ${isCodeOpen ? styles.customSelectArrowOpen : ""}`}
                >
                  <Image
                    src="/images/svg/BlackArrow-dropDown.svg"
                    alt=""
                    width={10}
                    height={10}
                  />
                </span>
              </button>
              {isCodeOpen && (
                <div
                  className={styles.customSelectPanel}
                  role="listbox"
                  style={{ minWidth: 170 }}
                >
                  {countryOptions.map((country) => {
                    const isSelected =
                      selectedCountry.code === country.code &&
                      selectedCountry.short === country.short;
                    return (
                      <button
                        key={`${country.name}-${country.code}`}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`${styles.customSelectOption} ${isSelected ? styles.customSelectOptionSelected : ""}`}
                        onClick={() => {
                          setSelectedCountry(country);
                          field.onChange(country.code);
                          field.onBlur();
                          setIsCodeOpen(false);
                        }}
                      >
                        <span className="whitespace-nowrap">
                          {country.code} ({country.short})
                        </span>
                        <span className="text-[10px] text-placeholder-gray truncate">
                          {country.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        />
        <div className={styles.divider}></div>
        <input
          type="text"
          placeholder="Phone number"
          {...register("phone")}
          className={styles.phoneInput}
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={PHONE_MAX_LENGTH}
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
              .slice(0, PHONE_MAX_LENGTH);
            if (cleaned !== target.value) {
              showHint("Special characters are not allowed");
            }
            target.value = cleaned;
          }}
          readOnly={readOnly}
          style={readOnlyStyle}
        />
      </div>
      {errors?.phone && (
        <p className="text-xs" style={{ color: "#dc2626", marginTop: "5px" }}>
          {errors.phone.message}
        </p>
      )}
      {errors?.countryCode && (
        <p className="text-xs" style={{ color: "#dc2626", marginTop: "5px" }}>
          {errors.countryCode.message}
        </p>
      )}
      {!errors?.phone && hint && (
        <p className="text-xs" style={{ color: "#b45309", marginTop: "5px" }}>
          {hint}
        </p>
      )}
    </div>
  );
};

const DobField: React.FC<{
  control: Control<CheckoutFormValues>;
  register: UseFormRegister<CheckoutFormValues>;
  setValue: UseFormSetValue<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues> | undefined;
}> = ({ control, register, setValue, errors }) => {
  const [isDobCalendarOpen, setIsDobCalendarOpen] = useState(false);
  const dobCalendarRef = React.useRef<HTMLDivElement | null>(null);
  const selectedDob = useWatch({ control, name: "dob" });

  useEffect(() => {
    if (!isDobCalendarOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dobCalendarRef.current &&
        !dobCalendarRef.current.contains(event.target as Node)
      ) {
        setIsDobCalendarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isDobCalendarOpen]);

  return (
    <div className={styles.dobFieldWrapper} ref={dobCalendarRef}>
      <label className={styles.formLabel}>
        Date of Birth<span className="text-red-600">*</span>
      </label>
      <button
        type="button"
        onClick={() => setIsDobCalendarOpen((previous) => !previous)}
        className={styles.phoneWrapper}
        style={{
          width: "100%",
          minHeight: "44px",
          justifyContent: "space-between",
        }}
      >
        <span
          className={styles.phoneInput}
          style={{
            color: selectedDob ? "#3A3A3A" : "#9AA3B2",
            textAlign: "left",
          }}
        >
          {selectedDob ? selectedDob : "Select Date of Birth"}
        </span>
        <span className={`material-symbols-outlined ${styles.dobCalendarIcon}`}>
          calendar_month
        </span>
      </button>
      <input type="hidden" {...register("dob")} />
      {errors?.dob?.message && (
        <p className="text-xs" style={{ color: "#dc2626", marginTop: "5px" }}>
          {errors.dob.message}
        </p>
      )}

      {isDobCalendarOpen && (
        <div className={styles.dobCalendarPopover}>
          <DayPicker
            mode="single"
            selected={
              selectedDob ? new Date(`${selectedDob}T00:00:00`) : startOfToday()
            }
            onSelect={(selectedDate) => {
              if (!selectedDate) return;
              setValue("dob", format(selectedDate, "yyyy-MM-dd"), {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
              });
              setIsDobCalendarOpen(false);
            }}
            disabled={{ after: startOfToday() }}
            defaultMonth={
              selectedDob ? new Date(`${selectedDob}T00:00:00`) : startOfToday()
            }
            startMonth={new Date(1920, 0)}
            endMonth={startOfToday()}
            components={{ MonthCaption: DobMonthCaption }}
            weekStartsOn={1}
            formatters={{
              formatWeekdayName: (date: Date) =>
                format(date, "EEE").toUpperCase(),
            }}
            className={styles.dobDayPicker}
            hideNavigation
          />
        </div>
      )}
    </div>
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

  const [authMounted, setAuthMounted] = useState(false);
  useEffect(() => setAuthMounted(true), []);
  const isAuthed = authMounted && rawIsAuthed;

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

  // Login mode toggle (email by default, like SignUpPopup)
  const [loginMode, setLoginMode] = useState<"phone" | "email">("email");

  // Phone country code from shared countryCode constants
  const countryOptions = COUNTRIES.filter(
    (country, index, self) =>
      self.findIndex((current) => current.code === country.code) === index
  );
  const countryCodeOptions = countryOptions.map((country) => country.code);

  // Split fields for rendering
  const phoneFieldIndex = personalDetails.findIndex(
    (f) => f.id === "countryCode"
  );
  const fieldsBeforePhone = personalDetails
    .slice(0, phoneFieldIndex)
    .filter((field) => field.id !== "dob");
  const fieldsAfterPhone = personalDetails.slice(phoneFieldIndex + 2);
  const isPersonalFieldReadOnly = (fieldId: string) =>
    isAuthed && fieldId !== "dob";

  const getFieldValidationProps = (fieldId: FormField["id"]) => {
    if (fieldId === "firstName" || fieldId === "lastName") {
      return {
        allowPattern: /[A-Za-z\s-]/,
        maxLength: NAME_MAX_LENGTH,
        hintMessage: "Special characters are not allowed",
        casing: "titlecase" as const,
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
    formState: { errors, isValid },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    delayError: VALIDATION_DELAY_MS,
    defaultValues: (() => {
      const { countryCode: profileDial, nationalNumber } = splitProfileMobile(
        profile?.mobile
      );
      return {
        firstName: profile?.firstName || "",
        lastName: profile?.lastName || "",
        email: profile?.email || "",
        phone: nationalNumber,
        countryCode: profileDial,
        address1: "",
        address2: "",
        city: "",
        stateProvince: "",
        postalCode: "",
        country: "United States",
        dob: profile?.dob || "",
      };
    })(),
  });

  useEffect(() => {
    if (!profile) return;
    reset((prev) => {
      const { countryCode: dial, nationalNumber } = splitProfileMobile(
        profile.mobile
      );
      return {
        ...prev,
        firstName: profile.firstName || prev.firstName,
        lastName: profile.lastName || prev.lastName,
        email: profile.email || prev.email,
        ...(profile.mobile ? { phone: nationalNumber, countryCode: dial } : {}),
        dob: profile.dob || prev.dob,
      };
    });
  }, [profile, reset]);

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

  const [isGuest, setIsGuest] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
            {isAuthed && (
              <Link
                href="/account"
                className="text-sm font-medium underline hover:opacity-80"
                style={{ color: "#c8622a" }}
              >
                Edit your details
              </Link>
            )}
          </div>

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
                          <label className={styles.formLabel}>
                            Phone No.<span className="text-red-600">*</span>
                          </label>
                          <div className={styles.phoneWrapper}>
                            <select
                              className={styles.countrySelect}
                              defaultValue="+1"
                            >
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
                          We&apos;ll call or text you to confirm your number.
                          Standard message and data rates apply.{" "}
                          <Link
                            href="/privacy-policy"
                            className={styles.privacyLink}
                          >
                            Privacy Policy
                          </Link>
                        </p>

                        <div className={styles.loginContinueButton}>
                          <button
                            type="button"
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
                    readOnly={isPersonalFieldReadOnly(field.id)}
                    {...getFieldValidationProps(field.id)}
                  />
                ))}

                <DobField
                  control={control}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                />

                <PhoneField
                  control={control}
                  register={register}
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
                    readOnly={isPersonalFieldReadOnly(field.id)}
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
                    // readOnly={isAuthed}
                    {...getFieldValidationProps(field.id)}
                  />
                ))}
              </div>

              <div className={`${styles.formGrid} ${styles.cols3} mb-4`}>
                {addressDetails.slice(2).map((field) => (
                  <InputField
                    key={field.id}
                    field={field}
                    control={control}
                    register={register}
                    error={errors}
                    // readOnly={isAuthed}
                    {...getFieldValidationProps(field.id)}
                  />
                ))}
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
