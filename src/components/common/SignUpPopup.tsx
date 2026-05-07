"use client";

import AccountCreatedPopup from "@/components/common/AccountCreatedPopup";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import ForgotPassword from "@/components/common/ForgotPassword";
import Checkbox from "@/components/common/form-fields/Checkbox";
import FormDatePicker from "@/components/common/form-fields/FormDatePicker";
import PasswordInput from "@/components/common/form-fields/PasswordInput";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import TextInput from "@/components/common/form-fields/TextInput";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  loginSchema,
  normalizeEmail,
  normalizeLettersOnly,
  normalizeNameWithInitialCaps,
  normalizePhoneDigits,
  normalizeSignUpPopupEmailInput,
  SIGNUP_POPUP_EMAIL_INVALID_CHARS_MESSAGE,
  SIGNUP_POPUP_EMAIL_MAX_LENGTH,
  signUpSchema,
  validateSignUpPopupEmail,
  type LoginFormData,
  type SignUpFormData,
} from "@/data/signUpPopupSchemas";
import { Link, useRouter } from "@/i18n/navigation";
import {
  loginGuestWithMobile,
  requestEditContact,
  resendOtp,
  signInGuest,
  signUpGuest,
  verifyBatchOtp,
  verifyMobileLoginOtp,
  type MobileLoginResponse,
  type ResendOtpPayload,
  type VerifyBatchOtpPayload,
} from "@/lib/api/guests";
import { AUTH_RETURN_TO_KEY, AUTH_TOKEN_KEY } from "@/lib/constants";
import {
  EDIT_MOBILE_MAX_DIGITS,
  MOBILE_AUTH_SHEET_COLLAPSE_PX,
  MOBILE_AUTH_SHEET_DISMISS_PX,
  MOBILE_AUTH_SHEET_EXPAND_PX,
  MOBILE_AUTH_SHEET_WHEEL_MIN_ABS,
  validateEmailIndustry,
  validateUsPhone10,
} from "@/lib/constants/authValidation";
import { COUNTRIES } from "@/lib/constants/countryCode";
import { dobFormValueToApiIso } from "@/lib/constants/dobFormat";
import { showToast } from "@/lib/toast";
import {
  fetchProfileThunk,
  setTokenFromCallback,
} from "@/store/features/authSlice";
import { useAppDispatch } from "@/store/hooks";
import checkoutStyles from "@/styles/scss/Checkout.module.scss";
import { ResendOtpChannel } from "@/types/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { ChevronLeft, X } from "lucide-react";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { SetValueConfig } from "react-hook-form";
import { useForm } from "react-hook-form";
import BackButton from "./BackButton";
import styles from "./SignUpPopup.module.scss";

type SignUpPopupProps = {
  children: React.ReactNode;
  countryCodeOptions?: string[];
  defaultView?: "register" | "login";
  /** Controlled open state (e.g. checkout opens signup after forgot-password “Sign Up”). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const AUTH_TOAST_COPY = {
  loginFailed: {
    title: "Login failed",
    message: "Please check your email and password and try again.",
  },
  loggedIn: {
    title: "Logged in successfully",
    message: "Welcome back! You're now signed in.",
  },
  loggedOut: {
    title: "Logged out",
    message: "You've been signed out successfully.",
  },
} as const;

let hasConsumedAuthLoginOpen = false;

/** If the gesture begins on editable controls, don't treat it as sheet gesture. */
function touchStartedOnAuthSheetFormControl(
  target: EventTarget | null
): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      "input, textarea, select, [contenteditable='true'], [role='combobox'], [role='spinbutton'], [role='textbox']"
    )
  );
}

type SyncEmailFieldInputParams = {
  setFieldValue: (value: string, options: SetValueConfig) => void;
  setLiveError: (message: string | undefined) => void;
};

/** Normalizes signup/login email fields on input; syncs RHF + live “invalid character” message. */
function handleEmailFieldInput(
  e: FormEvent<HTMLInputElement>,
  params: SyncEmailFieldInputParams
): void {
  const target = e.currentTarget;
  const raw = target.value;
  const normalized = normalizeSignUpPopupEmailInput(raw).slice(
    0,
    SIGNUP_POPUP_EMAIL_MAX_LENGTH
  );
  target.value = normalized;
  if (raw !== normalized) {
    params.setFieldValue(normalized, {
      shouldDirty: true,
      shouldValidate: false,
    });
    params.setLiveError(SIGNUP_POPUP_EMAIL_INVALID_CHARS_MESSAGE);
    return;
  }
  params.setLiveError(undefined);
  const shouldFormatValidate =
    normalized.length > 0 && normalized.includes("@");
  params.setFieldValue(normalized, {
    shouldDirty: true,
    shouldValidate: shouldFormatValidate,
  });
}

