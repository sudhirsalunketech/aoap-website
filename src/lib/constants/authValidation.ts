import {
  normalizeEmail,
  validateSignUpPopupEmail,
} from "@/data/signUpPopupSchemas";
import { COUNTRIES } from "@/lib/constants/countryCode";

/** E.164: max 15 digits (country code + national number), excluding the leading "+". */
export const EDIT_MOBILE_MAX_DIGITS = 11;

/** Shared mobile auth-sheet gesture thresholds (login/signup/forgot-password). */
export const MOBILE_AUTH_SHEET_EXPAND_PX = 36;
export const MOBILE_AUTH_SHEET_COLLAPSE_PX = 110;
export const MOBILE_AUTH_SHEET_DISMISS_PX = 200;
export const MOBILE_AUTH_SHEET_WHEEL_MIN_ABS = 20;

/** Aligns with SignUpPopup email rules (`validateSignUpPopupEmail`). */
export const validateEmailIndustry = (
  raw: string
): { value: string | null; error: string } => {
  const trimmed = raw.trim();
  const r = validateSignUpPopupEmail(trimmed === "" ? "" : trimmed);
  if (r !== true) return { value: null, error: r };
  return { value: normalizeEmail(trimmed), error: "" };
};

/**
 * US 10-digit national number (login phone input).
 * Matches signup (`signUpPopupSchemas` phone field): length + digits only, plus a
 * light NANP area-code check. We intentionally do **not** validate the exchange
 * (central office) digit — strict NANP would reject many backend-stored / test
 * numbers (e.g. …-002-… is invalid on paper but may exist in your DB).
 */
export const validateUsPhone10 = (
  rawDigits: string
): { value: string | null; error: string } => {
  const digits = rawDigits.replace(/\D/g, "");
  if (!digits) return { value: null, error: "Phone Number is required" };
  if (digits.length !== 10)
    return { value: null, error: "Invalid Phone Number" };
  // NANP: national significant number cannot start with 0 or 1 (no 0/1 as N in NXX)
  if (/^[01]/.test(digits))
    return { value: null, error: "Invalid Phone Number" };

  if (/^(\d)\1{9}$/.test(digits))
    return { value: null, error: "Invalid Phone Number" };

  return { value: digits, error: "" };
};

export const resolveCountryCodeFromFullNumber = (
  full: string
): { code: string; digits: string } => {
  const trimmed = (full ?? "").trim();
  const digitsOnly = trimmed.replace(/\D/g, "");
  if (!digitsOnly) return { code: "+1", digits: "" };

  const codes = COUNTRIES.map((c) => c.code).sort(
    (a, b) => b.length - a.length
  );
  const match =
    codes.find((code) => trimmed.startsWith(code)) ??
    codes.find((code) => digitsOnly.startsWith(code.replace("+", "")));

  if (match) {
    const remainder = trimmed.startsWith(match)
      ? trimmed.slice(match.length)
      : digitsOnly.slice(match.replace("+", "").length);

    const ccDigits = match.replace(/\D/g, "").length;
    const maxNational = Math.max(0, EDIT_MOBILE_MAX_DIGITS - ccDigits);
    return {
      code: match,
      digits: remainder.replace(/\D/g, "").slice(0, maxNational),
    };
  }

  return { code: "+1", digits: digitsOnly.slice(-10) };
};

export const getFriendlyBackendMessage = (
  kind: "signup" | "sendOtp" | "updateEmail" | "updateMobile" | "generic",
  raw?: string
): string => {
  const msg = (raw ?? "").toString();
  const lower = msg.toLowerCase();

  const looksInternal =
    lower.includes("violates") ||
    lower.includes("constraint") ||
    lower.includes("check constraint") ||
    lower.includes("guest_verifications") ||
    lower.includes("verification_type") ||
    lower.includes("duplicate key") ||
    lower.includes("postgres") ||
    lower.includes("sql") ||
    lower.includes("trace") ||
    lower.includes("stack");

  if (kind === "updateMobile") {
    if (looksInternal) return "Invalid Phone Number.";
    if (lower.includes("already") && lower.includes("use"))
      return "This Phone Number is already in use. Please try a different one.";
    if (lower.includes("invalid") || lower.includes("phone"))
      return "Invalid Phone Number.";
    return "Unable to update Phone Number. Please try again.";
  }

  if (kind === "updateEmail") {
    if (looksInternal) return "Invalid Email Address.";
    if (lower.includes("already") && lower.includes("use"))
      return "This Email Address is already in use. Please try a different one.";
    if (lower.includes("invalid") || lower.includes("email"))
      return "Invalid Email Address.";
    return "Unable to update Email Address. Please try again.";
  }

  if (kind === "sendOtp") {
    if (looksInternal) return "Unable to send OTP. Please try again.";
    if (
      lower.includes("invalid") &&
      (lower.includes("phone") || lower.includes("mobile"))
    )
      return "Invalid Phone Number.";
    return "Unable to send OTP. Please try again.";
  }

  if (kind === "signup") {
    return "Something went wrong. Please try again.";
  }

  return "Something went wrong. Please try again.";
};
