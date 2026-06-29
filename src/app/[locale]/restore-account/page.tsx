"use client";

import { isAxiosError } from "axios";
import { PhoneIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useMemo, useState } from "react";

import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import { VerificationRow } from "@/components/common/VerificationRow";
import { EmailIcon } from "@/components/icons/EmailIcon";
import MobileSidebar from "@/components/MobileSidebar";
import RestoreAccountHero from "@/components/restore-account/RestoreAccountHero";
import RestoreAccountVerification, {
  RestoreVerificationMethod,
} from "@/components/restore-account/RestoreAccountVerification";

import { useMobile } from "@/hooks/useMobile";
import { useRouter } from "@/i18n/navigation";
import {
  sendRestoreAccountOtp,
  verifyRestoreAccountOtp,
} from "@/lib/api/guests";
import { showToast } from "@/lib/toast";
import { maskEmail, maskPhone } from "@/lib/utils/common";
import { ResendOtpChannel } from "@/types/auth";

enum RestoreAccountView {
  METHODS = "methods",
  VERIFY = "verify",
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function getOtpType(method: RestoreVerificationMethod): ResendOtpChannel {
  return method === RestoreVerificationMethod.EMAIL
    ? ResendOtpChannel.EMAIL
    : ResendOtpChannel.MOBILE;
}

const RestoreAccountContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [view, setView] = useState<RestoreAccountView>(
    RestoreAccountView.METHODS
  );
  const [verificationMethod, setVerificationMethod] =
    useState<RestoreVerificationMethod>(RestoreVerificationMethod.EMAIL);
  const [sendingMethod, setSendingMethod] =
    useState<RestoreVerificationMethod | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const isMobile = useMobile();

  const emailFromUrl = searchParams.get("email") ?? "";
  const token = searchParams.get("msscord") ?? "";

  const { email, phone } = useMemo(() => {
    const payload = token ? decodeJwtPayload(token) : null;
    return {
      email: emailFromUrl || (payload?.email as string) || "",
      phone: (payload?.mobile as string) || "",
    };
  }, [emailFromUrl, token]);

  const buildRestorePayload = useCallback(
    (method: RestoreVerificationMethod) => ({
      msscord: token,
      email,
      mobile: phone,
      type: getOtpType(method),
    }),
    [email, phone, token]
  );

  const sendOtp = useCallback(
    async (method: RestoreVerificationMethod) => {
      if (!token) {
        throw new Error("Missing restore token");
      }
      return await sendRestoreAccountOtp(buildRestorePayload(method));
    },
    [buildRestorePayload, token]
  );

  const handleSelectMethod = async (method: RestoreVerificationMethod) => {
    if (sendingMethod) return;

    setSendingMethod(method);
    try {
      const response = await sendRestoreAccountOtp(buildRestorePayload(method));

      showToast.success(
        "Code sent",
        response?.message ??
          `A verification code was sent to your ${method === RestoreVerificationMethod.EMAIL ? "email" : "phone"}.`
      );
      setVerificationMethod(method);
      setView(RestoreAccountView.VERIFY);
    } catch (error) {
      if (isAxiosError(error)) {
        showToast.error(
          "Could not send code",
          error.response?.data?.message ||
            "Failed to send verification code. Please try again."
        );
      }
    } finally {
      setSendingMethod(null);
    }
  };

  const handleVerify = useCallback(
    async (otp: string, method: RestoreVerificationMethod) => {
      if (!token) {
        showToast.error(
          "Invalid link",
          "Missing or expired restore token. Please request a new link."
        );
        return;
      }

      try {
        const response = await verifyRestoreAccountOtp({
          ...buildRestorePayload(method),
          otp,
        });

        showToast.success(
          "Account restored",
          response?.message ||
            "Your account has been restored. You can now log in."
        );
        router.push("/?auth=login");
      } catch (error) {
        if (isAxiosError(error)) {
          showToast.error(
            "Verification failed",
            error.response?.data?.message ||
              "Invalid or expired verification code. Please try again."
          );
        }
        throw error;
      }
    },
    [buildRestorePayload, router, token]
  );

  const handleResendOtp = useCallback(async () => {
    try {
      const response = await sendOtp(verificationMethod);
      showToast.success(
        "Code sent",
        response?.message ??
          `A verification code was sent to your ${verificationMethod === RestoreVerificationMethod.EMAIL ? "email" : "phone"}.`
      );
    } catch (error) {
      if (isAxiosError(error)) {
        showToast.error(
          "Could not send code",
          error.response?.data?.message ||
            "Failed to send verification code. Please try again."
        );
      }
    }
  }, [sendOtp, token, verificationMethod]);

  return (
    <div className="flex h-screen items-center justify-center px-4 py-10 sm:px-6 overflow-hidden">
      <div>
        <MobileSidebar
          isOpen={isMobile && isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
        <MainNavbarV2
          stickyShowsNavLinks={false}
          stickyByDefault={true}
          showFiltersButton={false}
          hideCta
          hideAuth={true}
          hideBookingWidget={true}
          hideDesktopBookingWidget={true}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      </div>

      <div className="flex w-full max-w-md flex-col mt-20 overflow-hidden rounded-xl border border-gray-300 bg-white shadow-md">
        <RestoreAccountHero />

        {view === RestoreAccountView.METHODS ? (
          <>
            <div className="flex flex-col items-center gap-3 px-6 pt-8 text-center sm:px-8">
              <h1 className="font-[syne] text-2xl font-semibold text-(--brand-black)">
                Restore your account
              </h1>
              <p className="max-w-sm text-sm leading-6 text-(--brand-black) sm:text-base">
                Choose a verification method to confirm your identity and regain
                access to your account.
              </p>
            </div>

            <div className="flex flex-col gap-4 px-6 py-8 sm:px-8">
              {email ? (
                <VerificationRow
                  icon={EmailIcon}
                  title="Email verification"
                  value={
                    sendingMethod === RestoreVerificationMethod.EMAIL
                      ? "Sending verification code..."
                      : maskEmail(email)
                  }
                  onClick={
                    sendingMethod
                      ? undefined
                      : () =>
                          void handleSelectMethod(
                            RestoreVerificationMethod.EMAIL
                          )
                  }
                />
              ) : null}

              {phone ? (
                <VerificationRow
                  icon={(props) => (
                    <PhoneIcon
                      {...props}
                      className="size-3 text-white stroke-2 text-green-500"
                    />
                  )}
                  iconBgClass="flex items-center justify-center bg-(--success-dark) size-6 rounded-full"
                  title="Phone verification"
                  value={
                    sendingMethod === RestoreVerificationMethod.PHONE
                      ? "Sending verification code..."
                      : maskPhone(phone)
                  }
                  onClick={
                    sendingMethod
                      ? undefined
                      : () =>
                          void handleSelectMethod(
                            RestoreVerificationMethod.PHONE
                          )
                  }
                />
              ) : null}

              {!email && !phone ? (
                <p className="text-center text-sm text-(--brand-black)">
                  Invalid or expired restore link. Please request a new one.
                </p>
              ) : null}
            </div>
          </>
        ) : (
          <RestoreAccountVerification
            method={verificationMethod}
            email={email}
            phone={phone}
            onBack={() => setView(RestoreAccountView.METHODS)}
            onResendOtp={handleResendOtp}
            onVerify={handleVerify}
          />
        )}
      </div>
    </div>
  );
};

const RestoreAccount = () => {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center">
          <LoadingSpinner />
        </div>
      }
    >
      <RestoreAccountContent />
    </Suspense>
  );
};

export default RestoreAccount;
