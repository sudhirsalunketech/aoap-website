"use client";

// Built-in / External / Framework
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import {
  CircleAlert,
  CircleCheck,
  Info,
  Mail,
  Pencil,
  PhoneIcon,
  Smartphone,
} from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Control,
  Controller,
  FieldErrors,
  useForm,
  UseFormRegister,
  UseFormSetValue,
  useWatch,
} from "react-hook-form";

// Components
import { ErrorSpan } from "@/components/common/ErrorSpan";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import ForgotPassword from "@/components/common/ForgotPassword";
import Checkbox from "@/components/common/form-fields/Checkbox";
import FormDatePicker from "@/components/common/form-fields/FormDatePicker";
import PasswordInput from "@/components/common/form-fields/PasswordInput";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import TextInput from "@/components/common/form-fields/TextInput";
import InputField from "@/components/common/InputField";
import SignUpPopup from "@/components/common/SignUpPopup";
import ToggleOption from "@/components/common/ToggleOption";
import { Button } from "@/components/ui/Button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import styles from "@/styles/scss/Checkout.module.scss";
import { CommonInput } from "../common/CommonInput";

// Utils / Constants / API
import { CONFIG_KEYS } from "@/constants/configKeys";
import { DEFAULT_ERROR_MESSAGE } from "@/constants/common";
import {
  addressDetails,
  personalDetails,
  type FormField,
} from "../../../data/checkoutFormConfig";
import {
  ADDRESS_MAX_LENGTH,
  CITY_MAX_LENGTH,
  defaultCheckoutLoginCountry,
  NAME_MAX_LENGTH,
  POSTAL_CODE_MAX_LENGTH,
  VALIDATION_DELAY_MS,
} from "@/data/checkoutFormData";
import { normalizeEmail } from "@/data/signUpPopupSchemas";
import { useMobile } from "@/hooks/useMobile";
import { Link } from "@/i18n/navigation";
import {
  getPartialPaymentValidations,
  setPartialPayment,
} from "@/lib/api/checkout";
import {
  createCheckoutSession,
  CreateCheckoutSessionPayload,
  saveGuestDetails,
} from "@/lib/api/catalogs";
import {
  loginGuestWithMobile,
  resendOtp,
  sendOtp,
  signInGuest,
  verifyMobileLoginOtp,
  verifyOtp,
  type MobileLoginResponse,
  type ResendOtpPayload,
} from "@/lib/api/guests";
import {
  AUTH_RETURN_TO_KEY,
  AUTH_TOKEN_KEY,
  POST_STRIPE_BOOKING_ID_KEY,
} from "@/lib/constants";
import { getFriendlyBackendMessage } from "@/lib/constants/authValidation";
import {
  apiIsoDobToFormDisplay,
  dobFormValueToApiIso,
} from "@/lib/constants/dobFormat";
import {
  DEFAULT_MAILING_COUNTRY,
  getRegionsForCountryName,
} from "@/lib/geo/checkoutStateOptions";
import {
  parseCheckoutNationalNumber,
  validateCheckoutLoginPhone,
} from "@/lib/phone/checkoutPhoneValidation";
import {
  getAllPhoneDialCountryOptions,
  resolvePhoneCountryOption,
} from "@/lib/phone/phoneDialCountryOptions";
import { showToast } from "@/lib/toast";
import {
  calculatePercentage,
  cn,
  debugLog,
  getBaseUrl,
  getCurrencyFormat,
  setToLocalStorage,
} from "@/lib/utils";
import { splitProfileMobile } from "@/lib/utils/profilePhone";
import { checkoutSchema, loginSchema } from "@/schemas/checkoutFormSchemas";
import { COMMON_LIMITS } from "@/schemas/CommonSchema";
import { checkoutPartialPaymentValidationApiSchema } from "@/schemas/paymentApiSchema";
import {
  PaymentFormInput,
  getPaymentFormSchema,
} from "@/schemas/paymentFormSchema";
import {
  fetchProfileThunk,
  selectIsAuthed,
  selectProfile,
  setTokenFromCallback,
} from "@/store/features/authSlice";
import {
  selectCartId,
  selectCartSessionToken,
  selectCartSummaryTotalAmount,
  selectDepositAmount,
  setDepositAmount,
} from "@/store/features/cartSlice";
import { selectConfigFlag } from "@/store/features/configSlice";
import {
  setGuestDetails,
  setGuestError,
  setGuestLoading,
  setGuestRequestPayload,
  type GuestDetails,
} from "@/store/features/guestSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

