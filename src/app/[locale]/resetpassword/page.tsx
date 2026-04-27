"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import PasswordInput from "@/components/common/form-fields/PasswordInput";
import TextInput from "@/components/common/form-fields/TextInput";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import { SuccessModal } from "@/components/common/ResetPasswordSuccess";
import styles from "@/components/common/SignUpPopup.module.scss";
import MobileSidebar from "@/components/MobileSidebar";
import {
  PASSWORD_LOWERCASE_REGEX,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_NUMBER_REGEX,
  PASSWORD_SPECIAL_CHAR_REGEX,
  PASSWORD_UPPERCASE_REGEX,
} from "@/data/signUpPopupSchemas";
import { useMobile } from "@/hooks/useMobile";
import { useRouter } from "@/i18n/navigation";
import {
  resetGuestPassword,
  SetNewPassword,
  ValidateToken,
} from "@/lib/api/guests";
import { validateEmailIndustry } from "@/lib/constants/authValidation";
import showToast from "@/lib/toast";
import checkoutStyles from "@/styles/scss/Checkout.module.scss";
import { isAxiosError } from "axios";
import { ArrowLeft, Check, Dot, RectangleEllipsis, X } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";

// Returns true if password meets all requirements
const isPasswordValid = (password: string): boolean => {
  if (!password) return false;
  if (password.length < PASSWORD_MIN_LENGTH) return false;
  if (password.length > PASSWORD_MAX_LENGTH) return false;
  if (!PASSWORD_UPPERCASE_REGEX.test(password)) return false;
  if (!PASSWORD_LOWERCASE_REGEX.test(password)) return false;
  if (!PASSWORD_NUMBER_REGEX.test(password)) return false;
  if (!PASSWORD_SPECIAL_CHAR_REGEX.test(password)) return false;
  if (/\s/.test(password)) return false;
  return true;
};

// Checklist items with dynamic status
const getChecklistItems = (password: string) => [
  {
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    check: password.length >= PASSWORD_MIN_LENGTH,
  },
  {
    label: "At least an uppercase letter",
    check: PASSWORD_UPPERCASE_REGEX.test(password),
  },
  { label: "At least a number", check: PASSWORD_NUMBER_REGEX.test(password) },
  {
    label: "At least a special character",
    check: PASSWORD_SPECIAL_CHAR_REGEX.test(password),
  },
];

