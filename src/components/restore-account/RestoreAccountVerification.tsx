"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

import BackButton from "@/components/common/BackButton";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { Button } from "@/components/ui/Button";

import { COMMON_LIMITS, otpCodeSchema } from "@/schemas/CommonSchema";
import { cn } from "@/lib/utils";
import { maskEmail, maskPhone } from "@/lib/utils/common";
import { ButtonVariant } from "@/types/common";

export enum RestoreVerificationMethod {
  EMAIL = "email",
  PHONE = "phone",
}

type RestoreAccountVerificationProps = {
  method: RestoreVerificationMethod;
  email: string;
  phone: string;
  onBack: () => void;
  onResendOtp?: () => Promise<void>;
  onVerify?: (otp: string, method: RestoreVerificationMethod) => Promise<void>;
};

const EMPTY_OTP = Array.from({ length: COMMON_LIMITS.OTP_LENGTH }, () => "");

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function RestoreAccountVerification({
  method,
  email,
  phone,
  onBack,
  onResendOtp,
  onVerify,
}: RestoreAccountVerificationProps) {
  const [otp, setOtp] = useState<string[]>(EMPTY_OTP);
  const [timer, setTimer] = useState<number>(COMMON_LIMITS.OTP_RESEND_SECONDS);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [isResending, setIsResending] = useState<boolean>(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const maskedContact =
    method === RestoreVerificationMethod.EMAIL
      ? maskEmail(email)
      : maskPhone(phone);
  const title =
    method === RestoreVerificationMethod.EMAIL
      ? "Verify Your Email"
      : "Verify Your Phone Number";
  const isOtpComplete = otp.every((digit) => digit !== "");

  const handleOtpChange = (index: number, value: string) => {
    const nextOtp = [...otp];
    nextOtp[index] = value;
    setOtp(nextOtp);

    if (value && index < COMMON_LIMITS.OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();

    const parsedOtp = otpCodeSchema.safeParse(
      event.clipboardData.getData("text")
    );
    if (!parsedOtp.success) return;

    const digits = parsedOtp.data.split("");
    setOtp(digits);
    otpRefs.current[COMMON_LIMITS.OTP_LENGTH - 1]?.focus();
  };

  const handleResend = async () => {
    if (timer > 0 || isResending || !onResendOtp) return;

    setIsResending(true);
    try {
      await onResendOtp();
      setTimer(COMMON_LIMITS.OTP_RESEND_SECONDS);
      setOtp(EMPTY_OTP);
      otpRefs.current[0]?.focus();
    } finally {
      setIsResending(false);
    }
  };

  const handleVerify = useCallback(async () => {
    if (!isOtpComplete || isVerifying) return;

    setIsVerifying(true);
    try {
      await onVerify?.(otp.join(""), method);
    } finally {
      setIsVerifying(false);
    }
  }, [isOtpComplete, isVerifying, method, onVerify, otp]);

  useEffect(() => {
    setOtp(EMPTY_OTP);
    setTimer(COMMON_LIMITS.OTP_RESEND_SECONDS);
    otpRefs.current[0]?.focus();
  }, [method]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [method]);

  return (
    <div className="flex flex-col px-6 pb-8 pt-6 sm:px-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-[syne] text-2xl font-semibold text-(--brand-black)">
          {title}
        </h1>
        <p className="max-w-sm text-sm leading-6 text-(--brand-black) sm:text-base">
          We&apos;ve sent a verification code to{" "}
          <span className="font-medium text-(--brand-black)">
            {maskedContact}
          </span>
          . Enter the code below to restore access to your account.
        </p>
      </div>

      <div className="mt-8 flex justify-center gap-2 sm:gap-3">
        {otp.map((digit, index) => (
          <input
            key={`restore-otp-${index}`}
            ref={(element) => {
              otpRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]"
            autoComplete="one-time-code"
            maxLength={1}
            value={digit}
            onChange={(event) => handleOtpChange(index, event.target.value)}
            onKeyDown={(event) => handleOtpKeyDown(index, event)}
            onPaste={handleOtpPaste}
            aria-label={`Verification code digit ${index + 1}`}
            className={cn(
              "aspect-square w-full max-w-12 rounded-md border bg-white text-center text-lg font-medium text-(--brand-black) transition-colors",
              digit ? "border-(--brand-orange-200)" : "border-gray-300",
              "focus:border-(--brand-orange-200) focus:outline-none"
            )}
          />
        ))}
      </div>

      <p className="mt-5 text-center text-sm text-(--brand-black)">
        Didn&apos;t receive the code?{" "}
        <Button
          type="button"
          variant={ButtonVariant.NONE}
          onClick={() => void handleResend()}
          disabled={timer > 0 || isResending}
          className={cn(
            "inline-flex h-auto min-h-0 p-0 font-medium text-(--brand-orange) underline underline-offset-2",
            timer > 0 || isResending
              ? "cursor-default opacity-80"
              : "hover:opacity-90"
          )}
        >
          {isResending ? "Resending..." : "Resend code"}
        </Button>
        {timer > 0 && <span> in {formatCountdown(timer)} sec</span>}
      </p>

      <div className="mt-8">
        <CTAButtonV2
          text={isVerifying ? "Verifying..." : "Verify Code"}
          variant="orange"
          iconSrc="/icons/arrow_forward.svg"
          iconClassName="!size-4"
          className="w-full"
          disabled={!isOtpComplete || isVerifying}
          onClick={() => void handleVerify()}
        />
      </div>

      <div className="mx-auto mt-6 flex justify-center">
        <BackButton label="Back to recovery options" onClick={onBack} />
      </div>
    </div>
  );
}
