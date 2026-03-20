"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GuestRow } from "./SavedGuestsView";
import CTAButtonV2 from "../common/CTAButtonV2";
import { COUNTRIES } from "@/lib/constants/countryCode";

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
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [type, setType] = useState<"Adult" | "Child">("Adult");
  const [phoneCode, setPhoneCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      setPhoneNumber(rest.join(" ") || "");
    } else {
      setPhoneCode("+1");
      setPhoneNumber("");
    }

    setEmail(initialGuest.emailId !== "NA" ? initialGuest.emailId : "");
    // DOB is not stored in GuestRow; keep empty.
  }, [initialGuest]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!firstName || !lastName) return;

    try {
      setIsSubmitting(true);
      await onSubmit({
        id: initialGuest?.id,
        firstName,
        lastName,
        type,
        phoneCode,
        phoneNumber,
        email,
        dob,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-end bg-black/55 md:block"
      onClick={onClose}
    >
      <div
        className="absolute bottom-0 left-0 right-0 z-[10000] flex w-full max-w-full flex-col overflow-visible rounded-t-[22px] bg-white md:relative md:ml-auto md:h-full md:rounded-none md:rounded-tl-3xl md:max-w-[35%] md:min-w-[360px] lg:max-w-[35%]"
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
                onChange={(e) => setFirstName(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="Dylan Sr"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="Capling"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                Phone No. <span className="text-red-500">*</span>
              </label>
              <div className="flex h-11 items-center gap-2 rounded-xl border border-gray-300 px-3 text-sm focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200">
                <select
                  value={phoneCode}
                  onChange={(e) => setPhoneCode(e.target.value)}
                  className="h-8 rounded-lg border border-gray-300 bg-gray-50 px-2 text-xs font-medium text-gray-800 outline-none"
                >
                  {COUNTRIES.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.short} {country.code}
                    </option>
                  ))}
                </select>
                <input
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 border-none text-sm text-gray-900 outline-none"
                  placeholder="512-670-3352"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="dcap@gmail.com"
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-1 md:max-w-xs">
              <label className="text-sm font-medium text-gray-800">
                Type <span className="text-red-500">*</span>
              </label>
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value === "Child" ? "Child" : "Adult")
                }
                className="h-11 w-full rounded-xl border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              >
                <option value="Adult">Adult</option>
                <option value="Child">Child</option>
              </select>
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
