"use client";

import styles from "@/components/common/SignUpPopup.module.scss";
import { resetGuestPassword } from "@/lib/api/guests";
import {
  MOBILE_AUTH_SHEET_COLLAPSE_PX,
  MOBILE_AUTH_SHEET_DISMISS_PX,
  MOBILE_AUTH_SHEET_EXPAND_PX,
  MOBILE_AUTH_SHEET_WHEEL_MIN_ABS,
  validateEmailIndustry,
} from "@/lib/constants/authValidation";
import { showToast } from "@/lib/toast";
import checkoutStyles from "@/styles/scss/Checkout.module.scss";
import { isAxiosError } from "axios";
import { ChevronLeft, Mail, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import BackButton from "./BackButton";
import CTAButtonV2 from "./CTAButtonV2";
import TextInput from "./form-fields/TextInput";

function touchStartedOnFormControl(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      "input, textarea, select, [contenteditable='true'], [role='combobox'], [role='spinbutton'], [role='textbox']"
    )
  );
}

type ForgotPasswordProps = {
  setView: (view: "register" | "login" | "forgotPassword") => void;
  onClose: () => void;
  isPhoneViewport: boolean;
  currentLoginEmail: string;
};

export default function ForgotPassword({
  onClose,
  setView,
  isPhoneViewport,
  currentLoginEmail,
}: ForgotPasswordProps) {
  // State
  const [email, setEmail] = useState<string>(currentLoginEmail);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [sent, setSent] = useState<boolean>(false);
  const [resending, setResending] = useState<boolean>(false);

  // Mobile sheet expansion
  const [isSheetExpanded, setIsSheetExpanded] = useState<boolean>(false);
  const handleTouchStartYRef = useRef<number | null>(null);
  const handleTouchDeltaYRef = useRef(0);
  const formTouchStartYRef = useRef<number | null>(null);
  const formTouchMaxDownRef = useRef(0);
  const formTouchMaxUpRef = useRef(0);
  const formGestureFromControlRef = useRef(false);

  // Touch handlers for mobile handle
  const handleHandleTouchStart = (e: React.TouchEvent<HTMLButtonElement>) => {
    handleTouchStartYRef.current = e.touches[0]?.clientY ?? null;
    handleTouchDeltaYRef.current = 0;
  };

  const handleHandleTouchMove = (e: React.TouchEvent<HTMLButtonElement>) => {
    const startY = handleTouchStartYRef.current;
    if (startY == null) return;
    handleTouchDeltaYRef.current = e.touches[0].clientY - startY;
    if (e.cancelable) e.preventDefault();
  };

  const handleHandleTouchEnd = () => {
    const dragDistance = handleTouchDeltaYRef.current;
    const dragThreshold = 35;
    if (dragDistance <= -dragThreshold) {
      setIsSheetExpanded(true);
    } else if (dragDistance >= dragThreshold) {
      setIsSheetExpanded(false);
    }
    handleTouchStartYRef.current = null;
    handleTouchDeltaYRef.current = 0;
  };

  const handleFormWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!isPhoneViewport) return;
    if (Math.abs(e.deltaY) < MOBILE_AUTH_SHEET_WHEEL_MIN_ABS) return;
    const isAtTop = e.currentTarget.scrollTop <= 0;
    if (!isSheetExpanded) {
      if (e.deltaY < -MOBILE_AUTH_SHEET_WHEEL_MIN_ABS) {
        setIsSheetExpanded(true);
      } else if (e.deltaY > MOBILE_AUTH_SHEET_WHEEL_MIN_ABS && isAtTop) {
        onClose();
      }
      return;
    }
    if (e.deltaY > MOBILE_AUTH_SHEET_WHEEL_MIN_ABS && isAtTop)
      setIsSheetExpanded(false);
  };

  const handleFormTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    formGestureFromControlRef.current = touchStartedOnFormControl(e.target);
    formTouchStartYRef.current = e.touches[0]?.clientY ?? null;
    formTouchMaxDownRef.current = 0;
    formTouchMaxUpRef.current = 0;
  };

  const handleFormTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isPhoneViewport) return;
    const startY = formTouchStartYRef.current;
    if (startY == null) return;
    const deltaY = e.touches[0].clientY - startY;
    formTouchMaxDownRef.current = Math.max(formTouchMaxDownRef.current, deltaY);
    formTouchMaxUpRef.current = Math.max(formTouchMaxUpRef.current, -deltaY);
  };

  const handleFormTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startedOnField = formGestureFromControlRef.current;
    const isAtTop = e.currentTarget.scrollTop <= 0;
    const maxDown = formTouchMaxDownRef.current;
    const maxUp = formTouchMaxUpRef.current;

    formTouchStartYRef.current = null;
    formTouchMaxDownRef.current = 0;
    formTouchMaxUpRef.current = 0;
    formGestureFromControlRef.current = false;

    // Gestures starting on inputs/controls should never collapse/dismiss sheet.
    if (startedOnField) return;

    if (!isSheetExpanded && maxUp >= MOBILE_AUTH_SHEET_EXPAND_PX) {
      setIsSheetExpanded(true);
      return;
    }

    if (
      !isSheetExpanded &&
      maxDown >= MOBILE_AUTH_SHEET_DISMISS_PX &&
      isAtTop
    ) {
      onClose();
      return;
    }

    if (
      isSheetExpanded &&
      maxDown >= MOBILE_AUTH_SHEET_COLLAPSE_PX &&
      isAtTop
    ) {
      setIsSheetExpanded(false);
    }
  };

  // API calls
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Email is required");
      return;
    }
    const { value, error: validationError } =
      validateEmailIndustry(trimmedEmail);
    if (!value) {
      setError(validationError);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await resetGuestPassword({ email: value });
      setSent(true);
    } catch (error) {
      if (isAxiosError(error)) {
        const serverMessage =
          error.response?.data?.message || "An unexpected error occurred";
        showToast.error("Error", serverMessage);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;
    const { value } = validateEmailIndustry(trimmedEmail);
    if (!value) return;
    setResending(true);
    try {
      await resetGuestPassword({ email: value });
      showToast.success("Resent", "Reset instructions have been resent.");
    } catch {
      showToast.error("Error", "Could not resend. Please try again.");
    } finally {
      setResending(false);
    }
  };

  const handleBack = () => {
    if (sent) {
      setSent(false);
      setError("");
    } else {
      setView("login");
    }
  };

  return (
    <div
      className={`${styles.container} ${
        isPhoneViewport ? styles.loginContainer : ""
      } ${isPhoneViewport && isSheetExpanded ? styles.loginContainerExpanded : ""}`}
    >
      <div
        className={`${styles.imageContainer} ${
          isPhoneViewport ? styles.loginImageContainer : ""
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
        className={`${styles.formContent} ${
          isPhoneViewport ? styles.loginFormContent : ""
        } ${
          isPhoneViewport && isSheetExpanded
            ? styles.loginFormContentExpanded
            : ""
        }`}
        onWheel={isPhoneViewport ? handleFormWheel : undefined}
        onTouchStart={isPhoneViewport ? handleFormTouchStart : undefined}
        onTouchMove={isPhoneViewport ? handleFormTouchMove : undefined}
        onTouchEnd={isPhoneViewport ? handleFormTouchEnd : undefined}
      >
        {/* Desktop top row */}
        {!isPhoneViewport && (
          <div className={styles.topActionRow}>
            <span className={styles.backBtn}>
              <BackButton onClick={handleBack} />
            </span>
            <button
              onClick={onClose}
              className={`${styles.closeButton} ${styles.registerCloseButton}`}
              aria-label="Close"
            >
              <X className="size-6" />
            </button>
          </div>
        )}

        {/* Mobile back button */}
        {isPhoneViewport && (
          <button
            type="button"
            className={styles.mobileBackButton}
            onClick={handleBack}
            aria-label="Go back"
          >
            <ChevronLeft className="size-6" />
          </button>
        )}

        {/* Mobile handle */}
        {isPhoneViewport && (
          <button
            type="button"
            className={styles.loginTopHandle}
            aria-label={isSheetExpanded ? "Collapse form" : "Expand form"}
            onClick={() => setIsSheetExpanded((prev) => !prev)}
            onTouchStart={handleHandleTouchStart}
            onTouchMove={handleHandleTouchMove}
            onTouchEnd={handleHandleTouchEnd}
          />
        )}

        <Image
          src="/images/AOA-icon-black-text-transparent.png"
          alt="AOA"
          width={120}
          height={55.31}
          className={`${styles.mobileFormLogo}`}
        />

        {!sent ? (
          <div className={isPhoneViewport ? "" : "mt-[8em]"}>
            <h2 className={styles.title}>Forgot Password</h2>
            <p className={styles.forgotPasswordDescription}>
              Enter the email associated with your account and we&apos;ll send
              you instructions for resetting your password.
            </p>
            <form onSubmit={handleSubmit}>
              <TextInput
                label="Email Address"
                required
                type="text"
                placeholder="Enter Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                formGroupClassName={`${checkoutStyles.formGroup} ${styles.loginFieldWidth} mb-4`}
                labelClassName={checkoutStyles.formLabel}
                error={error}
                inputClassName={checkoutStyles.formInput}
              />

              <div>
                <CTAButtonV2
                  text={submitting ? "Sending..." : "Continue"}
                  variant="orange"
                  type="submit"
                  disabled={submitting}
                  iconSrc="/images/svg/arrow-forward.svg"
                  className={"h-4 w-full my-6"}
                  iconWrapperClassName={styles.ctaArrowCompact}
                />
              </div>
              <div className="md:absolute md:bottom-8 left-0 right-0 text-sm font-medium w-full text-center text-black">
                Don&apos;t have an account?{" "}
                <span
                  className="cursor-pointer text-[var(--brand-orange-200)] hover:underline"
                  onClick={() => {
                    setView("register");
                  }}
                >
                  Sign Up
                </span>
              </div>
            </form>
          </div>
        ) : (
          <div className="h-full w-full flex flex-col text-center items-center justify-center">
            <div className="flex items-center justify-center">
              <div className="flex items-center justify-center bg-orange-100 rounded-full size-14">
                <Mail className="size-8 text-orange-500" />
              </div>
            </div>
            <h2 className={styles.confirmationTitle}>Check Your Email</h2>
            <p className={styles.confirmationText}>
              Thanks! We&apos;ve sent instructions for resetting your password
              to your email address.
            </p>
            <div className={styles.resendWrapper}>
              <span className={styles.resendLabel}>
                Didn&apos;t receive the email?
              </span>
              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className={styles.resendButton}
              >
                {resending ? "Sending..." : "Resend"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
