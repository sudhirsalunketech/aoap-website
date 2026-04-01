import { normalizeEmail } from "@/data/signUpPopupSchemas";
import { COUNTRIES } from "@/lib/constants/countryCode";

/** E.164: max 15 digits (country code + national number), excluding the leading "+". */
export const EDIT_MOBILE_MAX_DIGITS = 11;

export const validateEmailIndustry = (
  raw: string
): { value: string | null; error: string } => {
  const normalized = normalizeEmail(raw);
  if (!normalized) return { value: null, error: "Email Address is required" };
  if (normalized.length > 254)
    return {
      value: null,
      error: "Email Address must be at most 254 characters",
    };
  if (/\s/.test(normalized))
    return { value: null, error: "Email Address cannot contain spaces" };

  const atIndex = normalized.indexOf("@");
  if (atIndex <= 0 || atIndex !== normalized.lastIndexOf("@"))
    return { value: null, error: "Please enter a valid Email Address" };

  const local = normalized.slice(0, atIndex);
  const domain = normalized.slice(atIndex + 1);

  if (local.length > 64)
    return { value: null, error: "Email Address is too long" };
  if (!domain || domain.length > 253)
    return { value: null, error: "Please enter a valid Email Address" };
  if (local.startsWith(".") || local.endsWith(".") || local.includes(".."))
    return { value: null, error: "Please enter a valid Email Address" };
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes(".."))
    return { value: null, error: "Please enter a valid Email Address" };

  // Strict, user-friendly local-part rules: allow alphanumeric with . _ - + as separators.
  if (!/^[a-z0-9]+([._+-][a-z0-9]+)*$/.test(local)) {
    return { value: null, error: "Please enter a valid Email Address" };
  }

  const labels = domain.split(".");
  if (labels.length < 2)
    return { value: null, error: "Please enter a valid Email Address" };
  for (const label of labels) {
    if (!label)
      return { value: null, error: "Please enter a valid Email Address" };
    if (label.length > 63)
      return { value: null, error: "Please enter a valid Email Address" };
    if (!/^[a-z0-9-]+$/.test(label))
      return { value: null, error: "Please enter a valid Email Address" };
    if (label.startsWith("-") || label.endsWith("-"))
      return { value: null, error: "Please enter a valid Email Address" };
  }

  const tld = labels[labels.length - 1] ?? "";
  if (!/^[a-z]{2,24}$/.test(tld))
    return { value: null, error: "Please enter a valid Email Address" };

  return { value: normalized, error: "" };
};

/** US/NANP 10-digit validation (used for login phone input). */
export const validateUsPhone10 = (
  rawDigits: string
): { value: string | null; error: string } => {
  const digits = rawDigits.replace(/\D/g, "");
  if (!digits) return { value: null, error: "Phone Number is required" };
  if (digits.length !== 10)
    return { value: null, error: "Invalid Phone Number" };
  if (digits.length > EDIT_MOBILE_MAX_DIGITS)
    return { value: null, error: "Invalid Phone Number" };
  // NANP rule of thumb: area code and exchange cannot start with 0 or 1
  if (/^[01]/.test(digits))
    return { value: null, error: "Invalid Phone Number" };
  if (/^\d{3}[01]/.test(digits))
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