// Types
import { ResendOtpChannel } from "@/types/auth";
import {
  CheckoutPaymentOption,
  CheckoutTab,
  GuestPhoneVerifyStep,
  PartialPaymentRequestResponse,
  SendPartialPaymentRequestPaymentType,
} from "@/types/checkout";
import type {
  CheckoutFormValues,
  CountryOption,
  LoginFormValues,
} from "@/types/checkoutFormTypes";
import { ButtonVariant } from "@/types/common";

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
      isFieldRequired={false}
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
  canPay: boolean;
  onRegisterMobilePayNow?: (handler: () => void) => void;
}> = ({ totalPrice, canPay, onRegisterMobilePayNow }) => {
  const [isPartialPaymentLoading, setIsPartialPaymentLoading] =
    useState<boolean>(false);
  const isPartialPaymentEnabled = useAppSelector((state) =>
    selectConfigFlag(state, CONFIG_KEYS.IS_PARTIAL_PAYMENT_ENABLED)
  );

  const cartId = useAppSelector(selectCartId);
  const cartSessionToken = useAppSelector(selectCartSessionToken);
  const locale = useLocale();
  const dispatch = useAppDispatch();
  // const [useLoyaltyPoints, setUseLoyaltyPoints] = useState<boolean>(true);
  const depositAmount = useAppSelector(selectDepositAmount);
  const depositAmountPercent = calculatePercentage(
    depositAmount || 0,
    totalPrice
  );

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting, isValid, isLoading },
    control,
    setValue,
    watch,
  } = useForm<PaymentFormInput>({
    resolver: zodResolver(getPaymentFormSchema(depositAmount, totalPrice)),
    defaultValues: {
      agreeToTerms: true,
      emailUpdates: true,
      selectedPaymentOption: CheckoutPaymentOption.Full,
      customAmount: depositAmount?.toFixed(2),
    },
    mode: "onChange",
  });

  const paymentOption = watch("selectedPaymentOption");

  const setSelectedPaymentOption = (option: CheckoutPaymentOption) => {
    if (option === paymentOption) return;
    setValue("selectedPaymentOption", option);
    if (option === CheckoutPaymentOption.Custom)
      setValue("customAmount", depositAmount?.toFixed(2));
    else setValue("customAmount", undefined);
  };

  const validateCartSession = () => {
    if (!cartId) {
      return "Cart ID is not available";
    }
    if (!cartSessionToken) {
      return "Session token is not available";
    }
    return null;
  };

  const sendPartialPaymentRequest = async (
    data: PaymentFormInput
  ): Promise<PartialPaymentRequestResponse | null> => {
    const error = validateCartSession();
    if (error) {
      showToast.error("Error", error);
      return null;
    }

    const payload = {
      cartId: cartId!,
      paymentOption: data?.customAmount
        ? SendPartialPaymentRequestPaymentType.CUSTOM_AMOUNT
        : SendPartialPaymentRequestPaymentType.FULL_AMOUNT,
      amount: data.customAmount,
    };

    const response = (await setPartialPayment(
      payload
    )) as unknown as PartialPaymentRequestResponse;
    debugLog.info(response);
    return response;
  };

  const onSubmit = async (data: PaymentFormInput) => {
    const error = validateCartSession();

    if (error) {
      return showToast.error("Error", error);
    }

    try {
      const partialRequestResponse = await sendPartialPaymentRequest(data);

      const success = partialRequestResponse?.status;

      if (partialRequestResponse && !success) {
        return showToast.error(
          "Error",
          partialRequestResponse?.message.toString() ||
            "Failed to send partial payment request"
        );
      }

      const baseUrl = getBaseUrl();
      const successUrl = `${baseUrl}/${locale}/booking-confirmation`;
      const cancelUrl = `${baseUrl}/${locale}/checkout-page?payment=failed`;

      const payload: CreateCheckoutSessionPayload = {
        cartId: cartId!,
        sessionToken: cartSessionToken!,
        successUrl,
        cancelUrl,
      };
      if (partialRequestResponse?.data?.paymentQuoteId) {
        payload.paymentQuoteId = partialRequestResponse?.data?.paymentQuoteId;
      }

      setToLocalStorage("checkoutSessionToken", cartSessionToken);
      setToLocalStorage("checkoutAmountTotal", totalPrice);

      const response = await createCheckoutSession(payload);
      const responseBookingId = String(response.bookingId).trim();

      if (responseBookingId) {
        setToLocalStorage(POST_STRIPE_BOOKING_ID_KEY, responseBookingId);
      }

      if (response?.checkoutUrl) {
        window.location.replace(response.checkoutUrl);
        return;
      } else {
        showToast.error("Error", "No checkoutUrl found in response:");
      }
    } catch (error) {
      let message = "Failed to initiate payment. Please try again.";
      if (isAxiosError(error)) {
        message = error.response?.data?.message ?? DEFAULT_ERROR_MESSAGE;
      }
      debugLog.error(error);
      showToast.error("Payment Error", message);
    }
  };

  const fetchPartialPaymentValdations = useCallback(async () => {
    let message = DEFAULT_ERROR_MESSAGE;
    let isError = true;
    setIsPartialPaymentLoading(true);
    try {
      if (cartId) {
        const response = checkoutPartialPaymentValidationApiSchema.parse(
          await getPartialPaymentValidations(cartId)
        );
        // debugLog.info("Fetched Partial Payment: ", response);

        if (response.status) {
          const depositPercentage = response.data.depositPercent;

          if (response.data.requiresFullPayment) {
            dispatch(setDepositAmount());
          } else {
            dispatch(setDepositAmount((totalPrice * depositPercentage) / 100));
          }

          isError = false;
        }
      }
    } catch (e) {
      if (isAxiosError(e)) {
        message = e.response?.data?.message ?? DEFAULT_ERROR_MESSAGE;
        isError = true;
      }
      debugLog.error(e);
    } finally {
      if (isError) {
        showToast.error("Error", message);
      }
      setIsPartialPaymentLoading(false);
    }
    return null;
  }, [cartId, totalPrice, depositAmount]);

  useEffect(() => {
    fetchPartialPaymentValdations();
  }, [fetchPartialPaymentValdations]);

  useEffect(() => {
    if (!onRegisterMobilePayNow) return;
    onRegisterMobilePayNow(() => {
      // void handlePayNow();
    });
  }, [onRegisterMobilePayNow]);

  debugLog.info(
    "partial payment enabled: ",
    isPartialPaymentEnabled,
    "deposit: ",
    depositAmount
  );
  return (
    <form className={styles.paymentDetails} onSubmit={handleSubmit(onSubmit)}>
      {/* Payment Options */}
      <div className={styles.paymentOptions}>
        <ToggleOption
          heading="Amount"
          description="Pay the amount now and complete your booking"
          isActive={paymentOption === CheckoutPaymentOption.Full}
          onClick={() => setSelectedPaymentOption(CheckoutPaymentOption.Full)}
        />
        <div
          className={cn(
            styles.paymentOptionPrice,
            paymentOption !== CheckoutPaymentOption.Full &&
              styles.paymentOptionPriceInactive
          )}
        >
          {getCurrencyFormat(totalPrice)}
        </div>
      </div>

      <hr className={styles.paymentDivider} />

      {isPartialPaymentEnabled &&
        (isPartialPaymentLoading ? (
          <PartialPaymentCustomAmountSkeleton />
        ) : (
          <>
            <hr className={styles.paymentDivider} />

            <div className={styles.paymentOptions}>
              <ToggleOption
                heading="Custom Amount"
                disabled={isLoading || !depositAmount}
                description="Pay a custom amount now towards your booking"
                isActive={paymentOption === CheckoutPaymentOption.Custom}
                onClick={() =>
                  setSelectedPaymentOption(CheckoutPaymentOption.Custom)
                }
              />
              {paymentOption === CheckoutPaymentOption.Custom &&
                depositAmount && (
                  <div className={styles.customAmountInput}>
                    <div className="border-1 flex items-center justify-start gap-1 px-3 py-2 rounded-lg">
                      <span>$</span>
                      <CommonInput
                        placeholder="Enter Amount in USD"
                        registeration={register("customAmount")}
                        className="border-0 outline-none"
                      />
                    </div>
                    {errors.customAmount?.message ? (
                      <ErrorSpan error={errors.customAmount?.message} />
                    ) : (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <div className="flex items-center gap-2 text-gray-500 text-xs mt-2">
                              <Info size={18} />
                              <span>
                                Minimum amount:{" "}
                                {getCurrencyFormat(depositAmount)}
                              </span>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent align="start" side="right">
                            <div className="space-y-2">
                              <p className="text-base font-medium">
                                How is this amount calculated?
                              </p>
                              <p className="text-sm">
                                The minimum amount is {depositAmountPercent}% of
                                your total booking amount
                              </p>
                            </div>

                            <div className="space-y-4 mt-4 pt-4 border-t w-full">
                              <div className="flex items-center justify-between w-full">
                                <span>Total Booking Amount</span>
                                <span>{getCurrencyFormat(totalPrice)}</span>
                              </div>

                              <div className="flex items-center justify-between w-full">
                                <span>
                                  Minimum Payment {depositAmountPercent}%
                                </span>
                                <span>{getCurrencyFormat(depositAmount)}</span>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </div>
                )}
            </div>
          </>
        ))}

      {/* 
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
      */}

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
            <CommonInput
              placeholder="Enter Code"
              registeration={register("promoCode")}
              error={errors.promoCode?.message}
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
        <Controller
          name="agreeToTerms"
          control={control}
          render={({ field }) => (
            <Checkbox
              label="I have understood and agree to the Booking Conditions and agree to the Privacy Policy"
              labelClassName={styles.agreementLabel}
              onChange={field.onChange}
              checked={field.value}
              error={errors.agreeToTerms?.message}
            />
          )}
        />

        <Controller
          name="emailUpdates"
          control={control}
          render={({ field }) => (
            <Checkbox
              checked={field.value}
              onChange={field.onChange}
              label="Please email me special offers and updates"
              labelClassName={styles.agreementLabel}
              error={errors.emailUpdates?.message}
            />
          )}
        />
      </div>

      {/* Pay Now Button */}
      <div className="flex justify-center mt-6">
        <button
          type="submit"
          className={cn(
            "filter-apply-button w-64 !justify-center relative",
            canPay && !isValid && "!opacity-60 !cursor-not-allowed"
          )}
          onClick={(e) => {
            if (!canPay) {
              showToast.error(
                "Incomplete Information",
                "Please complete Step 1 before proceeding to payment."
              );
              return;
            }
          }}
          disabled={!canPay || !isValid || isSubmitting}
        >
          <span className="relative z-10">
            {isSubmitting ? "Processing..." : "Pay Now"}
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
  );
};

type CheckoutFormProps = {
  activeTab: CheckoutTab;
  onActiveTabChange: (tab: CheckoutTab) => void;
  onRegisterMobilePayNow?: (handler: () => void) => void;
  onGuestInfoEditingChange?: (editing: boolean) => void;
};

const CheckoutForm: React.FC<CheckoutFormProps> = ({
  activeTab,
  onActiveTabChange,
  onRegisterMobilePayNow,
  onGuestInfoEditingChange,
}) => {
  // Get cartId and total amount (incl. tax) from Redux
  const cartId = useAppSelector(selectCartId);
  const totalPrice = useAppSelector(selectCartSummaryTotalAmount);
  const rawIsAuthed = useAppSelector(selectIsAuthed);
  const profile = useAppSelector(selectProfile);
  const dispatch = useAppDispatch();

  const [authMounted, setAuthMounted] = useState<boolean>(false);
  const isAuthed = authMounted && rawIsAuthed;
  const isPhoneViewport = useMobile();
  const router = useRouter();

  useEffect(() => {
    setAuthMounted(true);
    if (!rawIsAuthed) return;
    void dispatch(fetchProfileThunk());
  }, [rawIsAuthed, dispatch]);

  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("payment");

  const [isInfoCompleted, setIsInfoCompleted] = useState<boolean>(false);
  const [isEditingGuestInfo, setIsEditingGuestInfo] = useState<boolean>(false);
  const checkoutCardRef = useRef<HTMLDivElement>(null);

  const guestFieldsReadOnly = isAuthed && !isEditingGuestInfo;
  const needsGooglePhoneVerification =
    isAuthed &&
    profile?.authProvider === "google" &&
    !profile?.isMobileVerified;
  const isGuestFieldReadOnly = (fieldId: string) => {
    if (
      needsGooglePhoneVerification &&
      isEditingGuestInfo &&
      fieldId === "phone"
    ) {
      return false;
    }
    return guestFieldsReadOnly || (isAuthed && fieldId === "email");
  };
  useEffect(() => {
    if (activeTab !== CheckoutTab.Payment) return;

    const frame = requestAnimationFrame(() => {
      checkoutCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [activeTab]);

  // Login mode toggle (phone first to match checkout mock)
  const [loginMode, setLoginMode] = useState<"phone" | "email">("phone");

  const [checkoutLoginSelectedCountry, setCheckoutLoginSelectedCountry] =
    useState<CountryOption>(() => defaultCheckoutLoginCountry());
  const [checkoutLoginPhoneDigits, setCheckoutLoginPhoneDigits] =
    useState<string>("");
  const [checkoutPhoneLoginStep, setCheckoutPhoneLoginStep] = useState<
    "phone" | "otp"
  >("phone");
  const [checkoutPhoneOtp, setCheckoutPhoneOtp] = useState<string[]>(() =>
    Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "")
  );
  const checkoutPhoneOtpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [checkoutPhoneOtpTimer, setCheckoutPhoneOtpTimer] = useState<number>(0);
  const [checkoutPhoneOtpToken, setCheckoutPhoneOtpToken] = useState<
    string | null
  >(null);
  const [checkoutPhoneLoginFullMobile, setCheckoutPhoneLoginFullMobile] =
    useState<string>("");
  const [checkoutSendingPhoneOtp, setCheckoutSendingPhoneOtp] =
    useState<boolean>(false);
  const [checkoutVerifyingPhoneOtp, setCheckoutVerifyingPhoneOtp] =
    useState<boolean>(false);
  const [checkoutResendingPhoneOtp, setCheckoutResendingPhoneOtp] =
    useState<boolean>(false);
  const [showForgotPassword, setShowForgotPassword] = useState<boolean>(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState<string>("");
  const [signUpOpen, setSignUpOpen] = useState<boolean>(false);
  const [
    checkoutPhoneLoginReentryFromOtp,
    setCheckoutPhoneLoginReentryFromOtp,
  ] = useState<boolean>(false);
  const [guestPhoneVerifyStep, setGuestPhoneVerifyStep] =
    useState<GuestPhoneVerifyStep>(GuestPhoneVerifyStep.Phone);

  const showGuestPhoneVerifyUi =
    isEditingGuestInfo &&
    (needsGooglePhoneVerification ||
      guestPhoneVerifyStep === GuestPhoneVerifyStep.Verified);

  const resetCheckoutPhoneLogin = useCallback(() => {
    setCheckoutLoginSelectedCountry(defaultCheckoutLoginCountry());
    setCheckoutLoginPhoneDigits("");
    setCheckoutPhoneLoginStep("phone");
    setCheckoutPhoneOtp(
      Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "")
    );
    setCheckoutPhoneOtpTimer(0);
    setCheckoutPhoneOtpToken(null);
    setCheckoutPhoneLoginFullMobile("");
    setCheckoutPhoneLoginReentryFromOtp(false);
  }, []);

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
    if (digit && index < COMMON_LIMITS.OTP_LENGTH - 1) {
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
      .slice(0, COMMON_LIMITS.OTP_LENGTH);
    const next = Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "");
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i] ?? "";
    }
    setCheckoutPhoneOtp(next);
    const focusIdx = Math.min(
      Math.max(pasted.length - 1, 0),
      COMMON_LIMITS.OTP_LENGTH - 1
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
        Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "")
      );
      setCheckoutPhoneLoginStep("otp");
      setCheckoutPhoneOtpTimer(COMMON_LIMITS.OTP_RESEND_SECONDS);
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
      const loginEmailTrim = getLoginValues("loginEmail")?.trim() ?? "";
      const mobileTrim = checkoutPhoneLoginFullMobile.trim();
      const payload: ResendOtpPayload = { type: ResendOtpChannel.PHONE };
      if (loginEmailTrim) {
        payload.email = normalizeEmail(loginEmailTrim);
      }
      if (mobileTrim) {
        payload.mobile = mobileTrim;
      }
      try {
        await resendOtp(payload, sessionToken);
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
        Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "")
      );
      setCheckoutPhoneOtpTimer(COMMON_LIMITS.OTP_RESEND_SECONDS);
      showToast.success("Success!", "A new OTP has been sent.");
    } catch {
      showToast.error("Error!", "Failed to resend OTP. Please try again.");
    } finally {
      setCheckoutResendingPhoneOtp(false);
    }
  };

  // const handleCheckoutEditLoginPhone = () => {
  //   setCheckoutPhoneLoginReentryFromOtp(true);
  //   setCheckoutPhoneLoginStep("phone");
  //   setCheckoutPhoneOtp(
  //     Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "")
  //   );
  //   setCheckoutPhoneOtpTimer(0);
  // };

  const handleCheckoutVerifyPhoneOtp = async () => {
    if (checkoutVerifyingPhoneOtp) return;
    const otp = checkoutPhoneOtp.join("");
    if (otp.length !== COMMON_LIMITS.OTP_LENGTH) {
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

  const updateCheckoutLoginCountry = useCallback(
    (code: string, short?: string | null) => {
      const resolved = resolvePhoneCountryOption(
        getAllPhoneDialCountryOptions(),
        code,
        short ?? checkoutLoginSelectedCountry.short
      );
      if (resolved) setCheckoutLoginSelectedCountry(resolved);
    },
    [checkoutLoginSelectedCountry.short]
  );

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
    formState: { errors, isDirty },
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
        country: profile?.country?.trim() || DEFAULT_MAILING_COUNTRY,
        dob: profile?.dob ? apiIsoDobToFormDisplay(profile.dob) : "",
      };
    })(),
  });

  const checkoutCountryCode = watch("countryCode");
  const checkoutPhoneCountryIso = watch("phoneCountryIso");

  const syncGuestPhoneCountry = useCallback(
    (code: string, short?: string | null) => {
      const resolved = resolvePhoneCountryOption(
        getAllPhoneDialCountryOptions(),
        code,
        short ?? getValues("phoneCountryIso")
      );
      if (!resolved) return;
      setValue("countryCode", resolved.code, { shouldValidate: true });
      setValue("phoneCountryIso", resolved.short, { shouldValidate: true });
    },
    [getValues, setValue]
  );

  const checkoutPhoneError =
    errors.phone?.message ??
    errors.countryCode?.message ??
    errors.phoneCountryIso?.message;

  const handleGuestPhoneVerifyClick = async () => {
    if (checkoutSendingPhoneOtp || checkoutResendingPhoneOtp) return;
    if (!profile?.guestId) {
      showToast.error("Error!", "Unable to send OTP. Please try again.");
      return;
    }

    const data = getValues();
    const normalized = parseCheckoutNationalNumber(
      data.countryCode,
      data.phone,
      data.phoneCountryIso
    );
    const nationalDigits = normalized?.nationalNumber ?? data.phone;
    if (!nationalDigits?.trim()) {
      showToast.error("Error!", "Phone Number is required");
      return;
    }

    const fullPhone = `${data.countryCode}${nationalDigits.replace(/\D/g, "")}`;
    const authToken =
      typeof window !== "undefined"
        ? (localStorage.getItem(AUTH_TOKEN_KEY) ?? undefined)
        : undefined;
    const isResend = guestPhoneVerifyStep === GuestPhoneVerifyStep.Otp;

    if (isResend) {
      if (checkoutPhoneOtpTimer > 0) return;
      setCheckoutResendingPhoneOtp(true);
    } else {
      setCheckoutSendingPhoneOtp(true);
    }

    try {
      await sendOtp(
        {
          guestId: profile.guestId,
          type: ResendOtpChannel.MOBILE,
          mobile: fullPhone,
          ...(data.email?.trim()
            ? { email: normalizeEmail(data.email.trim()) }
            : {}),
        },
        authToken
      );
      setGuestPhoneVerifyStep(GuestPhoneVerifyStep.Otp);
      setCheckoutPhoneOtp(
        Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "")
      );
      setCheckoutPhoneOtpTimer(COMMON_LIMITS.OTP_RESEND_SECONDS);
      showToast.success(
        "Success!",
        isResend
          ? "A new OTP has been sent."
          : "OTP has been sent successfully."
      );
    } catch (err) {
      let message = "Unable to send OTP. Please try again.";
      if (isAxiosError(err)) {
        message = getFriendlyBackendMessage(
          "sendOtp",
          err.response?.data?.message
        );
      }
      showToast.error("Error!", message);
    } finally {
      if (isResend) {
        setCheckoutResendingPhoneOtp(false);
      } else {
        setCheckoutSendingPhoneOtp(false);
      }
    }
  };

  const applyProfileToGuestForm = useCallback(() => {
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
        country:
          profile.country?.trim() || prev.country || DEFAULT_MAILING_COUNTRY,
      };
    });
  }, [profile, reset]);

  const selectedCountry = watch("country");
  const mergedStateField = useMemo(() => {
    const base = addressDetails.find((f) => f.id === "state");
    if (!base) return null;
    const regions = getRegionsForCountryName(selectedCountry || "");
    if (!regions?.length) {
      return { ...base, type: "text" as const, options: [] };
    }
    return { ...base, type: "select" as const, options: regions };
  }, [selectedCountry]);

  /** RHF `isValid` can stay false with `delayError` + resolver; mirror Zod for the CTA. */
  const formValues = watch();
  if (!formValues.dob) formValues.dob = undefined;
  const result = checkoutSchema.safeParse(formValues);
  const isFormSubmittable = result.success;
  const hasUnsavedGuestEdits = isEditingGuestInfo && isDirty;

  // Login form (for the login section)
  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
    watch: watchLoginFields,
    getValues: getLoginValues,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const [isGuest, setIsGuest] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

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

  const submitGuestDetails = async (
    data: CheckoutFormValues,
    options?: { advanceToPayment?: boolean }
  ) => {
    if (!cartId) {
      console.error("Cart ID is not available");
      return;
    }

    const advanceToPayment = options?.advanceToPayment ?? true;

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

      setIsEditingGuestInfo(false);
      if (advanceToPayment) {
        setIsInfoCompleted(true);
        onActiveTabChange(CheckoutTab.Payment);
      } else {
        showToast.success("Saved", "Your information has been updated.");
      }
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

  const onSubmit = (data: CheckoutFormValues) => {
    if (hasUnsavedGuestEdits) return;
    return submitGuestDetails(data);
  };

  const handleGuestPhoneVerifyOtp = async () => {
    if (checkoutVerifyingPhoneOtp) return;
    const otp = checkoutPhoneOtp.join("");
    if (otp.length !== COMMON_LIMITS.OTP_LENGTH) {
      showToast.error("Error!", "Please enter the full OTP.");
      return;
    }
    setCheckoutVerifyingPhoneOtp(true);
    try {
      const authToken =
        typeof window !== "undefined"
          ? (localStorage.getItem(AUTH_TOKEN_KEY) ?? undefined)
          : undefined;
      await verifyOtp({ type: "MOBILE", otp }, authToken);
      await dispatch(fetchProfileThunk()).unwrap();
      setGuestPhoneVerifyStep(GuestPhoneVerifyStep.Verified);
      setCheckoutPhoneOtp(
        Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "")
      );
      setCheckoutPhoneOtpTimer(0);
      showToast.success("Success!", "Phone number verified successfully.");
    } catch (err) {
      let message = "OTP verification failed. Please try again.";
      if (isAxiosError(err)) {
        message = err.response?.data?.message ?? message;
      }
      showToast.error("Error!", message);
    } finally {
      setCheckoutVerifyingPhoneOtp(false);
    }
  };

  const onSaveGuestChanges = (data: CheckoutFormValues) =>
    submitGuestDetails(data, { advanceToPayment: false });

  const handleSaveGuestChanges = handleSubmit(onSaveGuestChanges);

  const handleCancelGuestEdit = () => {
    applyProfileToGuestForm();
    setIsEditingGuestInfo(false);
    setGuestPhoneVerifyStep(GuestPhoneVerifyStep.Phone);
  };

  const loginEmailValue = watchLoginFields("loginEmail");

  useEffect(() => {
    setAuthMounted(true);
    if (!rawIsAuthed) {
      setIsEditingGuestInfo(false);
      return;
    }
    void dispatch(fetchProfileThunk());
  }, [rawIsAuthed, dispatch]);

  useEffect(() => {
    if (activeTab !== CheckoutTab.Payment) return;

    const frame = requestAnimationFrame(() => {
      checkoutCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [activeTab]);

  useEffect(() => {
    if (paymentStatus === "failed") {
      showToast.error(
        "Payment Failed",
        "Your payment could not be completed. Please try again.",
        { duration: 10000 }
      );
      const url = new URL(window.location.href);
      url.searchParams.delete("payment");
      router.replace(url.pathname + url.search);
    }
  }, [paymentStatus, router]);

  useEffect(() => {
    if (
      checkoutPhoneLoginStep !== "otp" &&
      guestPhoneVerifyStep !== GuestPhoneVerifyStep.Otp
    )
      return;
    const interval = setInterval(() => {
      setCheckoutPhoneOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [checkoutPhoneLoginStep, guestPhoneVerifyStep]);

  useEffect(() => {
    if (
      !isEditingGuestInfo &&
      guestPhoneVerifyStep !== GuestPhoneVerifyStep.Verified
    ) {
      setGuestPhoneVerifyStep(GuestPhoneVerifyStep.Phone);
    }
  }, [isEditingGuestInfo, guestPhoneVerifyStep]);

  useEffect(() => {
    if (
      !needsGooglePhoneVerification &&
      guestPhoneVerifyStep !== GuestPhoneVerifyStep.Verified
    ) {
      setGuestPhoneVerifyStep(GuestPhoneVerifyStep.Phone);
    }
  }, [needsGooglePhoneVerification, guestPhoneVerifyStep]);

  useEffect(() => {
    applyProfileToGuestForm();
  }, [applyProfileToGuestForm]);

  useEffect(() => {
    const regions = getRegionsForCountryName(selectedCountry || "");
    if (!regions?.length) return;
    const current = getValues("stateProvince");
    if (current && !regions.includes(current)) {
      setValue("stateProvince", "", {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }, [selectedCountry, getValues, setValue]);

  useEffect(() => {
    onGuestInfoEditingChange?.(hasUnsavedGuestEdits);
  }, [hasUnsavedGuestEdits, onGuestInfoEditingChange]);

  useEffect(() => {
    if (isGuest || loginMode !== "phone") {
      resetCheckoutPhoneLogin();
    }
  }, [isGuest, loginMode, resetCheckoutPhoneLogin]);

  return (
    <div
      ref={checkoutCardRef}
      className={cn(styles.card, "!bg-white mt-4 scroll-mt-36")}
    >
      {/* Checkout Steps - Tabs */}
      <div className={styles.steps}>
        <div
          className={`${styles.step} ${activeTab === CheckoutTab.Info ? styles.stepActive : styles.stepInactive}`}
          onClick={() => onActiveTabChange(CheckoutTab.Info)}
          style={{ cursor: "pointer" }}
        >
          <span className={styles.stepNumber}>
            {activeTab === CheckoutTab.Payment ? (
              <CircleCheck className="size-4" />
            ) : (
              "1"
            )}
          </span>
          Your Information
        </div>
        <hr className={styles.stepSeparator} />
        <div
          className={`${styles.step} ${activeTab === CheckoutTab.Payment ? styles.stepActive : styles.stepInactive}`}
          onClick={() => onActiveTabChange(CheckoutTab.Payment)}
          style={{ cursor: "pointer" }}
        >
          <span className={styles.stepNumber}>2</span>
          Payment Details
        </div>
      </div>

      {activeTab === CheckoutTab.Info ? (
        <>
          <div className="flex items-center justify-between">
            <p className={styles.formSectionHeader}> Your Information </p>
            {isAuthed &&
              (isEditingGuestInfo ? (
                <div className="flex items-center gap-2 shrink-0">
                  <CTAButtonV2
                    text="Cancel"
                    variant="white"
                    type="button"
                    onClick={handleCancelGuestEdit}
                    className="!min-h-9 h-9 !pl-4 !pr-4"
                    iconWrapperClassName="!hidden"
                    textClassName="text-sm"
                  />
                  <CTAButtonV2
                    text={isSubmitting ? "Saving..." : "Save Changes"}
                    variant="orange"
                    type="button"
                    onClick={handleSaveGuestChanges}
                    disabled={!isFormSubmittable || isSubmitting}
                    className="!min-h-9 h-9 !pl-4 !pr-4"
                    iconWrapperClassName="!hidden"
                    textClassName="text-sm"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditingGuestInfo(true)}
                  className={`text-sm font-medium underline hover:opacity-80 ${styles.accountEditLink}`}
                >
                  <div className="flex gap-0.5">
                    <Pencil className="size-4" aria-hidden />
                    <span>Edit</span>
                  </div>
                </button>
              ))}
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
                        <div className="text-right mt-1 mb-2">
                          <button
                            type="button"
                            className="text-sm text-[var(--brand-orange-200)] hover:underline"
                            onClick={() => {
                              setForgotPasswordEmail(loginEmailValue ?? "");
                              setShowForgotPassword(true);
                            }}
                          >
                            Forgot Password?
                          </button>
                        </div>
                        <div className={`${styles.loginContinueButton} mt-6`}>
                          <button
                            type="submit"
                            className="filter-apply-button relative w-full justify-center"
                          >
                            <span className="relative z-10">Continue</span>
                            <div className="filter-apply-button-icon absolute right-3">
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
                          <PhoneInput
                            label="Phone No."
                            required
                            countryCode={checkoutLoginSelectedCountry.code}
                            onCountryCodeChange={(code) =>
                              updateCheckoutLoginCountry(code)
                            }
                            value={checkoutLoginPhoneDigits}
                            onChange={(e) =>
                              setCheckoutLoginPhoneDigits(e.target.value)
                            }
                            disabled={checkoutPhoneLoginStep === "otp"}
                            placeholder="512-670-3358"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            maxLength={COMMON_LIMITS.PHONE_MAX}
                            formGroupClassName={styles.formGroup}
                            labelClassName={`${styles.formLabel} !mb-0`}
                            inputWrapperClassName={cn(
                              styles.phoneWrapper,
                              checkoutPhoneLoginStep === "otp" &&
                                styles.phoneLoginFieldsDisabled
                            )}
                            inputClassName={styles.phoneInput}
                          />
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
                            <label className={styles.formLabel}>
                              Enter OTP
                              <span className="text-red-600">*</span>
                            </label>
                            <div className={styles.checkoutOtpInputs}>
                              {checkoutPhoneOtp.map((digit, i) => (
                                <div
                                  key={`checkout-phone-otp-${i}`}
                                  className={styles.checkoutOtpDigitWrap}
                                  ref={(el) => {
                                    checkoutPhoneOtpRefs.current[i] =
                                      el?.querySelector("input") ?? null;
                                  }}
                                >
                                  <CommonInput
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) =>
                                      handleCheckoutPhoneOtpChange(
                                        i,
                                        e.currentTarget.value
                                      )
                                    }
                                    onKeyDown={(e) =>
                                      handleCheckoutPhoneOtpKeyDown(i, e)
                                    }
                                    onPaste={handleCheckoutPhoneOtpPaste}
                                    aria-label={`OTP digit ${i + 1}`}
                                    containerClassName="w-full"
                                    className={`${styles.checkoutOtpDigit} ${
                                      digit ? styles.checkoutOtpDigitFilled : ""
                                    }`}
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
                              <Button
                                type="button"
                                variant={ButtonVariant.NONE}
                                disabled={
                                  checkoutPhoneOtpTimer > 0 ||
                                  checkoutResendingPhoneOtp
                                }
                                onClick={() => {
                                  void handleCheckoutResendPhoneOtp();
                                }}
                                className={cn(
                                  "inline-flex h-auto min-h-0 p-0 font-poppins text-xs font-semibold leading-[18px] text-(--brand-orange-200)",
                                  checkoutPhoneOtpTimer > 0 ||
                                    checkoutResendingPhoneOtp
                                    ? "cursor-not-allowed opacity-50"
                                    : "cursor-pointer hover:opacity-90"
                                )}
                              >
                                Re-Send OTP
                              </Button>
                            </div>
                          </div>
                        )}

                        <div
                          className={`${styles.loginContinueButton} ${checkoutPhoneLoginStep === "phone" ? "" : "mt-4"}`}
                        >
                          {checkoutPhoneLoginStep === "phone" ? (
                            <CTAButtonV2
                              type="button"
                              text={
                                checkoutSendingPhoneOtp
                                  ? checkoutPhoneLoginReentryFromOtp
                                    ? "Updating..."
                                    : "Sending..."
                                  : checkoutPhoneLoginReentryFromOtp
                                    ? "Update Number"
                                    : "Send OTP"
                              }
                              variant="orange"
                              iconSrc="/icons/orange-circle-arrow.svg"
                              iconClassName="!size-7"
                              className="w-full disabled:cursor-not-allowed disabled:opacity-60"
                              disabled={checkoutSendingPhoneOtp}
                              onClick={() => {
                                void handleCheckoutSendPhoneOtp();
                              }}
                            />
                          ) : (
                            <CTAButtonV2
                              type="button"
                              text={
                                checkoutVerifyingPhoneOtp
                                  ? "Verifying..."
                                  : "Verify and Continue"
                              }
                              variant="orange"
                              iconSrc="/icons/orange-circle-arrow.svg"
                              iconClassName="!size-7"
                              className="w-full disabled:cursor-not-allowed disabled:opacity-60"
                              disabled={
                                !isCheckoutPhoneOtpComplete ||
                                checkoutVerifyingPhoneOtp
                              }
                              onClick={() => {
                                void handleCheckoutVerifyPhoneOtp();
                              }}
                            />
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
                        <PhoneIcon size={20} aria-hidden="true" />
                      ) : (
                        <Mail size={20} aria-hidden="true" />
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
                        open={signUpOpen}
                        onOpenChange={setSignUpOpen}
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
            <form id="checkout-guest-form" onSubmit={handleSubmit(onSubmit)}>
              {needsGooglePhoneVerification && (
                <div className={styles.phoneVerifyBanner}>
                  <div className={styles.phoneVerifyBannerIconWrap}>
                    <Smartphone
                      className={styles.phoneVerifyBannerPhoneIcon}
                      aria-hidden
                    />
                    <span className={styles.phoneVerifyBannerBadge}>
                      <CircleAlert
                        className={styles.phoneVerifyBannerBadgeIcon}
                        aria-hidden
                      />
                    </span>
                  </div>
                  <div>
                    <p className={styles.phoneVerifyBannerTitle}>
                      Verify your phone no.
                    </p>
                    <p className={styles.phoneVerifyBannerText}>
                      Phone number verification is required to complete your
                      booking.
                    </p>
                  </div>
                </div>
              )}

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
                    readOnly={isGuestFieldReadOnly(field.id)}
                    {...getFieldValidationProps(field.id)}
                  />
                ))}

                <DobField
                  control={control}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  readOnly={guestFieldsReadOnly}
                />

                {showGuestPhoneVerifyUi ? (
                  <div
                    className={cn(
                      styles.formGrid,
                      styles.cols2,
                      styles.phoneEmailRow
                    )}
                  >
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field: { onChange, onBlur, value, ref } }) => (
                        <div className={styles.phoneVerifyColumn}>
                          <div className={styles.phoneInputWithVerify}>
                            <PhoneInput
                              label="Phone No."
                              required
                              ref={ref}
                              name="phone"
                              value={value ?? ""}
                              onChange={onChange}
                              onBlur={onBlur}
                              disabled={
                                guestPhoneVerifyStep ===
                                  GuestPhoneVerifyStep.Otp ||
                                guestPhoneVerifyStep ===
                                  GuestPhoneVerifyStep.Verified
                              }
                              countryCode={checkoutCountryCode ?? "+1"}
                              onCountryCodeChange={(code) =>
                                syncGuestPhoneCountry(
                                  code,
                                  checkoutPhoneCountryIso
                                )
                              }
                              error={checkoutPhoneError}
                              placeholder="512-670-3358"
                              inputMode="numeric"
                              maxLength={COMMON_LIMITS.PHONE_MAX}
                              formGroupClassName={styles.formGroup}
                              labelClassName={styles.formLabel}
                              inputWrapperClassName={cn(
                                styles.phoneWrapper,
                                styles.phoneInputWithVerifyField,
                                guestPhoneVerifyStep ===
                                  GuestPhoneVerifyStep.Otp &&
                                  styles.phoneLoginFieldsDisabled,
                                guestPhoneVerifyStep ===
                                  GuestPhoneVerifyStep.Verified &&
                                  styles.phoneLoginFieldsDisabled
                              )}
                              inputClassName={styles.phoneInput}
                            />
                            {guestPhoneVerifyStep ===
                              GuestPhoneVerifyStep.Phone && (
                              <Button
                                type="button"
                                variant={ButtonVariant.NONE}
                                className={styles.phoneVerifyAction}
                                disabled={checkoutSendingPhoneOtp}
                                onClick={() => {
                                  void handleGuestPhoneVerifyClick();
                                }}
                              >
                                {checkoutSendingPhoneOtp
                                  ? "Sending..."
                                  : "Verify"}
                              </Button>
                            )}
                            {guestPhoneVerifyStep ===
                              GuestPhoneVerifyStep.Verified && (
                              <span className={styles.phoneVerifiedBadge}>
                                <CircleCheck
                                  className={styles.phoneVerifiedIcon}
                                  aria-hidden
                                />
                                Verified
                              </span>
                            )}
                          </div>

                          {guestPhoneVerifyStep ===
                            GuestPhoneVerifyStep.Otp && (
                            <div className={styles.checkoutOtpSection}>
                              <label className={styles.formLabel}>
                                Enter OTP
                                <span className="text-red-600">*</span>
                              </label>
                              <div className={styles.checkoutOtpInputs}>
                                {checkoutPhoneOtp.map((digit, i) => (
                                  <div
                                    key={`guest-phone-otp-${i}`}
                                    className={styles.checkoutOtpDigitWrap}
                                    ref={(el) => {
                                      checkoutPhoneOtpRefs.current[i] =
                                        el?.querySelector("input") ?? null;
                                    }}
                                  >
                                    <CommonInput
                                      type="text"
                                      inputMode="numeric"
                                      autoComplete="one-time-code"
                                      maxLength={1}
                                      value={digit}
                                      onChange={(e) =>
                                        handleCheckoutPhoneOtpChange(
                                          i,
                                          e.currentTarget.value
                                        )
                                      }
                                      onKeyDown={(e) =>
                                        handleCheckoutPhoneOtpKeyDown(i, e)
                                      }
                                      onPaste={handleCheckoutPhoneOtpPaste}
                                      aria-label={`OTP digit ${i + 1}`}
                                      containerClassName="w-full"
                                      className={`${styles.checkoutOtpDigit} ${
                                        digit
                                          ? styles.checkoutOtpDigitFilled
                                          : ""
                                      }`}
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
                                  <span
                                    className={styles.checkoutOtpTimerValue}
                                  >
                                    {checkoutPhoneOtpTimer}s
                                  </span>
                                </div>
                                <Button
                                  type="button"
                                  variant={ButtonVariant.NONE}
                                  disabled={
                                    checkoutPhoneOtpTimer > 0 ||
                                    checkoutResendingPhoneOtp
                                  }
                                  onClick={() => {
                                    void handleGuestPhoneVerifyClick();
                                  }}
                                  className={cn(
                                    "inline-flex h-auto min-h-0 p-0 font-poppins text-xs font-semibold leading-[18px] text-(--brand-orange-200)",
                                    checkoutPhoneOtpTimer > 0 ||
                                      checkoutResendingPhoneOtp
                                      ? "cursor-not-allowed opacity-50"
                                      : "cursor-pointer hover:opacity-90"
                                  )}
                                >
                                  Re-Send OTP
                                </Button>
                              </div>
                            </div>
                          )}

                          {guestPhoneVerifyStep ===
                            GuestPhoneVerifyStep.Otp && (
                            <div className={styles.loginContinueButton}>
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
                                  void handleGuestPhoneVerifyOtp();
                                }}
                              >
                                <span className="relative z-10">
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
                            </div>
                          )}
                        </div>
                      )}
                    />

                    {fieldsAfterPhone.map((field) => (
                      <InputField
                        key={field.id}
                        field={field}
                        control={control}
                        register={register}
                        error={errors}
                        readOnly={isGuestFieldReadOnly(field.id)}
                        {...getFieldValidationProps(field.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field: { onChange, onBlur, value, ref } }) => (
                        <PhoneInput
                          label="Phone Number"
                          required={!isAuthed}
                          ref={ref}
                          name="phone"
                          value={value ?? ""}
                          onChange={onChange}
                          onBlur={onBlur}
                          readOnly={isAuthed}
                          disabled={isAuthed}
                          countryCode={checkoutCountryCode ?? "+1"}
                          onCountryCodeChange={(code) =>
                            syncGuestPhoneCountry(code, checkoutPhoneCountryIso)
                          }
                          error={checkoutPhoneError}
                          placeholder="Phone number"
                          inputMode="numeric"
                          maxLength={COMMON_LIMITS.PHONE_MAX}
                          formGroupClassName={styles.formGroup}
                          labelClassName={styles.formLabel}
                          inputWrapperClassName={cn(
                            styles.phoneWrapper,
                            isAuthed && styles.readOnlyFieldSurface
                          )}
                          inputClassName={cn(
                            styles.phoneInput,
                            isAuthed && styles.readOnlyFieldSurface
                          )}
                          hideChevron={isAuthed}
                        />
                      )}
                    />

                    {fieldsAfterPhone.map((field) => (
                      <InputField
                        key={field.id}
                        field={field}
                        control={control}
                        register={register}
                        error={errors}
                        readOnly={isGuestFieldReadOnly(field.id)}
                        {...getFieldValidationProps(field.id)}
                      />
                    ))}
                  </>
                )}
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
                    readOnly={guestFieldsReadOnly}
                    {...getFieldValidationProps(field.id)}
                  />
                ))}
              </div>

              <div className={`${styles.formGrid} ${styles.cols3} mb-4`}>
                {addressDetails.slice(2).map((field) => {
                  const mergedField =
                    field.id === "state" ? (mergedStateField ?? field) : field;
                  return (
                    <InputField
                      key={field.id}
                      field={mergedField}
                      control={control}
                      register={register}
                      error={errors}
                      readOnly={guestFieldsReadOnly}
                      {...getFieldValidationProps(field.id)}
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
                    opacity:
                      isFormSubmittable &&
                      !isSubmitting &&
                      !hasUnsavedGuestEdits
                        ? 1
                        : 0.6,
                    cursor:
                      isFormSubmittable &&
                      !isSubmitting &&
                      !hasUnsavedGuestEdits
                        ? "pointer"
                        : "not-allowed",
                  }}
                  disabled={
                    !isFormSubmittable || isSubmitting || hasUnsavedGuestEdits
                  }
                >
                  <span className="relative z-10">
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
          <PaymentDetails
            totalPrice={totalPrice || 0}
            canPay={isAuthed || isInfoCompleted}
            onRegisterMobilePayNow={onRegisterMobilePayNow}
          />
        </>
      )}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="w-full md:max-w-11/20 2xl:w-1/2 p-0 overflow-hidden rounded-2xl [&>button]:hidden max-h-full">
          <DialogTitle className="sr-only">Forgot Password</DialogTitle>
          <ForgotPassword
            onClose={() => setShowForgotPassword(false)}
            setView={(view) => {
              setShowForgotPassword(false);
              if (view === "register") {
                setSignUpOpen(true);
              }
            }}
            isPhoneViewport={isPhoneViewport ?? false}
            currentLoginEmail={forgotPasswordEmail}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

function PartialPaymentCustomAmountSkeleton() {
  return (
    <div className="flex gap-4 items-start py-6 px-2.5">
      <Skeleton className="h-6 w-6 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-3xs rounded-lg" />
        <Skeleton className="h-3 w-sm rounded-lg" />
      </div>
    </div>
  );
}

export default CheckoutForm;