export default function SignUpPopup({
  children,
  countryCodeOptions = [],
  defaultView = "login",
  open: openProp,
  onOpenChange,
}: SignUpPopupProps) {
  const router = useRouter();
  const mergedCountryCodeOptions = useMemo(
    () =>
      Array.from(
        new Set([
          ...COUNTRIES.map((country) => country.code),
          ...countryCodeOptions,
        ])
      ),
    [countryCodeOptions]
  );

  const [internalOpen, setInternalOpen] = useState<boolean>(false);
  const isControlled = openProp !== undefined;
  const dialogOpen = isControlled ? openProp : internalOpen;

  const setDialogOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const [showSuccessPopup, setShowSuccessPopup] = useState<boolean>(false);
  const [pendingPostSignupHydration, setPendingPostSignupHydration] =
    useState<boolean>(false);
  const [activeView, setActiveView] = useState<
    "register" | "login" | "forgotPassword"
  >(defaultView);

  const prevControlledOpenRef = useRef(false);
  useEffect(() => {
    if (openProp === undefined) return;
    if (openProp && !prevControlledOpenRef.current) {
      setActiveView(defaultView);
    }
    prevControlledOpenRef.current = openProp === true;
  }, [openProp, defaultView]);

  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [countryCode, setCountryCode] = useState<string>("+1");
  const [loginPhoneError, setLoginPhoneError] = useState<string>("");
  const [liveFieldErrors, setLiveFieldErrors] = useState<{
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    email?: string;
    loginEmail?: string;
  }>({});
  const [promotions, setPromotions] = useState<boolean>(true);
  const [whtsappNotifications, setWhtsappNotifications] =
    useState<boolean>(true);
  const [loginMode, setLoginMode] = useState<"phone" | "email">("email");
  const [isPhoneViewport, setIsPhoneViewport] = useState<boolean>(false);
  const [isLoginSheetExpanded, setIsLoginSheetExpanded] =
    useState<boolean>(false);
  const [isOtpSheetExpanded, setIsOtpSheetExpanded] = useState<boolean>(false);
  const [phoneLoginSubmitting, setPhoneLoginSubmitting] =
    useState<boolean>(false);

  // OTP Verification state
  const [otpOnlyMode, setOtpOnlyMode] = useState<boolean>(false);
  const [showOtpVerification, setShowOtpVerification] =
    useState<boolean>(false);
  const [registeredEmail, setRegisteredEmail] = useState<string>("");
  const [registeredPhone, setRegisteredPhone] = useState<string>("");
  const [mobileOtp, setMobileOtp] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [emailOtp, setEmailOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [mobileTimer, setMobileTimer] = useState<number>(60);
  const [emailTimer, setEmailTimer] = useState<number>(60);
  const [otpVerifying, setOtpVerifying] = useState<boolean>(false);
  const [otpSuccess, setOtpSuccess] = useState<boolean>(false);
  const [signupOtpToken, setSignupOtpToken] = useState<string | null>(null);
  const [mobileLoginOtpMode, setMobileLoginOtpMode] = useState<boolean>(false);
  // Track which channels need verification
  const [needsEmailVerification, setNeedsEmailVerification] =
    useState<boolean>(true);
  const [needsMobileVerification, setNeedsMobileVerification] =
    useState<boolean>(true);

  // Edit contact state
  const [editingEmail, setEditingEmail] = useState<boolean>(false);
  const [editingMobile, setEditingMobile] = useState<boolean>(false);
  const [editEmailValue, setEditEmailValue] = useState<string>("");
  const [editMobileCountryCode, setEditMobileCountryCode] =
    useState<string>("+1");
  const [editMobileDigits, setEditMobileDigits] = useState<string>("");
  const [editEmailError, setEditEmailError] = useState<string>("");
  const [editMobileError, setEditMobileError] = useState<string>("");
  const [editContactLoading, setEditContactLoading] = useState<boolean>(false);

  const mobileOtpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const emailOtpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const otpSuccessTimerRef = useRef<NodeJS.Timeout | null>(null);
  const loginHandleTouchStartYRef = useRef<number | null>(null);
  const loginHandleTouchDeltaYRef = useRef(0);
  const loginFormTouchStartYRef = useRef<number | null>(null);
  const loginFormTouchMaxDownRef = useRef(0);
  const loginFormTouchMaxUpRef = useRef(0);
  const loginFormGestureFromControlRef = useRef(false);
  const otpHandleTouchStartYRef = useRef<number | null>(null);
  const otpHandleTouchDeltaYRef = useRef(0);
  const otpFormTouchStartYRef = useRef<number | null>(null);
  const otpFormTouchMaxDownRef = useRef(0);
  const otpFormTouchMaxUpRef = useRef(0);
  const otpFormGestureFromControlRef = useRef(false);
  const otpContentContainerRef = useRef<HTMLDivElement | null>(null);
  const dismissTouchStartYRef = useRef<number | null>(null);

  const [forgotPasswordEmail, setForgotPasswordEmail] = useState<string>("");

  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    getValues,
    watch,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      email: "",
      dob: "",
      password: "",
      confirmPassword: "",
    },
  });
  const selectedDob = watch("dob");

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors, isSubmitting: isLoginSubmitting },
    reset: resetLogin,
    getValues: getLoginValues,
    setValue: setLoginField,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const signUpPopupEmailValidateRule = useMemo(
    () => ({
      validate: (value: string): true | string => {
        const r = validateSignUpPopupEmail(value);
        return r === true ? true : r;
      },
    }),
    []
  );

  const resetAllForms = () => {
    reset(
      {
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
        dob: "",
        password: "",
        confirmPassword: "",
      },
      {
        keepErrors: false,
        keepDirty: false,
        keepIsSubmitted: false,
        keepTouched: false,
        keepIsValid: false,
        keepSubmitCount: false,
      }
    );
    resetLogin(
      { loginEmail: "", loginPassword: "" },
      {
        keepErrors: false,
        keepDirty: false,
        keepIsSubmitted: false,
        keepTouched: false,
        keepIsValid: false,
        keepSubmitCount: false,
      }
    );
    setPhoneNumber("");
    setCountryCode("+1");
    setLoginPhoneError("");
    setLiveFieldErrors({});
    setLoginMode("email");
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewportFlag = () => {
      setIsPhoneViewport(mediaQuery.matches);
    };

    updateViewportFlag();
    mediaQuery.addEventListener("change", updateViewportFlag);
    return () => mediaQuery.removeEventListener("change", updateViewportFlag);
  }, []);

  /** Phone-login OTP: keep `activeView` as login but show the shared OTP panel (avoids swapping to register / “refresh” feel). */
  const isLoginMobileOtpStep = useMemo(
    () => activeView === "login" && mobileLoginOtpMode && showOtpVerification,
    [activeView, mobileLoginOtpMode, showOtpVerification]
  );

  const isOtpMobileLayout = useMemo(
    () =>
      showOtpVerification &&
      isPhoneViewport &&
      ((activeView === "register" && !mobileLoginOtpMode) ||
        (activeView === "login" && mobileLoginOtpMode)),
    [showOtpVerification, isPhoneViewport, activeView, mobileLoginOtpMode]
  );

  useEffect(() => {
    if (!dialogOpen || activeView !== "login") {
      setIsLoginSheetExpanded(false);
    }
  }, [dialogOpen, activeView]);

  useEffect(() => {
    if (!dialogOpen || !isOtpMobileLayout) {
      setIsOtpSheetExpanded(false);
    }
  }, [dialogOpen, isOtpMobileLayout]);

  useEffect(() => {
    if (!dialogOpen || !isOtpMobileLayout) {
      return;
    }

    // Expanded sheet = full viewport with content from the top (collapsed = 50/50 grid = OTP stuck in lower half).
    setIsOtpSheetExpanded(true);
    const rafId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = otpContentContainerRef.current;
        if (el) {
          el.scrollTop = 0;
        }
      });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [dialogOpen, isOtpMobileLayout]);

  // Desktop: reset scroll so OTP starts at the top (signup path or phone-login OTP with shared OTP panel).
  useEffect(() => {
    if (!dialogOpen || !showOtpVerification || isPhoneViewport) {
      return;
    }
    if (activeView !== "register" && !isLoginMobileOtpStep) {
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = otpContentContainerRef.current;
        if (el) {
          el.scrollTop = 0;
        }
      });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [
    dialogOpen,
    showOtpVerification,
    activeView,
    isPhoneViewport,
    isLoginMobileOtpStep,
  ]);

  const updateLiveFieldError = (
    field: "firstName" | "lastName" | "phoneNumber" | "email" | "loginEmail",
    message?: string
  ) => {
    setLiveFieldErrors((prev) => ({ ...prev, [field]: message }));
  };

  const resetOtpState = useCallback(() => {
    setShowOtpVerification(false);
    setOtpOnlyMode(false);
    setMobileOtp(["", "", "", "", "", ""]);
    setEmailOtp(["", "", "", "", "", ""]);
    setMobileTimer(60);
    setEmailTimer(60);
    setOtpVerifying(false);
    setOtpSuccess(false);
    setRegisteredEmail("");
    setRegisteredPhone("");
    setSignupOtpToken(null);
    setMobileLoginOtpMode(false);
    setNeedsEmailVerification(true);
    setNeedsMobileVerification(true);
    setEditingEmail(false);
    setEditingMobile(false);
    setEditEmailValue("");
    setEditMobileCountryCode("+1");
    setEditMobileDigits("");
    setEditEmailError("");
    setEditMobileError("");
    setEditContactLoading(false);
    if (otpSuccessTimerRef.current) {
      clearTimeout(otpSuccessTimerRef.current);
      otpSuccessTimerRef.current = null;
    }
  }, []);

  // OTP countdown timers
  useEffect(() => {
    if (!showOtpVerification) return;

    const interval = setInterval(() => {
      setMobileTimer((prev) => (prev > 0 ? prev - 1 : 0));
      setEmailTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [showOtpVerification]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (otpSuccessTimerRef.current) {
        clearTimeout(otpSuccessTimerRef.current);
      }
    };
  }, []);

  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => {
    const shouldAutoOpenLogin = searchParams.get("auth") === "login";
    if (!shouldAutoOpenLogin) {
      hasConsumedAuthLoginOpen = false;
      return;
    }
    if (hasConsumedAuthLoginOpen) return;
    hasConsumedAuthLoginOpen = true;

    setActiveView("login");
    setDialogOpen(true);

    // remove query so modal doesn't reopen on refresh
    const params = new URLSearchParams(searchParams.toString());
    params.delete("auth");
    const next = params.toString();
    router.replace(next ? `${pathname}?${next}` : pathname);
  }, [pathname, router, searchParams]);

  const isOtpComplete =
    (!needsMobileVerification || mobileOtp.every((d) => d !== "")) &&
    (!needsEmailVerification || emailOtp.every((d) => d !== ""));

  const handleOtpChange = (
    index: number,
    value: string,
    type: "mobile" | "email"
  ) => {
    // Only allow single numeric digit
    if (value && !/^\d$/.test(value)) return;

    const otp = type === "mobile" ? [...mobileOtp] : [...emailOtp];
    const setOtp = type === "mobile" ? setMobileOtp : setEmailOtp;
    const refs = type === "mobile" ? mobileOtpRefs : emailOtpRefs;

    otp[index] = value;
    setOtp(otp);

    // Auto-focus next input
    if (value && index < 5) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (
    e: React.ClipboardEvent,
    type: "mobile" | "email"
  ) => {
    e.preventDefault();
    const paste = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!paste) return;

    const otp = type === "mobile" ? [...mobileOtp] : [...emailOtp];
    const setOtp = type === "mobile" ? setMobileOtp : setEmailOtp;
    const refs = type === "mobile" ? mobileOtpRefs : emailOtpRefs;

    for (let i = 0; i < paste.length; i++) {
      otp[i] = paste[i];
    }
    setOtp(otp);

    // Focus the next empty or last input
    const nextIndex = Math.min(paste.length, 5);
    refs.current[nextIndex]?.focus();
  };

  const handleResendOtp = async (
    channel: ResendOtpChannel.EMAIL | ResendOtpChannel.PHONE
  ) => {
    try {
      const emailTrim = registeredEmail.trim();
      const mobileTrim = registeredPhone.trim();
      const payload: ResendOtpPayload = { type: channel };
      if (emailTrim) {
        payload.email = normalizeEmail(emailTrim);
      }
      if (mobileTrim) {
        payload.mobile = mobileTrim;
      }
      await resendOtp(payload, getOtpRequestToken());
      showToast.success("Success!", "OTP has been sent successfully.");
      // Reset the specific timer
      if (channel === ResendOtpChannel.PHONE) {
        setMobileTimer(60);
      } else {
        setEmailTimer(60);
      }
    } catch {
      showToast.error("Error!", "Failed to resend OTP. Please try again.");
    }
  };

  const validateEditedEmail = (raw: string) => validateEmailIndustry(raw);

  const validateEditedMobileDigits = useCallback(
    (digitsRaw: string) => {
      const digits = digitsRaw.replace(/\D/g, "");
      if (!digits) {
        return {
          value: null as string | null,
          error: "Phone Number is required",
        };
      }

      const ccDigits = editMobileCountryCode.replace(/\D/g, "").length;
      const maxNational = Math.max(0, EDIT_MOBILE_MAX_DIGITS - ccDigits);
      // Requirement: at least 10 digits excluding country code.
      if (digits.length < 10) {
        return {
          value: null as string | null,
          error: "Phone Number must be at least 10 digits",
        };
      }
      if (digits.length > maxNational) {
        return { value: null as string | null, error: "Invalid Phone Number" };
      }

      // Avoid obviously bogus values (all same digit)
      if (/^(\d)\1+$/.test(digits)) {
        return { value: null as string | null, error: "Invalid Phone Number" };
      }

      return { value: `${editMobileCountryCode}${digits}`, error: "" };
    },
    [editMobileCountryCode]
  );

  const handleEditMobileDigitsChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      const digits = raw.replace(/\D/g, "");
      const ccDigits = editMobileCountryCode.replace(/\D/g, "").length;
      const maxNational = Math.max(0, EDIT_MOBILE_MAX_DIGITS - ccDigits);
      if (digits.length > maxNational) {
        setEditMobileDigits(digits.slice(0, maxNational));
        setEditMobileError(`Maximum limit reached including Country Code.`);
        return;
      }
      setEditMobileDigits(digits);
      const { error } = validateEditedMobileDigits(digits);
      setEditMobileError(error);
    },
    [editMobileCountryCode, validateEditedMobileDigits]
  );

  const handleEditMobileDigitsBlur = useCallback(() => {
    const { error } = validateEditedMobileDigits(editMobileDigits);
    setEditMobileError(error);
  }, [editMobileDigits, validateEditedMobileDigits]);

  const handleEditContact = async (type: "email" | "mobile") => {
    const payload: { email?: string; mobile?: string } = {};
    if (type === "email") {
      if (!editEmailValue.trim()) return;
      const { value: emailValue, error: emailError } =
        validateEmailIndustry(editEmailValue);
      if (!emailValue) {
        showToast.error("Error!", emailError);
        return;
      }
      payload.email = emailValue;
    } else {
      const { value, error } = validateEditedMobileDigits(editMobileDigits);
      setEditMobileError(error);
      if (!value) {
        return;
      }
      payload.mobile = value;
    }

    setEditContactLoading(true);
    try {
      await requestEditContact(payload, getOtpRequestToken());

      if (type === "email") {
        setRegisteredEmail(payload.email!);
        setEditingEmail(false);
        setEditEmailError("");
        setEmailOtp(["", "", "", "", "", ""]);
        setEmailTimer(60);
      } else {
        setRegisteredPhone(payload.mobile!);
        setEditingMobile(false);
        setEditMobileError("");
        setEditMobileDigits("");
        setMobileOtp(["", "", "", "", "", ""]);
        setMobileTimer(60);
      }

      showToast.success(
        "Success!",
        "Contact updated. A new OTP has been sent."
      );
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      const message =
        error?.response?.data?.message ||
        "This contact is already in use. Please try a different one.";
      // Backend errors should be shown inline, not as raw toast messages.
      if (type === "email") {
        setEditEmailError(message);
      } else {
        setEditMobileError(message);
      }
    } finally {
      setEditContactLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!isOtpComplete || otpVerifying || otpSuccess) return;

    setOtpVerifying(true);
    setOtpSuccess(false);

    try {
      if (mobileLoginOtpMode) {
        const response = await verifyMobileLoginOtp(
          {
            mobile: registeredPhone,
            otp: mobileOtp.join(""),
          },
          getOtpRequestToken()
        );
        const token = extractTokenFromAuthResponse(response);
        if (token) {
          localStorage.setItem(AUTH_TOKEN_KEY, token);
          dispatch(setTokenFromCallback(token));
        }
      } else {
        const authToken = getOtpRequestToken();
        const batchPayload: VerifyBatchOtpPayload = {};
        if (needsMobileVerification) {
          batchPayload.mobileOtp = mobileOtp.join("");
        }
        if (needsEmailVerification) {
          batchPayload.emailOtp = emailOtp.join("");
        }
        await verifyBatchOtp(batchPayload, authToken);
      }

      // Signup OTP: token often lives only in `signupOtpToken` until now — persist before profile fetch
      // so we avoid 401 → hard redirect and the account-created modal can show.
      const isNewAccountSignup = !mobileLoginOtpMode && !otpOnlyMode;

      if (!mobileLoginOtpMode) {
        const otpSessionToken = getOtpRequestToken();
        if (otpSessionToken) {
          localStorage.setItem(AUTH_TOKEN_KEY, otpSessionToken);
          // Keep popup mounted long enough to render AccountCreatedPopup.
          // Updating auth store immediately can swap header UI and unmount this component.
          if (!isNewAccountSignup) {
            dispatch(setTokenFromCallback(otpSessionToken));
          }
        }
      }

      setOtpSuccess(true);

      if (!isNewAccountSignup) {
        showToast.success(
          AUTH_TOAST_COPY.loggedIn.title,
          AUTH_TOAST_COPY.loggedIn.message
        );
      }

      // Ensure profile (and derived "logged-in" UI state) is hydrated before we show
      // the account-created success modal.
      if (!isNewAccountSignup) {
        try {
          const hasToken =
            typeof window !== "undefined" &&
            !!localStorage.getItem(AUTH_TOKEN_KEY);
          if (hasToken) {
            await dispatch(fetchProfileThunk()).unwrap();
          }
        } catch {
          // Non-blocking: modal can still show; profile will be re-fetched later.
        }
      }

      if (isNewAccountSignup) {
        flushSync(() => {
          resetOtpState();
          setDialogOpen(false);
          setActiveView(defaultView);
          resetAllForms();
          setPendingPostSignupHydration(true);
        });
        window.setTimeout(() => {
          setShowSuccessPopup(true);
        }, 300);
      } else {
        resetOtpState();
        setDialogOpen(false);
        setActiveView(defaultView);
        resetAllForms();
      }
    } catch {
      // Do not surface raw backend messages (e.g. DB constraint errors) to users.
      showToast.error("Error!", "OTP verification failed. Please try again.");
    } finally {
      setOtpVerifying(false);
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent,
    type: "mobile" | "email"
  ) => {
    if (e.key === "Enter") {
      if (isOtpComplete && !otpVerifying && !otpSuccess) {
        e.preventDefault();
        void handleVerifyOtp();
      }
      return;
    }

    const otp = type === "mobile" ? mobileOtp : emailOtp;
    const refs = type === "mobile" ? mobileOtpRefs : emailOtpRefs;

    if (e.key === "Backspace" && !otp[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  const handleClose = () => {
    resetOtpState();
    setDialogOpen(false);
    setActiveView(defaultView);
    setIsLoginSheetExpanded(false);
    setIsOtpSheetExpanded(false);
    resetAllForms();
  };

  const handleAccountCreatedOpenChange = useCallback(
    async (nextOpen: boolean) => {
      setShowSuccessPopup(nextOpen);
      if (nextOpen || !pendingPostSignupHydration) return;

      try {
        const token =
          typeof window !== "undefined"
            ? localStorage.getItem(AUTH_TOKEN_KEY)
            : null;
        if (!token) return;
        dispatch(setTokenFromCallback(token));
        await dispatch(fetchProfileThunk()).unwrap();
      } catch (error) {
        if (isAxiosError(error)) {
          showToast.error("Error", "Unable to fetch profile");
        }
      } finally {
        setPendingPostSignupHydration(false);
      }
    },
    [dispatch, pendingPostSignupHydration]
  );

  const handleGoToAccountFromSuccess = useCallback(async () => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem(AUTH_TOKEN_KEY)
        : null;

    setShowSuccessPopup(false);

    if (!token) {
      setPendingPostSignupHydration(false);
      router.push("/account");
      return;
    }

    try {
      dispatch(setTokenFromCallback(token));
      await dispatch(fetchProfileThunk()).unwrap();
    } catch {
      // Non-blocking: navigate even if profile hydration fails.
    } finally {
      setPendingPostSignupHydration(false);
      router.push("/account");
    }
  }, [dispatch, router]);

  const handleLoginHandleTouchStart = (
    event: React.TouchEvent<HTMLButtonElement>
  ) => {
    loginHandleTouchStartYRef.current = event.touches[0]?.clientY ?? null;
    loginHandleTouchDeltaYRef.current = 0;
  };

  const handleLoginHandleTouchMove = (
    event: React.TouchEvent<HTMLButtonElement>
  ) => {
    const startY = loginHandleTouchStartYRef.current;
    if (startY == null) return;
    loginHandleTouchDeltaYRef.current = event.touches[0].clientY - startY;
    if (event.cancelable) {
      event.preventDefault();
    }
  };

  const handleLoginHandleTouchEnd = () => {
    const dragDistance = loginHandleTouchDeltaYRef.current;
    const dragThreshold = 48;

    if (dragDistance <= -dragThreshold) {
      setIsLoginSheetExpanded(true);
    } else if (dragDistance >= dragThreshold) {
      setIsLoginSheetExpanded(false);
    }

    loginHandleTouchStartYRef.current = null;
    loginHandleTouchDeltaYRef.current = 0;
  };

  const handleLoginFormWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (!isPhoneViewport) return;
    if (
      activeView !== "login" ||
      Math.abs(event.deltaY) < MOBILE_AUTH_SHEET_WHEEL_MIN_ABS
    )
      return;
    const isAtTop = event.currentTarget.scrollTop <= 0;

    if (!isLoginSheetExpanded) {
      if (event.deltaY < -MOBILE_AUTH_SHEET_WHEEL_MIN_ABS) {
        setIsLoginSheetExpanded(true);
      } else if (event.deltaY > MOBILE_AUTH_SHEET_WHEEL_MIN_ABS && isAtTop) {
        handleClose();
      }
      return;
    }

    if (event.deltaY > MOBILE_AUTH_SHEET_WHEEL_MIN_ABS && isAtTop) {
      setIsLoginSheetExpanded(false);
    }
  };

  const resetLoginFormTouchGesture = () => {
    loginFormTouchStartYRef.current = null;
    loginFormTouchMaxDownRef.current = 0;
    loginFormTouchMaxUpRef.current = 0;
    loginFormGestureFromControlRef.current = false;
  };

  const handleLoginFormTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    loginFormGestureFromControlRef.current = touchStartedOnAuthSheetFormControl(
      event.target
    );
    loginFormTouchStartYRef.current = event.touches[0]?.clientY ?? null;
    loginFormTouchMaxDownRef.current = 0;
    loginFormTouchMaxUpRef.current = 0;
  };

  const handleLoginFormTouchMove = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (!isPhoneViewport) return;
    if (activeView !== "login") return;
    const startY = loginFormTouchStartYRef.current;
    if (startY == null) return;

    const deltaY = event.touches[0].clientY - startY;
    loginFormTouchMaxDownRef.current = Math.max(
      loginFormTouchMaxDownRef.current,
      deltaY
    );
    loginFormTouchMaxUpRef.current = Math.max(
      loginFormTouchMaxUpRef.current,
      -deltaY
    );
  };

  const handleLoginFormTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!isPhoneViewport || activeView !== "login") {
      resetLoginFormTouchGesture();
      return;
    }
    if (loginFormTouchStartYRef.current == null) {
      resetLoginFormTouchGesture();
      return;
    }

    const startedOnField = loginFormGestureFromControlRef.current;
    const isAtTop = event.currentTarget.scrollTop <= 0;
    const maxDown = loginFormTouchMaxDownRef.current;
    const maxUp = loginFormTouchMaxUpRef.current;

    resetLoginFormTouchGesture();

    // Drags between email/password (or any control) must not collapse the sheet or close the modal.
    if (startedOnField) {
      return;
    }

    if (!isLoginSheetExpanded && maxUp >= MOBILE_AUTH_SHEET_EXPAND_PX) {
      setIsLoginSheetExpanded(true);
    } else if (
      !isLoginSheetExpanded &&
      maxDown >= MOBILE_AUTH_SHEET_DISMISS_PX &&
      isAtTop
    ) {
      handleClose();
    } else if (
      isLoginSheetExpanded &&
      maxDown >= MOBILE_AUTH_SHEET_COLLAPSE_PX &&
      isAtTop
    ) {
      setIsLoginSheetExpanded(false);
    }
  };

  const handleOtpHandleTouchStart = (
    event: React.TouchEvent<HTMLButtonElement>
  ) => {
    otpHandleTouchStartYRef.current = event.touches[0]?.clientY ?? null;
    otpHandleTouchDeltaYRef.current = 0;
  };

  const handleOtpHandleTouchMove = (
    event: React.TouchEvent<HTMLButtonElement>
  ) => {
    const startY = otpHandleTouchStartYRef.current;
    if (startY == null) return;
    otpHandleTouchDeltaYRef.current = event.touches[0].clientY - startY;
    if (event.cancelable) {
      event.preventDefault();
    }
  };

  const handleOtpHandleTouchEnd = () => {
    const dragDistance = otpHandleTouchDeltaYRef.current;
    const dragThreshold = 48;

    if (dragDistance <= -dragThreshold) {
      setIsOtpSheetExpanded(true);
    } else if (dragDistance >= dragThreshold) {
      setIsOtpSheetExpanded(false);
    }

    otpHandleTouchStartYRef.current = null;
    otpHandleTouchDeltaYRef.current = 0;
  };

  const handleOtpContentWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (!isOtpMobileLayout) return;
    if (Math.abs(event.deltaY) < MOBILE_AUTH_SHEET_WHEEL_MIN_ABS) return;
    const isAtTop = event.currentTarget.scrollTop <= 0;

    if (!isOtpSheetExpanded) {
      if (event.deltaY < -MOBILE_AUTH_SHEET_WHEEL_MIN_ABS) {
        setIsOtpSheetExpanded(true);
      }
      return;
    }

    if (event.deltaY > MOBILE_AUTH_SHEET_WHEEL_MIN_ABS && isAtTop) {
      setIsOtpSheetExpanded(false);
    }
  };

  const resetOtpFormTouchGesture = () => {
    otpFormTouchStartYRef.current = null;
    otpFormTouchMaxDownRef.current = 0;
    otpFormTouchMaxUpRef.current = 0;
    otpFormGestureFromControlRef.current = false;
  };

  const handleOtpContentTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    otpFormGestureFromControlRef.current = touchStartedOnAuthSheetFormControl(
      event.target
    );
    otpFormTouchStartYRef.current = event.touches[0]?.clientY ?? null;
    otpFormTouchMaxDownRef.current = 0;
    otpFormTouchMaxUpRef.current = 0;
  };

  const handleOtpContentTouchMove = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (!isOtpMobileLayout) return;
    const startY = otpFormTouchStartYRef.current;
    if (startY == null) return;

    const deltaY = event.touches[0].clientY - startY;
    otpFormTouchMaxDownRef.current = Math.max(
      otpFormTouchMaxDownRef.current,
      deltaY
    );
    otpFormTouchMaxUpRef.current = Math.max(
      otpFormTouchMaxUpRef.current,
      -deltaY
    );
  };

  const handleOtpContentTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (!isOtpMobileLayout) {
      resetOtpFormTouchGesture();
      return;
    }
    if (otpFormTouchStartYRef.current == null) {
      resetOtpFormTouchGesture();
      return;
    }

    const startedOnField = otpFormGestureFromControlRef.current;
    const isAtTop = event.currentTarget.scrollTop <= 0;
    const maxDown = otpFormTouchMaxDownRef.current;
    const maxUp = otpFormTouchMaxUpRef.current;

    resetOtpFormTouchGesture();

    if (startedOnField) {
      return;
    }

    if (!isOtpSheetExpanded && maxUp >= MOBILE_AUTH_SHEET_EXPAND_PX) {
      setIsOtpSheetExpanded(true);
    } else if (
      !isOtpSheetExpanded &&
      maxDown >= MOBILE_AUTH_SHEET_DISMISS_PX &&
      isAtTop
    ) {
      handleClose();
    } else if (
      isOtpSheetExpanded &&
      maxDown >= MOBILE_AUTH_SHEET_COLLAPSE_PX &&
      isAtTop
    ) {
      setIsOtpSheetExpanded(false);
    }
  };

  const handleDismissTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    dismissTouchStartYRef.current = event.touches[0]?.clientY ?? null;
  };

  const handleDismissTouchMove = () => {
    if (!isPhoneViewport) return;
    if (activeView !== "register") return;
    const startY = dismissTouchStartYRef.current;
    if (startY == null) return;

    // Keep touch tracking only; do not close on scroll/swipe.
  };

  const handleDismissTouchEnd = () => {
    dismissTouchStartYRef.current = null;
  };

  const handleRegisterWheelDismiss = () => {
    if (!isPhoneViewport || activeView !== "register") return;
    // Intentionally no close-on-scroll behavior.
  };

  const handleRegisterBack = () => {
    if (showOtpVerification) {
      const shouldReturnToLogin = otpOnlyMode;
      resetOtpState();
      if (shouldReturnToLogin) {
        setActiveView("login");
        resetAllForms();
      } else {
        setActiveView("register");
      }
      return;
    }

    resetAllForms();
    setActiveView("login");
  };

  const onSubmit = async (data: SignUpFormData) => {
    try {
      setMobileLoginOtpMode(false);
      const normalizedEmail = normalizeEmail(data.email);
      const signupDobIso = data.dob?.trim()
        ? dobFormValueToApiIso(data.dob)
        : null;
      const response = await signUpGuest({
        firstName: normalizeNameWithInitialCaps(data.firstName.trim()),
        lastName: normalizeNameWithInitialCaps(data.lastName.trim()),
        email: normalizedEmail,
        ...(signupDobIso ? { dob: signupDobIso } : {}),
        mobile: `${countryCode}${normalizePhoneDigits(data.phoneNumber)}`,
        password: data.password,
        isPromotionsOptIn: promotions,
        isWhatsappOptIn: whtsappNotifications,
      });

      if (response.redirectUrl) {
        try {
          const url = new URL(response.redirectUrl);
          const token = url.searchParams.get("token");
          setSignupOtpToken(token);
        } catch {
          setSignupOtpToken(null);
        }
      } else {
        setSignupOtpToken(null);
      }

      setRegisteredEmail(normalizedEmail);
      setRegisteredPhone(
        `${countryCode}${normalizePhoneDigits(data.phoneNumber)}`
      );
      // Do not create/persist session after signup.
      // Keep OTP step visible in popup; if user closes, OTP will be handled on next login.
      setNeedsEmailVerification(true);
      setNeedsMobileVerification(true);
      setOtpOnlyMode(false);
      setShowOtpVerification(true);
      setMobileTimer(60);
      setEmailTimer(60);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      const message =
        error?.response?.data?.message ||
        "Something went wrong. Please try again.";
      showToast.error("Error!", message);
    }
  };

  const extractTokenFromAuthResponse = (
    response?: MobileLoginResponse | null
  ): string | null => {
    if (!response) return null;

    const directToken = response.token ?? response.data?.token;
    if (directToken) return directToken;

    const redirectUrl = response.redirectUrl ?? response.data?.redirectUrl;
    if (!redirectUrl) return null;

    try {
      const parsed = new URL(redirectUrl);
      return parsed.searchParams.get("token");
    } catch {
      return null;
    }
  };

  const shouldSubmitSignupOnEnter = useCallback(() => {
    const values = getValues();
    return (
      !!values.firstName?.trim() &&
      !!values.lastName?.trim() &&
      !!values.phoneNumber?.trim() &&
      !!values.email?.trim() &&
      !!values.password?.trim() &&
      !!values.confirmPassword?.trim()
    );
  }, [getValues]);

  const shouldSubmitLoginOnEnter = useCallback(() => {
    const values = getLoginValues();
    return !!values.loginEmail?.trim() && !!values.loginPassword?.trim();
  }, [getLoginValues]);

  const handleSignupFormKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLFormElement>) => {
      if (e.key !== "Enter") return;
      if (e.shiftKey) return;
      if (!shouldSubmitSignupOnEnter()) {
        e.preventDefault();
      }
    },
    [shouldSubmitSignupOnEnter]
  );

  const handleLoginFormKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLFormElement>) => {
      if (e.key !== "Enter") return;
      if (e.shiftKey) return;
      if (!shouldSubmitLoginOnEnter()) {
        e.preventDefault();
      }
    },
    [shouldSubmitLoginOnEnter]
  );

  const handleContinue = async () => {
    if (phoneLoginSubmitting) return;

    const { value: phoneDigits, error: phoneErr } =
      validateUsPhone10(phoneNumber);
    if (!phoneDigits) {
      setLoginPhoneError(phoneErr);
      return;
    }
    setLoginPhoneError("");
    setPhoneLoginSubmitting(true);

    try {
      const fullMobile = `${countryCode}${phoneDigits}`;
      const response = await loginGuestWithMobile({ mobile: fullMobile });

      const token = extractTokenFromAuthResponse(response);
      if (token) {
        localStorage.setItem(AUTH_TOKEN_KEY, token);
        dispatch(setTokenFromCallback(token));
        setSignupOtpToken(token);
      } else {
        setSignupOtpToken(null);
      }

      setRegisteredPhone(fullMobile);
      setRegisteredEmail("");
      setNeedsMobileVerification(true);
      setNeedsEmailVerification(false);
      setOtpOnlyMode(true);
      setMobileLoginOtpMode(true);
      setShowOtpVerification(true);
      setMobileOtp(["", "", "", "", "", ""]);
      setEmailOtp(["", "", "", "", "", ""]);
      setMobileTimer(60);
      setEmailTimer(0);
      showToast.success("Success!", "OTP has been sent successfully.");
    } catch (error) {
      if (isAxiosError(error)) {
        const serverMessage =
          error.response?.data?.message || "Internal server error";
        const normalizedMessage = serverMessage.toLowerCase();
        const notRegisteredCopy =
          "Guest not registered. Please sign up or use a different number.";
        if (
          normalizedMessage.includes("guest not found") ||
          normalizedMessage.includes("not registered") ||
          normalizedMessage.includes("pending account")
        ) {
          showToast.error("Error", notRegisteredCopy);
        } else {
          showToast.error("Error", serverMessage);
        }
      }
    } finally {
      setPhoneLoginSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    const apiBase =
      process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9191/api";
    // console.log("process.env.NEXT_PUBLIC_API_BASE_URL", apiBase);
    // return;
    const callbackUrl = `${window.location.origin}/callback`;
    const googleAuthUrl = `${apiBase}/auth/google/callback?state=${callbackUrl}&url=${callbackUrl}`;
    localStorage.setItem(AUTH_RETURN_TO_KEY, window.location.pathname);
    window.location.href = googleAuthUrl;
  };

  const onLoginSubmit = async (data: LoginFormData) => {
    try {
      setMobileLoginOtpMode(false);
      const normalizedEmail = normalizeEmail(data.loginEmail);
      const response = await signInGuest({
        email: normalizedEmail,
        password: data.loginPassword,
      });

      const redirectUrl = response.redirectUrl ?? response.data?.redirectUrl;
      if (redirectUrl) {
        try {
          const url = new URL(redirectUrl);
          const token = url.searchParams.get("token");
          if (token) {
            localStorage.setItem(AUTH_TOKEN_KEY, token);
            dispatch(setTokenFromCallback(token));
            setSignupOtpToken(token);
          }
        } catch {
          // Ignore invalid redirect URL and continue.
        }
      }

      const verification = response.verification ?? response.data?.verification;
      if (verification) {
        const emailUnverified = !verification.emailVerified;
        const mobileUnverified = !verification.mobileVerified;

        // New logic: Show toast and stop flow if unverified
        if (emailUnverified || mobileUnverified) {
          showToast.error(
            "Not Registered",
            "You're not registered yet. Please sign up to verify your account"
          );

          // Reset login form fields to clear the unverified state
          resetLogin({ loginEmail: "", loginPassword: "" });
          return;
        }
      }

      // Attempt to hydrate profile for successfully logged-in verified users
      try {
        await dispatch(fetchProfileThunk()).unwrap();
      } catch {
        // Non-blocking store sync.
      }

      showToast.success(
        AUTH_TOAST_COPY.loggedIn.title,
        AUTH_TOAST_COPY.loggedIn.message
      );
      handleClose();
    } catch (error) {
      if (isAxiosError(error)) {
        const serverMessage =
          error.response?.data?.message || "An unexpected error occurred";
        showToast.error("Error", serverMessage);
      }
    }
  };

  const getOtpRequestToken = () => {
    // In signup/otp flows, always prefer the token returned for that OTP session.
    if (signupOtpToken) return signupOtpToken;

    if (typeof window !== "undefined") {
      const sessionToken = localStorage.getItem(AUTH_TOKEN_KEY);
      if (sessionToken) return sessionToken;
    }
    return undefined;
  };

  return (
    <>
      <Dialog
        open={dialogOpen}
        onOpenChange={(value) => {
          if (value) {
            setDialogOpen(true);
          } else {
            handleClose();
          }
        }}
      >
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent
          className={`${styles.dialogContent} ${
            activeView === "login" ||
            (activeView === "register" && isPhoneViewport)
              ? styles.loginDialogContent
              : ""
          }`}
          popupWithImage
          closeOnOutsideClick={false}
        >
          <DialogTitle className="sr-only">
            {activeView === "login" ? "Sign in" : "Sign up"}
          </DialogTitle>
          {/* REGISTER (+ phone-login OTP uses same panel while staying on login view) */}
          {(activeView === "register" || isLoginMobileOtpStep) && (
            <div
              className={`${styles.contentWrapper} ${
                isOtpMobileLayout ? styles.otpMobileContainer : ""
              } ${
                isOtpMobileLayout && isOtpSheetExpanded
                  ? styles.otpMobileContainerExpanded
                  : ""
              }`}
            >
              <div
                className={`${styles.modalImageWapper} ${
                  isOtpMobileLayout ? styles.otpMobileImageContainer : ""
                }`}
              >
                {!isOtpMobileLayout && (
                  <Image
                    src="/images/AOA-icon-white-text-transparent.png"
                    alt="AOA"
                    width={120}
                    height={55.31}
                    className={styles.panelLogoImage}
                  />
                )}
              </div>
              <div
                ref={otpContentContainerRef}
                className={`${styles.modalContentContainer} ${
                  isOtpMobileLayout ? styles.otpMobileContentContainer : ""
                } ${
                  isOtpMobileLayout && isOtpSheetExpanded
                    ? styles.otpMobileContentContainerExpanded
                    : ""
                }`}
                onWheel={
                  isOtpMobileLayout
                    ? handleOtpContentWheel
                    : handleRegisterWheelDismiss
                }
                onTouchStart={
                  isOtpMobileLayout
                    ? handleOtpContentTouchStart
                    : handleDismissTouchStart
                }
                onTouchMove={
                  isOtpMobileLayout
                    ? handleOtpContentTouchMove
                    : handleDismissTouchMove
                }
                onTouchEnd={
                  isOtpMobileLayout
                    ? handleOtpContentTouchEnd
                    : handleDismissTouchEnd
                }
                onTouchCancel={
                  isOtpMobileLayout
                    ? resetOtpFormTouchGesture
                    : handleDismissTouchEnd
                }
              >
                {isPhoneViewport && (
                  <button
                    type="button"
                    className={styles.mobileBackButton}
                    onClick={handleRegisterBack}
                    aria-label="Go back"
                  >
                    <ChevronLeft size="6" />
                  </button>
                )}
                <div className={styles.topActionRow}>
                  {!isPhoneViewport && (
                    <>
                      <span className={styles.backBtn}>
                        <BackButton onClick={handleRegisterBack} />{" "}
                      </span>
                      <button
                        onClick={handleClose}
                        className={`${styles.closeButton} ${styles.registerCloseButton}`}
                        aria-label="Close sign up"
                      >
                        <X className="size-6" />
                      </button>
                    </>
                  )}
                </div>
                {!showOtpVerification && (
                  <>
                    <Image
                      src="/images/AOA-icon-black-text-transparent.png"
                      alt="AOA"
                      width={120}
                      height={55.31}
                      className={styles.mobileFormLogo}
                    />
                    <div
                      className={`${styles.modalHeading} ${styles.mobileLogoHeading} max-w-[80%] mx-auto`}
                    >
                      <span className={styles.headingText}>
                        Create an Account
                      </span>
                    </div>

                    <div className={styles.accountWrapper}>
                      <PhoneInput
                        label="Phone Number"
                        required
                        placeholder="Enter Phone Number"
                        countryCode={countryCode}
                        onCountryCodeChange={setCountryCode}
                        countryCodeOptions={mergedCountryCodeOptions}
                        formGroupClassName={styles.formGroup}
                        labelClassName={checkoutStyles.formLabel}
                        inputWrapperClassName={checkoutStyles.phoneWrapper}
                        inputClassName={checkoutStyles.phoneInput}
                        countrySelectClassName={checkoutStyles.countrySelect}
                        dividerClassName={checkoutStyles.divider}
                        value={phoneNumber}
                        maxLength={10}
                        onChange={(e) =>
                          setPhoneNumber(normalizePhoneDigits(e.target.value))
                        }
                      />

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

                      <div className={styles.btnWrapper}>
                        <button className={styles.continueBtnCustom}>
                          <span>Continue</span>
                          <div className={styles.arrowCircle}>
                            <span
                              className={`material-symbols-outlined ${styles.arrowIcon}`}
                            >
                              arrow_forward
                            </span>
                          </div>
                        </button>
                      </div>

                      <p className={styles.termsText}>
                        By verifying, you accept the{" "}
                        <Link
                          href="/terms-and-conditions"
                          className={styles.termsLink}
                        >
                          Terms & Conditions
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/privacy-policy"
                          className={styles.termsLink}
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>

                      <div className={styles.separatorContainer}>
                        <div className={styles.separatorLine} />
                        <span className={styles.separatorText}>
                          Or Continue
                        </span>
                        <div className={styles.separatorLine} />
                      </div>

                      <div className={styles.socialBtnWrapper}>
                        <button
                          type="button"
                          className={checkoutStyles.socialButton}
                          onClick={handleGoogleLogin}
                        >
                          <Image
                            src="/public/images/svg/google.svg"
                            alt="Google"
                            width={24}
                            height={24}
                            unoptimized
                          />
                        </button>
                        <button
                          type="button"
                          className={checkoutStyles.socialButton}
                        >
                          <Image
                            src="/images/svg/facebook.svg"
                            alt="Facebook"
                            width={24}
                            height={24}
                            unoptimized
                          />
                        </button>
                        <button
                          type="button"
                          className={checkoutStyles.socialButton}
                        >
                          <Image
                            src="/images/svg/apple.svg"
                            alt="Apple"
                            width={24}
                            height={24}
                            unoptimized
                          />
                        </button>
                      </div>

                      <div className={styles.emailFullWidth}>
                        <button
                          type="button"
                          className={`${checkoutStyles.emailButton} w-full`}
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
                      </div>

                      <div className={styles.signUpTextWrapper}>
                        <p className={styles.signUpText}>
                          Don&apos;t have an account?{" "}
                          <a href="#" className={styles.signUpLink}>
                            Sign Up
                          </a>
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {/* OTP Verification Step */}
                {showOtpVerification && (
                  <div className={styles.otpVerficationWrapper}>
                    {isPhoneViewport && (
                      <button
                        type="button"
                        className={styles.otpTopHandle}
                        aria-label={
                          isOtpSheetExpanded
                            ? "Collapse OTP form"
                            : "Expand OTP form"
                        }
                        onClick={() =>
                          setIsOtpSheetExpanded(
                            (previousState) => !previousState
                          )
                        }
                        onTouchStart={handleOtpHandleTouchStart}
                        onTouchMove={handleOtpHandleTouchMove}
                        onTouchEnd={handleOtpHandleTouchEnd}
                      />
                    )}
                    <Image
                      src="/images/AOA-icon-black-text-transparent.png"
                      alt="AOA"
                      width={120}
                      height={55.31}
                      className={styles.mobileFormLogo}
                    />
                    <div
                      className={`${styles.modalHeading} ${styles.mobileLogoHeading} max-w-[80%] mx-auto`}
                    >
                      <span
                        className={`${styles.headingText} ${styles.otpHeadingText}`}
                      >
                        {needsMobileVerification && needsEmailVerification
                          ? "Verify your Account"
                          : needsMobileVerification
                            ? "Verify your Phone Number"
                            : "Verify your Email"}
                      </span>
                    </div>

                    {/* Mobile OTP Section - only when mobile needs verification */}
                    {needsMobileVerification && (
                      <div className={styles.otpSection}>
                        <div className={styles.otpTextWrapper}>
                          <div className={styles.otpText}>
                            Enter the OTP sent to your Mobile Number <br />
                            {!editingMobile ? (
                              <span className={styles.otpContactRow}>
                                <span className={styles.otpNumber}>
                                  {registeredPhone}
                                </span>
                                {/* Edit contact on OTP screen — hidden per product request
                                <button
                                  type="button"
                                  className={styles.editContactBtn}
                                  onClick={() => {
                                    setEditingMobile(true);
                                    const parsed =
                                      resolveCountryCodeFromFullNumber(
                                        registeredPhone
                                      );
                                    setEditMobileCountryCode(parsed.code);
                                    setEditMobileDigits(parsed.digits);
                                    setEditMobileError("");
                                  }}
                                >
                                  Edit
                                </button>
                                */}
                              </span>
                            ) : (
                              <div className={styles.editContactContainer}>
                                <div className={styles.editContactRow}>
                                  <PhoneInput
                                    label=""
                                    countryCode={editMobileCountryCode}
                                    onCountryCodeChange={(next) => {
                                      setEditMobileCountryCode(next);
                                      // Re-validate with new code selection.
                                      const { error } =
                                        validateEditedMobileDigits(
                                          editMobileDigits
                                        );
                                      setEditMobileError(error);
                                    }}
                                    countryCodeOptions={
                                      mergedCountryCodeOptions
                                    }
                                    showCountryShortInSelector={false}
                                    value={editMobileDigits}
                                    onChange={handleEditMobileDigitsChange}
                                    onBlur={handleEditMobileDigitsBlur}
                                    maxLength={15}
                                    inputMode="numeric"
                                    placeholder="Enter new mobile number"
                                    formGroupClassName={
                                      styles.editContactPhoneField
                                    }
                                    labelClassName="sr-only"
                                    inputWrapperClassName={
                                      checkoutStyles.phoneWrapper
                                    }
                                    inputClassName={checkoutStyles.phoneInput}
                                    countrySelectClassName={
                                      checkoutStyles.countrySelect
                                    }
                                    dividerClassName={checkoutStyles.divider}
                                    errorClassName={
                                      styles.editContactInlineError
                                    }
                                  />
                                  <div
                                    className={`self-center !flex !flex-row !gap-2`}
                                  >
                                    <button
                                      type="button"
                                      className={styles.editContactSaveBtn}
                                      onClick={() =>
                                        handleEditContact("mobile")
                                      }
                                      disabled={
                                        editContactLoading ||
                                        !editMobileDigits.trim() ||
                                        !!editMobileError ||
                                        !!validateEditedMobileDigits(
                                          editMobileDigits
                                        ).error
                                      }
                                    >
                                      {editContactLoading ? "Saving.." : "Save"}
                                    </button>
                                    <button
                                      type="button"
                                      className={styles.editContactCancelBtn}
                                      onClick={() => {
                                        setEditingMobile(false);
                                        setEditMobileError("");
                                      }}
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                                {!!editMobileError && (
                                  <p className="text-red-500 text-xs mt-1 block text-left">
                                    {editMobileError}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className={styles.otpInputBoxWrapper}>
                          <div className={styles.otpTxt}>Enter OTP*</div>

                          <div className={styles.otpInputWrapper}>
                            {mobileOtp.map((digit, i) => (
                              <div
                                key={`mobile-otp-${i}`}
                                className={`${styles.otpInput} ${digit ? styles.otpActive : ""}`}
                              >
                                <input
                                  ref={(el) => {
                                    mobileOtpRefs.current[i] = el;
                                  }}
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={16}
                                  value={digit}
                                  onChange={(e) =>
                                    handleOtpChange(i, e.target.value, "mobile")
                                  }
                                  onKeyDown={(e) =>
                                    handleOtpKeyDown(i, e, "mobile")
                                  }
                                  onPaste={(e) => handleOtpPaste(e, "mobile")}
                                />
                              </div>
                            ))}
                          </div>

                          <div className={styles.resendWrapper}>
                            <div className={styles.counterTxtWrapper}>
                              <span
                                className={`${styles.clockIcon} material-symbols-outlined`}
                              >
                                schedule
                              </span>
                              <span className={styles.counterTxt}>
                                {mobileTimer}s
                              </span>
                            </div>
                            <button
                              type="button"
                              disabled={mobileTimer > 0}
                              onClick={() =>
                                handleResendOtp(ResendOtpChannel.PHONE)
                              }
                              className={styles.resendTxt}
                              style={{
                                opacity: mobileTimer > 0 ? 0.5 : 1,
                                cursor:
                                  mobileTimer > 0 ? "not-allowed" : "pointer",
                                background: "none",
                                border: "none",
                                padding: 0,
                              }}
                            >
                              Re-Send OTP
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Email OTP Section - only when email needs verification */}
                    {needsEmailVerification && (
                      <div className={styles.otpSection}>
                        <div className={styles.otpTextWrapper}>
                          <div className={styles.otpText}>
                            Enter the OTP sent to your Email Address <br />
                            {!editingEmail ? (
                              <span className={styles.otpContactRow}>
                                <span className={styles.otpNumber}>
                                  {registeredEmail}
                                </span>
                                {/* Edit contact on OTP screen — hidden per product request
                                <button
                                  type="button"
                                  className={styles.editContactBtn}
                                  onClick={() => {
                                    setEditingEmail(true);
                                    setEditEmailValue(registeredEmail);
                                    setEditEmailError("");
                                  }}
                                >
                                  Edit
                                </button>
                                */}
                              </span>
                            ) : (
                              <div className={styles.editContactContainer}>
                                <div className={styles.editContactRow}>
                                  <input
                                    type="email"
                                    value={editEmailValue}
                                    onChange={(e) => {
                                      const raw = e.target.value;
                                      const next =
                                        normalizeSignUpPopupEmailInput(
                                          raw
                                        ).slice(
                                          0,
                                          SIGNUP_POPUP_EMAIL_MAX_LENGTH
                                        );
                                      setEditEmailValue(next);
                                      if (raw !== next) {
                                        setEditEmailError(
                                          SIGNUP_POPUP_EMAIL_INVALID_CHARS_MESSAGE
                                        );
                                        return;
                                      }
                                      const { error } =
                                        validateEditedEmail(next);
                                      setEditEmailError(error);
                                    }}
                                    onBlur={() => {
                                      const { value, error } =
                                        validateEditedEmail(editEmailValue);
                                      setEditEmailError(error);
                                      if (value) setEditEmailValue(value);
                                    }}
                                    placeholder="Enter new email address"
                                    className={styles.editContactInput}
                                  />
                                  <button
                                    type="button"
                                    className={styles.editContactSaveBtn}
                                    onClick={() => handleEditContact("email")}
                                    disabled={
                                      editContactLoading ||
                                      !editEmailValue.trim() ||
                                      !!editEmailError ||
                                      !!validateEditedEmail(editEmailValue)
                                        .error
                                    }
                                  >
                                    {editContactLoading ? "Saving.." : "Save"}
                                  </button>
                                  <button
                                    type="button"
                                    className={styles.editContactCancelBtn}
                                    onClick={() => {
                                      setEditingEmail(false);
                                      setEditEmailError("");
                                    }}
                                  >
                                    Cancel
                                  </button>
                                </div>
                                {!!editEmailError && (
                                  <p className="text-red-500 text-xs mt-1 block text-left">
                                    {editEmailError}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className={styles.otpInputBoxWrapper}>
                          <div className={styles.otpTxt}>Enter OTP*</div>

                          <div className={styles.otpInputWrapper}>
                            {emailOtp.map((digit, i) => (
                              <div
                                key={`email-otp-${i}`}
                                className={`${styles.otpInput} ${digit ? styles.otpActive : ""}`}
                              >
                                <input
                                  ref={(el) => {
                                    emailOtpRefs.current[i] = el;
                                  }}
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={1}
                                  value={digit}
                                  onChange={(e) =>
                                    handleOtpChange(i, e.target.value, "email")
                                  }
                                  onKeyDown={(e) =>
                                    handleOtpKeyDown(i, e, "email")
                                  }
                                  onPaste={(e) => handleOtpPaste(e, "email")}
                                />
                              </div>
                            ))}
                          </div>

                          <div className={styles.resendWrapper}>
                            <div className={styles.counterTxtWrapper}>
                              <span
                                className={`${styles.clockIcon} material-symbols-outlined`}
                              >
                                schedule
                              </span>
                              <span className={styles.counterTxt}>
                                {emailTimer}s
                              </span>
                            </div>
                            <button
                              type="button"
                              disabled={emailTimer > 0}
                              onClick={() =>
                                handleResendOtp(ResendOtpChannel.EMAIL)
                              }
                              className={styles.resendTxt}
                              style={{
                                opacity: emailTimer > 0 ? 0.5 : 1,
                                cursor:
                                  emailTimer > 0 ? "not-allowed" : "pointer",
                                background: "none",
                                border: "none",
                                padding: 0,
                              }}
                            >
                              Re-Send OTP
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Single Verify OTP Button */}
                    <div className={styles.btnWrapper}>
                      <CTAButtonV2
                        text={otpVerifying ? "Verifying..." : "Verify OTP"}
                        variant="orange"
                        type="button"
                        disabled={!isOtpComplete || otpVerifying || otpSuccess}
                        onClick={handleVerifyOtp}
                        iconSrc="/images/svg/arrow-forward.svg"
                        className={styles.fullWidthCta}
                        iconWrapperClassName={styles.ctaArrowCompact}
                      />
                    </div>
                    <p className={checkoutStyles.termsText}>
                      By verifying, you accept the{" "}
                      <Link
                        href="/terms-and-conditions"
                        className={checkoutStyles.termsLink}
                      >
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        className={checkoutStyles.termsLink}
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>

                    {/* Success message */}
                    {otpSuccess && (
                      <p
                        className="text-sm text-center mt-3"
                        style={{
                          color: "var(--success-green)",
                          fontFamily: "Poppins",
                        }}
                      >
                        OTP verified successfully! Redirecting...
                      </p>
                    )}

                    {/* Error is shown via toast */}
                  </div>
                )}

                {/* Create Account Form - hidden during OTP verification */}
                {!showOtpVerification && (
                  <div className={styles.createAccountWrapper}>
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      onKeyDown={handleSignupFormKeyDown}
                      noValidate
                      autoComplete="off"
                    >
                      <TextInput
                        label="First Name"
                        required
                        placeholder="Enter Your First Name"
                        autoComplete="off"
                        maxLength={50}
                        error={
                          liveFieldErrors.firstName || errors.firstName?.message
                        }
                        formGroupClassName={styles.formGroup}
                        labelClassName={checkoutStyles.formLabel}
                        inputWrapperClassName={checkoutStyles.phoneWrapper}
                        inputClassName={checkoutStyles.phoneInput}
                        onInput={(e) => {
                          const target = e.currentTarget;
                          const raw = target.value;
                          const lettersOnly = normalizeLettersOnly(raw);
                          const hadInvalidCharacters = lettersOnly !== raw;
                          const normalized = normalizeNameWithInitialCaps(raw);
                          target.value = normalized;
                          updateLiveFieldError(
                            "firstName",
                            hadInvalidCharacters
                              ? "First name can only contain letters"
                              : undefined
                          );
                        }}
                        {...register("firstName")}
                      />

                      <TextInput
                        label="Last Name"
                        required
                        placeholder="Enter Your Last Name"
                        autoComplete="off"
                        maxLength={50}
                        error={
                          liveFieldErrors.lastName || errors.lastName?.message
                        }
                        formGroupClassName={styles.formGroup}
                        labelClassName={checkoutStyles.formLabel}
                        inputWrapperClassName={checkoutStyles.phoneWrapper}
                        inputClassName={checkoutStyles.phoneInput}
                        onInput={(e) => {
                          const target = e.currentTarget;
                          const raw = target.value;
                          const lettersOnly = normalizeLettersOnly(raw);
                          const hadInvalidCharacters = lettersOnly !== raw;
                          const normalized = normalizeNameWithInitialCaps(raw);
                          target.value = normalized;
                          updateLiveFieldError(
                            "lastName",
                            hadInvalidCharacters
                              ? "Last name can only contain letters"
                              : undefined
                          );
                        }}
                        {...register("lastName")}
                      />

                      <PhoneInput
                        label="Phone Number"
                        required
                        placeholder="Enter Your Phone Number"
                        autoComplete="off"
                        countryCode={countryCode}
                        onCountryCodeChange={setCountryCode}
                        countryCodeOptions={mergedCountryCodeOptions}
                        error={
                          liveFieldErrors.phoneNumber ||
                          errors.phoneNumber?.message
                        }
                        formGroupClassName={styles.formGroup}
                        labelClassName={checkoutStyles.formLabel}
                        inputWrapperClassName={checkoutStyles.phoneWrapper}
                        inputClassName={checkoutStyles.phoneInput}
                        countrySelectClassName={checkoutStyles.countrySelect}
                        inputMode="numeric"
                        maxLength={10}
                        onInput={(e) => {
                          const target = e.currentTarget;
                          const raw = target.value;
                          const normalized = normalizePhoneDigits(raw);
                          target.value = normalized;
                          updateLiveFieldError(
                            "phoneNumber",
                            raw !== normalized
                              ? "Phone Number can only contain numbers"
                              : undefined
                          );
                        }}
                        {...register("phoneNumber")}
                      />

                      <TextInput
                        label="Email Address"
                        required
                        type="text"
                        inputMode="email"
                        autoCapitalize="off"
                        placeholder="Enter Your Email Address"
                        autoComplete="off"
                        autoCorrect="off"
                        maxLength={SIGNUP_POPUP_EMAIL_MAX_LENGTH}
                        error={liveFieldErrors.email || errors.email?.message}
                        formGroupClassName={styles.formGroup}
                        labelClassName={checkoutStyles.formLabel}
                        inputWrapperClassName={checkoutStyles.phoneWrapper}
                        inputClassName={checkoutStyles.phoneInput}
                        onInput={(e) =>
                          handleEmailFieldInput(e, {
                            setFieldValue: (value, options) =>
                              setValue("email", value, options),
                            setLiveError: (message) =>
                              updateLiveFieldError("email", message),
                          })
                        }
                        {...register("email", signUpPopupEmailValidateRule)}
                      />

                      <FormDatePicker
                        value={selectedDob}
                        placeholder="Select your date of birth"
                        onChange={(next) =>
                          setValue("dob", next, {
                            shouldValidate: true,
                            shouldDirty: true,
                            shouldTouch: true,
                          })
                        }
                        label="Date of Birth"
                        labelClassName={checkoutStyles.formLabel}
                        fieldWrapperClassName={styles.formGroup}
                        triggerButtonClassName={checkoutStyles.phoneWrapper}
                        triggerButtonStyle={{
                          width: "100%",
                          minHeight: "48px",
                          justifyContent: "space-between",
                        }}
                        displayTextClassName={checkoutStyles.phoneInput}
                        errorMessage={errors.dob?.message}
                      >
                        <input type="hidden" {...register("dob")} />
                      </FormDatePicker>

                      <PasswordInput
                        label="Password"
                        required
                        placeholder="Enter Your Password"
                        autoComplete="off"
                        maxLength={15}
                        error={errors.password?.message}
                        formGroupClassName={styles.formGroup}
                        labelClassName={checkoutStyles.formLabel}
                        inputWrapperClassName={checkoutStyles.phoneWrapper}
                        inputClassName={checkoutStyles.phoneInput}
                        {...register("password")}
                      />

                      <PasswordInput
                        label="Confirm Your Password"
                        required
                        placeholder="Confirm Password"
                        autoComplete="off"
                        maxLength={15}
                        error={errors.confirmPassword?.message}
                        formGroupClassName={styles.formGroup}
                        labelClassName={checkoutStyles.formLabel}
                        inputWrapperClassName={checkoutStyles.phoneWrapper}
                        inputClassName={checkoutStyles.phoneInput}
                        onPaste={(e) => e.preventDefault()}
                        {...register("confirmPassword")}
                      />

                      <div className={styles.conditionWrapper}>
                        <Checkbox
                          checked={promotions}
                          onChange={setPromotions}
                          label="Keep me updated on special promotions and offers."
                          inputClassName={styles.signupCheckboxInput}
                          labelClassName={styles.cbLabel}
                        />

                        {/* <Checkbox
                          checked={whtsappNotifications}
                          onChange={setWhtsappNotifications}
                          label="I would like to get WhatsApp notifications."
                          inputClassName={styles.signupCheckboxInput}
                          labelClassName={styles.cbLabel}
                        /> */}
                      </div>

                      <div className={styles.btnWrapper}>
                        <CTAButtonV2
                          text={isSubmitting ? "Creating..." : "Create Account"}
                          variant="orange"
                          type="submit"
                          disabled={isSubmitting}
                          iconSrc="/images/svg/arrow-forward.svg"
                          className={styles.fullWidthCta}
                          iconWrapperClassName={styles.ctaArrowCompact}
                        />
                      </div>

                      <div className={styles.signUpTextWrapper}>
                        <p className={`${styles.signUpText} !cursor-pointer`}>
                          Already have an account?{" "}
                          <a
                            href="#"
                            className={styles.signUpLink}
                            onClick={(e) => {
                              e.preventDefault();
                              resetAllForms();
                              setActiveView("login");
                            }}
                          >
                            Sign In
                          </a>
                        </p>
                        <p className={`${styles.termsText} !text-center`}>
                          By creating an account, you agree to AOAP&apos;s{" "}
                          <Link
                            href="/terms-and-conditions"
                            className={styles.termsLink}
                          >
                            Terms & Conditions
                          </Link>{" "}
                          and{" "}
                          <Link
                            href="/privacy-policy"
                            className={styles.termsLink}
                          >
                            Privacy Policy
                          </Link>
                          .
                        </p>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}
          {/* REGISTER ENDS */}
          {/* LOGIN */}
          {activeView === "login" && !isLoginMobileOtpStep && (
            <div
              className={`${styles.container} ${
                styles.loginContainer
              } ${isPhoneViewport && isLoginSheetExpanded ? styles.loginContainerExpanded : ""}`}
            >
              <div
                className={`${styles.imageContainer} ${
                  styles.loginImageContainer
                }`}
              >
                {!isPhoneViewport && (
                  <Image
                    src="/images/AOA-icon-white-text-transparent.png"
                    alt="AOA"
                    width={120}
                    height={55.31}
                    className={styles.panelLogoImage}
                  />
                )}
              </div>

              <div
                className={`${styles.formContent} ${styles.loginFormContent} ${
                  isPhoneViewport && isLoginSheetExpanded
                    ? styles.loginFormContentExpanded
                    : ""
                }`}
                onWheel={handleLoginFormWheel}
                onTouchStart={handleLoginFormTouchStart}
                onTouchMove={handleLoginFormTouchMove}
                onTouchEnd={handleLoginFormTouchEnd}
                onTouchCancel={resetLoginFormTouchGesture}
              >
                {isPhoneViewport && (
                  <button
                    type="button"
                    className={styles.mobileBackButton}
                    onClick={handleClose}
                    aria-label="Go back"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15 6L9 12L15 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                )}
                {!isPhoneViewport && (
                  <div className={styles.topActionRow}>
                    <span className={styles.backBtn}>
                      <BackButton onClick={handleClose} />
                    </span>
                    <button
                      onClick={handleClose}
                      className={`${styles.closeButton} ${styles.registerCloseButton}`}
                      aria-label="Close sign up"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M18 6L6 18M6 6L18 18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                )}
                {isPhoneViewport && (
                  <button
                    type="button"
                    className={styles.loginTopHandle}
                    aria-label={
                      isLoginSheetExpanded ? "Collapse form" : "Expand form"
                    }
                    onClick={() =>
                      setIsLoginSheetExpanded((previousState) => !previousState)
                    }
                    onTouchStart={handleLoginHandleTouchStart}
                    onTouchMove={handleLoginHandleTouchMove}
                    onTouchEnd={handleLoginHandleTouchEnd}
                  />
                )}
                <Image
                  src="/images/AOA-icon-black-text-transparent.png"
                  alt="AOA"
                  width={120}
                  height={55.31}
                  className={styles.mobileFormLogo}
                />
                <h2
                  className={`${styles.title} ${styles.loginTitle} max-w-[80%] mx-auto`}
                >
                  {loginMode === "phone"
                    ? "Log In with Phone Number"
                    : "Log In with Email"}
                </h2>

                {loginMode === "phone" && (
                  <>
                    <PhoneInput
                      label="Phone Number"
                      required
                      placeholder="Enter Phone Number"
                      autoComplete="off"
                      countryCode={countryCode}
                      onCountryCodeChange={setCountryCode}
                      countryCodeOptions={mergedCountryCodeOptions}
                      error={loginPhoneError}
                      formGroupClassName={`${checkoutStyles.formGroup} ${styles.loginFieldWidth} mb-4`}
                      labelClassName={checkoutStyles.formLabel}
                      inputWrapperClassName={checkoutStyles.phoneWrapper}
                      inputClassName={checkoutStyles.phoneInput}
                      countrySelectClassName={checkoutStyles.countrySelect}
                      value={phoneNumber}
                      maxLength={10}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const normalized = normalizePhoneDigits(raw);
                        setPhoneNumber(normalized);
                        if (raw !== normalized) {
                          setLoginPhoneError(
                            "Phone Number can only contain numbers"
                          );
                          return;
                        }
                        if (normalized.length > 10) {
                          setLoginPhoneError("Phone Number must be 10 digits");
                          return;
                        }
                        setLoginPhoneError("");
                      }}
                      onBlur={() => {
                        if (phoneNumber.length > 0 && phoneNumber.length < 10) {
                          setLoginPhoneError("Phone Number must be 10 digits");
                          return;
                        }
                        setLoginPhoneError("");
                      }}
                    />

                    <div
                      className={`${styles.btnWrapper} ${styles.loginFieldWidth} mt-4`}
                    >
                      <CTAButtonV2
                        text={
                          phoneLoginSubmitting ? "Sending OTP..." : "Continue"
                        }
                        variant="orange"
                        onClick={handleContinue}
                        iconSrc="/images/svg/arrow-forward.svg"
                        className={styles.fullWidthCta}
                        iconWrapperClassName={styles.ctaArrowCompact}
                        disabled={phoneLoginSubmitting}
                      />
                    </div>
                    <p
                      className={`${checkoutStyles.termsText} ${styles.loginFieldWidth}`}
                    >
                      By signing in, you accept the{" "}
                      <Link
                        href="/terms-and-conditions"
                        className={checkoutStyles.termsLink}
                      >
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        className={checkoutStyles.termsLink}
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </>
                )}

                {loginMode === "email" && (
                  <form
                    onSubmit={handleLoginSubmit(onLoginSubmit)}
                    onKeyDown={handleLoginFormKeyDown}
                    autoComplete="off"
                  >
                    <TextInput
                      label="Email Address"
                      required
                      type="text"
                      inputMode="email"
                      autoCapitalize="off"
                      autoCorrect="off"
                      placeholder="Enter Your Email Address"
                      autoComplete="off"
                      maxLength={SIGNUP_POPUP_EMAIL_MAX_LENGTH}
                      formGroupClassName={`${checkoutStyles.formGroup} ${styles.loginFieldWidth} mb-4`}
                      labelClassName={checkoutStyles.formLabel}
                      inputClassName={checkoutStyles.formInput}
                      error={
                        liveFieldErrors.loginEmail ||
                        loginErrors.loginEmail?.message
                      }
                      onInput={(e) =>
                        handleEmailFieldInput(e, {
                          setFieldValue: (value, options) =>
                            setLoginField("loginEmail", value, options),
                          setLiveError: (message) =>
                            updateLiveFieldError("loginEmail", message),
                        })
                      }
                      {...registerLogin(
                        "loginEmail",
                        signUpPopupEmailValidateRule
                      )}
                    />

                    <PasswordInput
                      label="Password"
                      required
                      placeholder="Enter Your Password"
                      autoComplete="off"
                      maxLength={15}
                      formGroupClassName={`${checkoutStyles.formGroup} ${styles.loginFieldWidth} mb-4`}
                      labelClassName={checkoutStyles.formLabel}
                      inputWrapperClassName={checkoutStyles.phoneWrapper}
                      inputClassName={checkoutStyles.phoneInput}
                      error={loginErrors.loginPassword?.message}
                      {...registerLogin("loginPassword")}
                    />

                    <div className="text-right mb-2">
                      <button
                        type="button"
                        onClick={() => {
                          const currentEmail =
                            getLoginValues().loginEmail || "";
                          setForgotPasswordEmail(currentEmail);
                          setActiveView("forgotPassword");
                        }}
                        className={styles.forgotPasswordLink}
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div
                      className={`${styles.btnWrapper} ${styles.loginFieldWidth} mt-4`}
                    >
                      <CTAButtonV2
                        text={isLoginSubmitting ? "Signing in..." : "Continue"}
                        variant="orange"
                        type="submit"
                        iconSrc="/images/svg/arrow-forward.svg"
                        className={styles.fullWidthCta}
                        iconWrapperClassName={styles.ctaArrowCompact}
                        disabled={isLoginSubmitting}
                      />
                    </div>

                    <p
                      className={`${checkoutStyles.termsText} ${styles.loginFieldWidth}`}
                    >
                      By signing in, you accept the{" "}
                      <Link
                        href="/terms-and-conditions"
                        className={checkoutStyles.termsLink}
                      >
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        className={checkoutStyles.termsLink}
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}

                <div className={styles.separatorContainer}>
                  <div className={styles.separatorLine} />
                  <span className={`${styles.separatorText} !font-semibold`}>
                    Or Continue
                  </span>
                  <div className={styles.separatorLine} />
                </div>

                <div
                  className={`${checkoutStyles.socialButtons} ${styles.loginSocialButtons}`}
                >
                  <button
                    type="button"
                    className={checkoutStyles.socialButton}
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
                  {/* <button type="button" className={checkoutStyles.socialButton}>
                    <Image
                      src="/images/svg/facebook.svg"
                      alt="Facebook"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </button>
                  <button type="button" className={checkoutStyles.socialButton}>
                    <Image
                      src="/images/svg/apple.svg"
                      alt="Apple"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </button> */}
                </div>

                <button
                  type="button"
                  className={`${checkoutStyles.emailButton} ${styles.loginSwitchModeButton} w-full mt-[1.5rem] mb-4 mx-auto`}
                  onClick={() => {
                    if (loginMode === "phone") {
                      setLoginMode("email");
                    } else {
                      resetLogin(
                        { loginEmail: "", loginPassword: "" },
                        {
                          keepErrors: false,
                          keepDirty: false,
                          keepIsSubmitted: false,
                          keepTouched: false,
                          keepIsValid: false,
                          keepSubmitCount: false,
                        }
                      );
                      setLoginMode("phone");
                    }
                  }}
                >
                  {loginMode === "phone" ? (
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
                  ) : (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.5 17.5V16.25C12.5 14.8693 11.3807 13.75 10 13.75H5.83333C4.45262 13.75 3.33333 14.8693 3.33333 16.25V17.5M16.6667 8.33333V12.5M18.75 10.4167H14.5833M10.4167 6.25C10.4167 7.86083 9.11083 9.16667 7.5 9.16667C5.88917 9.16667 4.58333 7.86083 4.58333 6.25C4.58333 4.63917 5.88917 3.33333 7.5 3.33333C9.11083 3.33333 10.4167 4.63917 10.4167 6.25Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  <span>
                    {loginMode === "phone"
                      ? "Continue with Email"
                      : "Continue with Phone no."}
                  </span>
                </button>

                <p
                  className={`${checkoutStyles.signUpText} ${styles.loginSignupText} !text-center !cursor-pointer`}
                >
                  Don&apos;t have an account?{" "}
                  <a
                    href="#"
                    className={checkoutStyles.signUpLink}
                    onClick={(e) => {
                      e.preventDefault();
                      resetAllForms();
                      setActiveView("register");
                    }}
                  >
                    Sign Up
                  </a>
                </p>
              </div>
            </div>
          )}
          {/* LOGIN ENDS */}

          {activeView === "forgotPassword" && (
            <ForgotPassword
              onClose={handleClose}
              isPhoneViewport={isPhoneViewport}
              currentLoginEmail={forgotPasswordEmail}
              setView={setActiveView}
            />
          )}
        </DialogContent>
      </Dialog>
      <div>
        <AccountCreatedPopup
          open={showSuccessPopup}
          onOpenChange={handleAccountCreatedOpenChange}
          onGoToAccount={handleGoToAccountFromSuccess}
        />
      </div>
    </>
  );
}
