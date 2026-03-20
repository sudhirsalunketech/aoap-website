"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GuestRow } from "./SavedGuestsView";
import CTAButtonV2 from "../common/CTAButtonV2";
import { COUNTRIES } from "@/lib/constants/countryCode";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import { z } from "zod";
import Select from "../../../../aoap-admin-webportal/src/components/form/Select";

const NAME_ALLOWED_REGEX = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
const NAME_CLEAN_REGEX = /[^A-Za-z\s]/g;
const NAME_MAX_LENGTH = 50;

const PHONE_DIGITS_REGEX = /^\d+$/;
const PHONE_CLEAN_REGEX = /\D/g;
const PHONE_MIN_LENGTH = 10;
const PHONE_MAX_LENGTH = 10;

const EMAIL_ALLOWED_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_MAX_LENGTH = 254;

export type SavedGuestFormModalPayload = {
  id?: string;
  firstName: string;
  lastName: string;
  type: string;
  phoneCode: string;
  phoneNumber: string;
  email: string;
  dob: string;
};

export type SavedGuestFormModalProps = {
  mode: "create" | "edit";
  initialGuest?: GuestRow | null;
  onClose: () => void;
  onSubmit: (payload: SavedGuestFormModalPayload) => Promise<void>;
};

export default function SavedGuestFormModal({
  mode,
  initialGuest,
  onClose,
  onSubmit,
}: SavedGuestFormModalProps) {
  const guestFormSchema = z.object({
    firstName: z
      .string()
      .trim()
      .min(1, "First name is required.")
      .max(
        NAME_MAX_LENGTH,
        `First name cannot exceed ${NAME_MAX_LENGTH} characters.`
      )
      .regex(NAME_ALLOWED_REGEX, "Only letters and spaces are allowed."),
    lastName: z
      .string()
      .trim()
      .min(1, "Last name is required.")
      .max(
        NAME_MAX_LENGTH,
        `Last name cannot exceed ${NAME_MAX_LENGTH} characters.`
      )
      .regex(NAME_ALLOWED_REGEX, "Only letters and spaces are allowed."),
    phoneNumber: z
      .string()
      .trim()
      .min(1, "Phone number is required.")
      .regex(PHONE_DIGITS_REGEX, "Phone number must contain only digits.")
      .min(
        PHONE_MIN_LENGTH,
        `Phone number must be at least ${PHONE_MIN_LENGTH} digits.`
      )
      .max(
        PHONE_MAX_LENGTH,
        `Phone number cannot exceed ${PHONE_MAX_LENGTH} digits.`
      ),
    email: z
      .string()
      .trim()
      .min(1, "Email address is required.")
      .max(
        EMAIL_MAX_LENGTH,
        `Email address cannot exceed ${EMAIL_MAX_LENGTH} characters.`
      )
      .regex(EMAIL_ALLOWED_REGEX, "Please enter a valid email address."),
  });

  const firstNameFieldSchema = guestFormSchema.shape.firstName;
  const lastNameFieldSchema = guestFormSchema.shape.lastName;
  const phoneNumberFieldSchema = guestFormSchema.shape.phoneNumber;
  const emailFieldSchema = guestFormSchema.shape.email;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [type, setType] = useState<"Adult" | "Child">("Adult");
  const [phoneCode, setPhoneCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState("");
  const [emailError, setEmailError] = useState("");

  // UI no longer collects DOB, but backend payload still accepts it.
  // Keep it empty to avoid sending wrong data.
  const dob = "";

  useEffect(() => {
    if (!initialGuest) return;
    const nameParts = initialGuest.fullName.split(" ");
    setFirstName(nameParts[0] ?? "");
    setLastName(nameParts.slice(1).join(" ") ?? "");
    setType(initialGuest.type === "Child" ? "Child" : "Adult");

    if (initialGuest.phoneNumber && initialGuest.phoneNumber !== "NA") {
      const [code, ...rest] = initialGuest.phoneNumber.split(" ");
      setPhoneCode(code || "+1");
      const cleanedDigits = rest
        .join(" ")
        .replace(PHONE_CLEAN_REGEX, "")
        .slice(0, PHONE_MAX_LENGTH);
      setPhoneNumber(cleanedDigits);
    } else {
      setPhoneCode("+1");
      setPhoneNumber("");
    }

    setEmail(initialGuest.emailId !== "NA" ? initialGuest.emailId.trim() : "");
    // DOB is not stored in GuestRow; keep empty.

    setFirstNameError("");
    setLastNameError("");
    setPhoneNumberError("");
    setEmailError("");
  }, [initialGuest]);

  const validateAndSetErrors = () => {
    const result = guestFormSchema.safeParse({
      firstName,
      lastName,
      phoneNumber,
      email,
    });

    if (result.success) {
      setFirstNameError("");
      setLastNameError("");
      setPhoneNumberError("");
      setEmailError("");
      return true;
    }

    // Map Zod issues into our existing per-field error states.
    const issuesByField: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = String(issue.path[0] ?? "");
      if (!field) continue;
      if (!issuesByField[field]) issuesByField[field] = issue.message;
    }

    setFirstNameError(issuesByField.firstName ?? "");
    setLastNameError(issuesByField.lastName ?? "");
    setPhoneNumberError(issuesByField.phoneNumber ?? "");
    setEmailError(issuesByField.email ?? "");

    return false;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (isSubmitting) return;
    const isValid = validateAndSetErrors();
    if (!isValid) return;

    try {
      setIsSubmitting(true);
      await onSubmit({
        id: initialGuest?.id,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        type,
        phoneCode,
        phoneNumber: phoneNumber.trim(),
        email: email.trim(),
        dob,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-9999 flex items-end bg-black/55 md:block"
      onClick={onClose}
    >
      <div
        className="absolute bottom-0 left-0 right-0 z-10000 flex w-full max-w-full flex-col overflow-visible rounded-t-[22px] bg-white md:relative md:ml-auto md:h-full md:rounded-none md:rounded-tl-3xl md:max-w-[37%] md:min-w-[360px] lg:max-w-[35%]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d7d7d7] px-6 py-5">
          <h2 className="text-xl font-semibold text-gray-900">
            {mode === "edit" ? "Edit Guest's Details" : "Add Guest's Details"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form className="px-6 pb-8 pt-5" onSubmit={handleSubmit}>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                value={firstName}
                disabled={isSubmitting}
                onChange={(e) => {
                  const rawValue = e.target.value;
                  const cleaned = rawValue
                    .replace(NAME_CLEAN_REGEX, "")
                    .replace(/\s+/g, " ")
                    .trimStart()
                    .slice(0, NAME_MAX_LENGTH);

                  setFirstName(cleaned);

                  const parsed = firstNameFieldSchema.safeParse(cleaned);
                  setFirstNameError(
                    parsed.success
                      ? ""
                      : (parsed.error.issues[0]?.message ?? "")
                  );
                }}
                className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="Dylan Sr"
              />
              {firstNameError && (
                <span className="mt-px ml-[10px] block text-xs text-red-600">
                  {firstNameError}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                value={lastName}
                disabled={isSubmitting}
                onChange={(e) => {
                  const rawValue = e.target.value;
                  const cleaned = rawValue
                    .replace(NAME_CLEAN_REGEX, "")
                    .replace(/\s+/g, " ")
                    .trimStart()
                    .slice(0, NAME_MAX_LENGTH);

                  setLastName(cleaned);

                  const parsed = lastNameFieldSchema.safeParse(cleaned);
                  setLastNameError(
                    parsed.success
                      ? ""
                      : (parsed.error.issues[0]?.message ?? "")
                  );
                }}
                className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="Capling"
              />
              {lastNameError && (
                <span className="mt-px ml-[10px] block text-xs text-red-600">
                  {lastNameError}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <PhoneInput
                label="Phone No."
                required
                countryCode={phoneCode}
                onCountryCodeChange={(value) => setPhoneCode(value)}
                value={phoneNumber}
                disabled={isSubmitting}
                onChange={(e) => {
                  const rawValue = e.target.value;
                  const rawDigits = rawValue.replace(PHONE_CLEAN_REGEX, "");
                  const cleaned = rawDigits.slice(0, PHONE_MAX_LENGTH);

                  setPhoneNumber(cleaned);

                  const parsed = phoneNumberFieldSchema.safeParse(cleaned);
                  setPhoneNumberError(
                    parsed.success
                      ? ""
                      : (parsed.error.issues[0]?.message ?? "")
                  );
                }}
                placeholder="512-670-3352"
                error={phoneNumberError || undefined}
                errorClassName="mt-[1px] ml-[10px] text-xs text-red-600 block"
                labelClassName="text-sm font-medium text-gray-800"
                formGroupClassName="flex flex-col gap-2"
                inputWrapperClassName="flex items-center !h-11 rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200"
                inputClassName="h-full w-full border-none bg-transparent px-3 text-sm text-gray-900 outline-none"
                showCountryShortInSelector={false}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                value={email}
                disabled={isSubmitting}
                onChange={(e) => {
                  const rawValue = e.target.value;
                  const nextValue = rawValue.slice(0, EMAIL_MAX_LENGTH);
                  setEmail(nextValue);

                  const parsed = emailFieldSchema.safeParse(nextValue);
                  setEmailError(
                    parsed.success
                      ? ""
                      : (parsed.error.issues[0]?.message ?? "")
                  );
                }}
                className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="dcap@gmail.com"
              />
              {emailError && (
                <span className="mt-px ml-[10px] block text-xs text-red-600">
                  {emailError}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2 md:col-span-1 md:max-w-xs">
              <label className="text-sm font-medium text-gray-800">
                Type <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Select
                  key={type}
                  options={[
                    { value: "Adult", label: "Adult" },
                    { value: "Child", label: "Child" },
                  ]}
                  defaultValue={type}
                  onChange={(value) =>
                    setType(value === "Child" ? "Child" : "Adult")
                  }
                  className="w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <CTAButtonV2
              type="submit"
              text={isSubmitting ? "Saving..." : "Save Guest Details"}
              variant="orange"
              iconSrc="/images/svg/arrow-forward.svg"
              className="h-[44px] pl-6 pr-1 text-sm font-semibold"
              textClassName="text-sm font-semibold"
              iconWrapperClassName="h-8 w-8"
              disabled={isSubmitting}
            />
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