const ResetPasswordContent = () => {
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const [confirmError, setConfirmError] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [resending, setResending] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(true);
  const [isTokenVerified, setIstokenVerified] = useState<boolean>(false);
  const [redirecting, setRedirecting] = useState<boolean>(false);
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Show red border on password field only after user has typed and password is invalid
  const showPasswordError = password.length > 0 && !isPasswordValid(password);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const e_mail = searchParams.get("email");
  const isMobile = useMobile();

  const verifyToken = async () => {
    if (!token) {
      setIsVerifying(false);
      return;
    }
    try {
      const response = await ValidateToken(token);
      console.log(response);
      console.log("Full API Response:", response);

      const { statusCode, message } = response;
      if (statusCode == 200) {
        setIstokenVerified(true);
      }
    } catch (error) {
      //catch is empty
    } finally {
      setIsVerifying(false);
      if (e_mail) {
        setEmail(e_mail);
      }
    }
  };

  useEffect(() => {
    verifyToken();
  }, [token]);

  const router = useRouter();

  const handleBackToLogin = () => {
    setRedirecting(true);
    router.push("/?auth=login");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    setConfirmError("");
    if (password == "" && confirmPassword == "") {
      setPasswordError("Password is required");
      setConfirmError("Please confirm your password");
    }
    // Check password validity
    if (!isPasswordValid(password)) {
      // The checklist already shows what's missing, no need to set extra error
      return;
    }

    // Check confirm password
    if (!confirmPassword) {
      setConfirmError("Please confirm your password");
      return;
    }
    if (password !== confirmPassword) {
      setConfirmError("Passwords do not match");
      return;
    }

    if (!token) {
      setApiError("Invalid or missing reset token.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await SetNewPassword({
        token: token,
        newPassword: password,
        confirmPassword: confirmPassword,
      });

      if (response.statusCode == 200) {
        setModalOpen(true);
      }
    } catch (error) {
      if (isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to reset password.";
        setApiError(message);
        showToast.error("Error", message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordError("");
  };

  const handleResend = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError("Email is required");
      return;
    }
    const { value, error } = validateEmailIndustry(trimmedEmail);
    if (!value) {
      setEmailError(error);
      return;
    }
    setEmailError("");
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

  if (isVerifying) {
    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col justify-around h-screen">
        <div>
          <MobileSidebar
            isOpen={isMobile && isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          />
          <MainNavbarV2
            stickyShowsNavLinks={false}
            stickyByDefault={true}
            showFiltersButton={true}
            hideCta
            hideAuth={false}
            hideBookingWidget={true}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          />
        </div>
        {isTokenVerified ? (
          <div className="flex flex-col items-center justify-center px-4">
            <div className="bg-orange-100 size-14 rounded-full flex items-center justify-center">
              <RectangleEllipsis className="text-[var(--brand-orange-200)] size-6" />
            </div>
            <h1 className="text-2xl font-semibold py-4">Set New Password</h1>
            <p className="text-sm text-[var(--accent-dark)]">
              Must be at least 8 characters.
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-md">
              <div className="flex-col py-6">
                {/* New Password Field */}
                <div>
                  <PasswordInput
                    label="New Password"
                    required
                    placeholder="Enter Your New Password"
                    autoComplete="off"
                    maxLength={PASSWORD_MAX_LENGTH}
                    value={password}
                    onChange={(e) => {
                      handleChange(e);
                    }}
                    error={showPasswordError || passwordError ? " " : ""}
                    formGroupClassName={styles.formGroup}
                    labelClassName={checkoutStyles.formLabel}
                    inputWrapperClassName={checkoutStyles.phoneWrapper}
                    inputClassName={checkoutStyles.phoneInput}
                  />

                  {/* Show checklist only after user starts typing */}
                  {password.length > 0 && (
                    <div className="mt-2 text-sm">
                      <p className="font-medium text-gray-700">
                        Your password must contain:
                      </p>
                      <ul className="list-none space-y-0.5 mt-1">
                        {getChecklistItems(password).map((item, idx) => (
                          <li
                            key={idx}
                            className={`flex items-center gap-1 ${
                              item.check ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {item.check ? (
                              <Check className="size-4" />
                            ) : (
                              <Dot className="size-4" />
                            )}
                            {item.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {passwordError && (
                    <div className="text-xs text-red-600">
                      {" "}
                      {passwordError}{" "}
                    </div>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div className="py-4">
                  <PasswordInput
                    label="Confirm Your Password"
                    required
                    placeholder="Confirm Your New Password"
                    autoComplete="off"
                    maxLength={PASSWORD_MAX_LENGTH}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (confirmError) setConfirmError("");
                    }}
                    error={confirmError ? " " : ""}
                    onPaste={(e) => e.preventDefault()}
                    formGroupClassName={styles.formGroup}
                    labelClassName={checkoutStyles.formLabel}
                    inputWrapperClassName={checkoutStyles.phoneWrapper}
                    inputClassName={checkoutStyles.phoneInput}
                  />
                  {confirmError && (
                    <p className="text-red-600 text-xs mt-1">{confirmError}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div>
                  <CTAButtonV2
                    text={isSubmitting ? "Resetting..." : "Set New Password"}
                    variant="orange"
                    showAnimation
                    iconSrc="/icons/arrow_forward.svg"
                    iconClassName="!size-4"
                    className="w-full"
                    disabled={isSubmitting}
                    type="submit"
                  />
                </div>
              </div>
            </form>
          </div>
        ) : (
          <div className="w-full flex flex-col text-center items-center justify-center gap-4 ">
            <div className="flex justify-center items-center size-16 bg-orange-100 rounded-full">
              <Image
                src={"/icons/expired-sesssion-icon.svg"}
                alt={"Expired Sesssion Icon"}
                width={100}
                height={100}
                className="size-10"
              />
            </div>
            <div className="flex flex-col gap-2 max-w-md mx-auto">
              <h1 className="text-md md:text-2xl font-[syne] font-semibold">
                Session Expired
              </h1>
              <p className="text-center text-[var(--accent-dark)]">
                This password reset link has expired or is no longer valid. For
                your security, please request a new link to reset your password.
              </p>
            </div>
            <div className="h-[1px] my-4 w-md bg-gray-200" />
            <div className="w-sm">
              <TextInput
                label="Email Address"
                required
                type="email"
                placeholder="Enter Your Email Address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError("");
                }}
                formGroupClassName={checkoutStyles.formGroup}
                labelClassName={checkoutStyles.formLabel}
                inputClassName={checkoutStyles.formInput}
                error={emailError}
              />
            </div>
            <CTAButtonV2
              text={resending ? "Sending..." : "Set New Password"}
              iconSrc="/icons/arrow_forward.svg"
              iconClassName="!size-4"
              className="w-sm z-50"
              disabled={resending}
              variant="orange"
              onClick={() => {
                handleResend();
              }}
            />
            <div
              className={`flex gap-2 hover:text-[var(--brand-orange-200)] ${redirecting && "disabled cursor-not-allowed"}`}
            >
              <ArrowLeft className={`size-5`} />
              <button
                type="button"
                className={`text-bold text-black ${redirecting && "disabled cursor-not-allowed"}`}
                onClick={() => {
                  handleBackToLogin();
                }}
              >
                {redirecting ? "Redirecting..." : "Back to login"}
              </button>
            </div>
          </div>
        )}

        {isModalOpen && (
          <SuccessModal
            handleClick={() => {
              handleBackToLogin();
            }}
            btnText={redirecting ? "Redirecting..." : "Go to Login"}
            navigating={redirecting}
            onOpenChange={() => {
              setModalOpen(false);
            }}
          />
        )}
      </div>
    </>
  );
};

const ResetPassword = () => {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
};

export default ResetPassword;
