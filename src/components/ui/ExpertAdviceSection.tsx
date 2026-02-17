"use client";

import { COLORS } from "@/constants/colors";
import { createExpertAdviceRequest } from "@/lib/api/expertAdvice";
import { WAIVER_URL } from "@/lib/constants/common";
import {
  EXPERIENCE_LEVEL_OPTIONS,
  GROUP_SIZE_OPTIONS,
  PRIORITY_OPTIONS,
  TRIP_TYPE_OPTIONS,
} from "@/lib/constants/expertAdviceOptions";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";
import CTAButton from "../common/CTAButton";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";
import MobileWave from "../common/mobileWave";
import styles from "./styles/ExpertAdviceSection.module.scss";
import { COUNTRIES } from "@/lib/constants/countryCode";

// import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
// import { z } from "zod";

/* ====================== STATIC DATA ====================== */

const HELP_CARDS = [
  {
    title: "What’s included in my All-Inclusive Experience?",
    linkText: "Get Details",
    icon: "/icons/checklist.png",
    href: "/all-inclusive-experience",
  },
  // {
  //   title: "Download and fill the online Waiver form",
  //   linkText: "Sign Now",
  //   icon: "/icons/sign-now.svg",
  //   href: WAIVER_URL,
  // },
  {
    title: "Looking for partnerships with AOAP?",
    linkText: "Connect with us",
    icon: "/icons/get-in-touch.svg",
    href: "/contact-us",
  },
  {
    title: "Work with us - Careers at AOAP",
    linkText: "Join us",
    icon: "/icons/join-us.svg",
    href: "/career-page",
  },
];

/* ====================== TYPES ====================== */

type ExpertAdviceFormValues = {
  groupSize: string;
  tripType: string;
  experienceLevel: string;
  priority: string;
  name: string;
  email: string;
  phone: string;
  smsConsent: boolean;
  privacyConsent: boolean;
};

/* ====================== MAIN COMPONENT ====================== */

export default function ExpertAdviceSection() {
  const params = useParams();
  const locale =
    (typeof params?.locale === "string"
      ? params.locale
      : Array.isArray(params?.locale)
        ? params.locale[0]
        : params?.locale) || "en";

  const formRef = useRef<HTMLFormElement>(null);
  const [success, setSuccess] = useState(false);
  // const [submitError, setSubmitError] = useState(false);
  const [contactError, setContactError] = useState(false);
  const [apiError, setApiError] = useState(false);

  // Auto capitalize First Letter
  const capitalizeFirstLetter = (value: string) => {
    if (!value) return value;
    return value.charAt(0).toUpperCase() + value.slice(1);
  };
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [charWarning, setCharWarning] = useState<string | null>(null);
  const charWarningTimer = useRef<NodeJS.Timeout | null>(null);
  const flashWarning = (field: string) => {
    if (charWarningTimer.current) clearTimeout(charWarningTimer.current);
    setCharWarning(field);
    charWarningTimer.current = setTimeout(() => setCharWarning(null), 2000);
  };

  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const desktopCodeRef = useRef<HTMLDivElement>(null);
  const mobileCodeRef = useRef<HTMLDivElement>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExpertAdviceFormValues>({
    defaultValues: {
      groupSize: "",
      tripType: "",
      experienceLevel: "",
      priority: "",
      name: "",
      email: "",
      phone: "",
      smsConsent: false,
      privacyConsent: false,
    },
  });
  const onSubmit = (
    data: ExpertAdviceFormValues,
    event?: React.BaseSyntheticEvent
  ) => {
    const form = (event?.target as HTMLFormElement) || formRef.current;

    const emailInput = form?.querySelector<HTMLInputElement>(
      'input[type="email"]'
    );

    // ❗ Email & Phone dono empty
    if (!data.email && !data.phone) {
      setContactError(true);
      setApiError(false);
      setSuccess(false);

      emailInput?.setAttribute("required", "true");
      emailInput?.reportValidity();
      return;
    }

    // reset states
    setContactError(false);
    setApiError(false);
    setSuccess(false);

    // ✅ CLEAN PAYLOAD (no empty strings)
    const payload = {
      groupSize: data.groupSize,
      tripType: data.tripType,
      sxsExperience: data.experienceLevel,
      priority: data.priority,
      name: data.name,
      smsConsent: data.smsConsent,
      privacyConsent: data.privacyConsent,
      ...(data.email ? { email: data.email } : {}),
      ...(data.phone ? { phone: `${selectedCountry.code}${data.phone}` } : {}),
    };

    return createExpertAdviceRequest(payload)
      .then(() => {
        setSuccess(true);
        setShowSuccessModal(true);
        reset();
      })

      .catch(() => {
        setApiError(true);
      });
  };
  useEffect(() => {
    if (success || apiError || contactError) {
      const timer = setTimeout(() => {
        setSuccess(false);
        setApiError(false);
        setContactError(false);
      }, 4000); // 4 seconds

      return () => clearTimeout(timer);
    }
  }, [success, apiError, contactError]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !desktopCodeRef.current?.contains(target) &&
        !mobileCodeRef.current?.contains(target)
      ) {
        setIsCodeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section>
      {/* ====================== TOP SECTION ====================== */}
      <div className="hidden md:block">
        <div
          className={`${styles.desktopBg} pl-90 relative py-10 lg:py-30 mx-auto my-auto`}
        >
          <div
            className={`${styles.desktopCard} relative w-[90%] mx-auto max-h-[420.5px] max-w-[1100px] max-[2400px]:mr-24`}
          >
            <div className={styles.polkaDotPattern} />

            <div className="relative px-4 md:px-10 lg:px-10 flex flex-col lg:flex-row gap-6 lg:gap-[5rem] items-center justify-center">
              <div className="text-white w-full lg:flex-1 lg:min-w-0 lg:max-w-[537px] flex flex-col">
                <h2 className="text-3xl font-semibold flex items-center gap-3">
                  <Image
                    src="/images/customer-support.gif"
                    alt=""
                    width={40}
                    height={40}
                    unoptimized
                  />
                  Not sure where to start?
                </h2>

                <p className="text-base mb-4 opacity-90">
                  We have Expert Advice to get you started
                </p>

                {/* ====================== FORM ====================== */}
                <form
                  ref={formRef}
                  onSubmit={handleSubmit(onSubmit)}
                  id="expert-advice-form"
                  className="space-y-4 w-[536px] h-[265px] bg-[#82614D] p-5 rounded-md font-normal text-[9.8px]"
                >
                  {/* Line 1 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>We are a group of</span>

                    <Controller
                      name="groupSize"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <SelectBox
                          options={GROUP_SIZE_OPTIONS}
                          required
                          minWidth="43px"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />

                    <span>people. This trip is more of a</span>

                    <Controller
                      name="tripType"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <SelectBox
                          options={TRIP_TYPE_OPTIONS}
                          required
                          minWidth="140px"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>

                  {/* Line 2 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>
                      When it comes to Side-by-Sides (SxS), we&apos;re
                    </span>

                    <Controller
                      name="experienceLevel"
                      control={control}
                      render={({ field }) => (
                        <SelectBox
                          options={EXPERIENCE_LEVEL_OPTIONS}
                          required
                          minWidth="130px"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>

                  {/* Line 3 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>What matters most to us is</span>

                    <Controller
                      name="priority"
                      control={control}
                      render={({ field }) => (
                        <SelectBox
                          options={PRIORITY_OPTIONS}
                          required
                          minWidth="123px"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>

                  {/* Line 4 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>My name is</span>

                    <Controller
                      name="name"
                      control={control}
                      rules={{ required: "Name is required" }}
                      render={({ field }) => (
                        <div className="relative">
                          <input
                            {...field}
                            required
                            pattern="[A-Za-z\s]+"
                            title="Only letters and spaces allowed"
                            className="bg-transparent border-b border-white/50 outline-none w-[416px]"
                            maxLength={50}
                            onInvalid={(e) =>
                              e.currentTarget.setCustomValidity(
                                "Name must contain letters only (max 50 characters)"
                              )
                            }
                            onChange={(e) => {
                              e.currentTarget.setCustomValidity("");
                              const raw = e.target.value;
                              const value = raw.replace(/[^A-Za-z\s]/g, "");
                              if (raw !== value) flashWarning("name");
                              const formatted =
                                value.charAt(0).toUpperCase() + value.slice(1);
                              field.onChange(formatted);
                            }}
                          />
                          {charWarning === "name" && (
                            <span className="absolute -bottom-[14px] left-0 text-[8px] text-[#FFD6A5] animate-pulse">
                              Only letters allowed
                            </span>
                          )}
                        </div>
                      )}
                    />
                  </div>

                  {/* Line 5 */}
                  <div className="flex flex-wrap gap-4 items-center">
                    <span>You can reach me at</span>

                    <Controller
                      name="email"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="email"
                          placeholder="E-mail address"
                          pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                          title="Please enter a valid email address (e.g., name@example.com)"
                          className="bg-transparent border-b border-white/50 outline-none w-[165px] placeholder-white/50"
                        />
                      )}
                    />

                    <span>or</span>

                    <Controller
                      name="phone"
                      control={control}
                      render={({ field }) => (
                        <div
                          className="relative flex items-center border-b border-white/50 w-[163px]"
                          ref={desktopCodeRef}
                        >
                          <div className="relative flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => setIsCodeOpen(!isCodeOpen)}
                              className="bg-transparent text-white text-[9.8px] flex items-center pr-1 cursor-pointer outline-none whitespace-nowrap"
                            >
                              {selectedCountry.code} ({selectedCountry.short})
                              <svg
                                className={`w-2 h-2 ml-[2px] transition-transform ${isCodeOpen ? "rotate-180" : ""}`}
                                fill="none"
                                stroke="white"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                              >
                                <path d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                            {isCodeOpen && (
                              <div className="absolute z-[99999] top-full mt-1 bg-white rounded-2xl shadow-xl py-2 min-w-[170px] max-h-[130px] overflow-y-auto">
                                {COUNTRIES.map((c, idx) => {
                                  const isSelected =
                                    selectedCountry.code === c.code &&
                                    selectedCountry.short === c.short;
                                  return (
                                    <div
                                      key={`${c.name}-${c.code}`}
                                      onClick={() => {
                                        setSelectedCountry(c);
                                        setIsCodeOpen(false);
                                      }}
                                      className={`
                        px-3 py-[6px] text-[11px] cursor-pointer flex items-center justify-between gap-3
                        ${isSelected ? "bg-[#FFEBD2] text-black font-medium" : "text-[#333] hover:bg-[#FFEBD2]"}
                        ${idx === 0 ? "rounded-t-2xl" : ""}
                        ${idx === COUNTRIES.length - 1 ? "rounded-b-2xl" : ""}
                      `}
                                    >
                                      <span className="whitespace-nowrap">
                                        {c.code} ({c.short})
                                      </span>
                                      <span className="text-[9px] text-gray-400 truncate">
                                        {c.name}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                          <input
                            {...field}
                            type="tel"
                            placeholder="Phone number"
                            pattern="^\d{7,12}$"
                            maxLength={12}
                            inputMode="numeric"
                            title="Enter a valid phone number"
                            className="bg-transparent outline-none flex-1 min-w-0 placeholder-white/50"
                            onInvalid={(e) =>
                              e.currentTarget.setCustomValidity(
                                "Enter valid phone number (e.g. 1234567890)"
                              )
                            }
                            onChange={(e) => {
                              e.currentTarget.setCustomValidity("");
                              const raw = e.target.value;
                              const value = raw.replace(/\D/g, "");
                              if (raw !== value) flashWarning("phone");
                              field.onChange(value);
                            }}
                          />
                          {charWarning === "phone" && (
                            <span className="absolute -bottom-[14px] left-0 text-[8px] text-[#FFD6A5] animate-pulse">
                              Only numbers allowed
                            </span>
                          )}
                        </div>
                      )}
                    />
                  </div>

                  <div className="flex flex-col space-y-[10px] text-[10px] lg:text-[8px] font-light text-white leading-snug">
                    {/* Checkbox 1 */}
                    <Controller
                      name="smsConsent"
                      control={control}
                      rules={{ required: "You must accept Terms & Conditions" }}
                      render={({ field }) => (
                        <label className="flex gap-2 items-start">
                          <input
                            type="checkbox"
                            required
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            className="mt-[2px] accent-white w-3 h-3"
                          />
                          <span>
                            I Consent to Receive SMS Notifications, Alerts &
                            Occasional Marketing Communication from company.
                            Message frequency varies. Message & data rates may
                            apply. Text HELP to (888) 660-4620 for assistance.
                            You can reply STOP to unsubscribe at any time.
                          </span>
                        </label>
                      )}
                    />

                    {/* Checkbox 2 */}
                    {/* Checkbox 2 */}
                    <Controller
                      name="privacyConsent"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <label className="flex gap-2 items-start text-white leading-[1.3]">
                          <input
                            type="checkbox"
                            required
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            className="mt-[2px] accent-white w-3 h-3"
                          />

                          <span className="block">
                            I have understood and agree to the{" "}
                            <a
                              href="/en/privacy-policy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-[#F7931E] transition-colors cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Privacy Policy
                              <span aria-hidden className="text-[10px]">
                                ↗
                              </span>
                            </a>{" "}
                            |{" "}
                            <a
                              href="/en/terms-and-conditions"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-[#F7931E] transition-colors cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Terms & Conditions
                              <span aria-hidden className="text-[10px]">
                                ↗
                              </span>
                            </a>
                          </span>
                        </label>
                      )}
                    />
                  </div>
                </form>

                {/* CTA */}
                <div className="flex items-center gap-3 mt-4">
                  <CTAButton
                    type="submit"
                    form="expert-advice-form"
                    disabled={isSubmitting}
                    text={isSubmitting ? "Submitting..." : "Get in Touch"}
                    isMobile={false}
                    bgColor="#FFFFFF"
                    textColor="#494745"
                    hoverAnimation={smokeAnimation}
                    showAnimation
                  />

                  <p
                    className={`text-sm font-normal italic transition-all duration-500 ${
                      contactError || apiError
                        ? "rounded-lg px-4 py-1.5 text-sm font-medium not-italic bg-[var(--very-light-peach)] text-[var(--brand-black)] border border-[var(--surface-border-1)]"
                        : "text-[#FFFFFF]"
                    }`}
                  >
                    {contactError
                      ? "⚠ Please enter either an Email address or a Phone number."
                      : apiError
                        ? "❌ Something went wrong. Please try again."
                        : "We will call you!"}
                  </p>
                </div>
              </div>
              <div className="hidden lg:block relative h-[280px] md:h-[410px] w-[260px] md:w-[377px]">
                <Image
                  src="/images/call-to-action.png"
                  alt="call-to-action"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="block md:hidden relative py-10">
        {/* BACKGROUND LAYER */}
        <div
          className="absolute inset-x-0 -top-50 h-[1530px]"
          style={{
            backgroundImage: "url('/images/call-to-action-bg2.png')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
            zIndex: 0,
          }}
        />

        {/* CONTENT */}
        <div className="relative z-10">
          <div className="relative overflow-hidden">
            {/* WAVE MASK */}
            <MobileWave />
          </div>

          {/* ACTUAL CARD */}
          <div className="relative">
            <div className={`${styles.mobileCard} relative z-10 pt-8`}>
              <div className={styles.polkaDotPattern} />
              <div className="relative p-1 pb-20 text-white">
                {/* Header only */}
                <div className="text-center">
                  <div className="flex justify-center pt-4 mb-2">
                    <Image
                      src="/images/customer-support.gif"
                      alt=""
                      width={60}
                      height={60}
                      unoptimized
                    />
                  </div>

                  <h2 className="text-3xl font-semibold">
                    Not sure where to start?
                  </h2>

                  <p className="text-base mt-2 mb-4">
                    We have Expert Advice to get you <br />
                    started
                  </p>
                </div>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit(onSubmit)}
                  id="expert-advice-form-mobile"
                  className="space-y-4 w-full px-8 py-8 font-normal text-lg"
                  style={{
                    color: "var(--very-light-gray-1)",
                    backgroundColor: "var(--accent-warm-brown)",
                  }}
                >
                  {/* Line 1 */}
                  <div className="flex flex-wrap items-center gap-2 leading-tight">
                    <span>We are a group of</span>

                    <Controller
                      name="groupSize"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <SelectBox
                          options={GROUP_SIZE_OPTIONS}
                          required
                          minWidth="60px"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />

                    <span>people.</span>
                  </div>

                  {/* Trip type */}
                  <div className="flex flex-wrap items-center gap-2 leading-tight mt-4">
                    <span>This trip is more of a</span>

                    <Controller
                      name="tripType"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <SelectBox
                          options={TRIP_TYPE_OPTIONS}
                          required
                          minWidth="150px"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>

                  {/* Line 2 */}
                  <div className="flex flex-col gap-1 leading-tight">
                    <span>When it comes to Side-by-Sides (SxS),</span>

                    <div className="flex items-center gap-2">
                      <span className="whitespace-nowrap">we&apos;re</span>

                      <Controller
                        name="experienceLevel"
                        control={control}
                        render={({ field }) => (
                          <SelectBox
                            options={EXPERIENCE_LEVEL_OPTIONS}
                            required
                            minWidth="140px"
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                    </div>
                  </div>

                  {/* Line 3 */}
                  <div className="flex flex-wrap items-center gap-2 leading-tight">
                    <span>What matters most to us is</span>

                    <Controller
                      name="priority"
                      control={control}
                      render={({ field }) => (
                        <SelectBox
                          options={PRIORITY_OPTIONS}
                          required
                          minWidth="100px"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>
                  {/* Line 4 */}
                  <div className="flex items-center gap-2 leading-tight">
                    <span className="whitespace-nowrap">My name is</span>

                    <Controller
                      name="name"
                      control={control}
                      rules={{ required: "Name is required" }}
                      render={({ field }) => (
                        <div className="relative flex-1 min-w-[140px]">
                          <input
                            {...field}
                            required
                            pattern="[A-Za-z\s]+"
                            title="Only letters and spaces allowed"
                            maxLength={50}
                            onInvalid={(e) =>
                              e.currentTarget.setCustomValidity(
                                "Name must contain letters only (max 50 characters)"
                              )
                            }
                            onChange={(e) => {
                              e.currentTarget.setCustomValidity("");
                              const raw = e.target.value;
                              const value = raw.replace(/[^A-Za-z\s]/g, "");
                              if (raw !== value) flashWarning("name");
                              const formatted =
                                value.charAt(0).toUpperCase() + value.slice(1);
                              field.onChange(formatted);
                            }}
                            className="bg-transparent border-b border-white outline-none w-full py-[2px]"
                          />
                          {charWarning === "name" && (
                            <span className="absolute -bottom-[16px] left-0 text-[10px] text-[#FFD6A5] animate-pulse">
                              Only letters allowed
                            </span>
                          )}
                        </div>
                      )}
                    />
                  </div>

                  {/* Line 5 */}
                  <div className="flex flex-wrap items-center gap-2 leading-tight">
                    <span>You can reach me at</span>

                    <Controller
                      name="email"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="email"
                          placeholder="E-mail address"
                          pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                          title="Please enter a valid email address (e.g., name@example.com)"
                          className="bg-transparent border-b border-white outline-none w-full placeholder-white/50"
                        />
                      )}
                    />

                    <span>or</span>

                    <Controller
                      name="phone"
                      control={control}
                      render={({ field }) => (
                        <div
                          className="relative flex items-center border-b border-white w-full"
                          ref={mobileCodeRef}
                        >
                          <div className="relative flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => setIsCodeOpen(!isCodeOpen)}
                              className="bg-transparent text-white text-lg flex items-center gap-1 pr-2 cursor-pointer outline-none whitespace-nowrap"
                            >
                              {selectedCountry.code} ({selectedCountry.short})
                              <svg
                                className={`w-3 h-3 ml-[2px] transition-transform ${isCodeOpen ? "rotate-180" : ""}`}
                                fill="none"
                                stroke="white"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                              >
                                <path d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                            {isCodeOpen && (
                              <div className="absolute z-[99999] top-full mt-1 bg-white rounded-2xl shadow-xl py-2 min-w-[190px] max-h-[150px] overflow-y-auto">
                                {COUNTRIES.map((c, idx) => {
                                  const isSelected =
                                    selectedCountry.code === c.code &&
                                    selectedCountry.short === c.short;
                                  return (
                                    <div
                                      key={`${c.name}-${c.code}`}
                                      onClick={() => {
                                        setSelectedCountry(c);
                                        setIsCodeOpen(false);
                                      }}
                                      className={`
                        px-3 py-2 text-sm cursor-pointer flex items-center justify-between gap-3
                        ${isSelected ? "bg-[#FFEBD2] text-black font-medium" : "text-[#333] hover:bg-[#FFEBD2]"}
                        ${idx === 0 ? "rounded-t-2xl" : ""}
                        ${idx === COUNTRIES.length - 1 ? "rounded-b-2xl" : ""}
                      `}
                                    >
                                      <span className="whitespace-nowrap">
                                        {c.code} ({c.short})
                                      </span>
                                      <span className="text-[10px] text-gray-400 truncate">
                                        {c.name}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                          <input
                            {...field}
                            type="tel"
                            placeholder="Phone number"
                            pattern="^\d{7,15}$"
                            maxLength={12}
                            inputMode="numeric"
                            title="Enter a valid phone number"
                            className="bg-transparent outline-none flex-1 min-w-0 placeholder-white/50"
                            onInvalid={(e) =>
                              e.currentTarget.setCustomValidity(
                                "Enter valid phone number (e.g. 1234567890)"
                              )
                            }
                            onChange={(e) => {
                              e.currentTarget.setCustomValidity("");
                              const raw = e.target.value;
                              const value = raw.replace(/\D/g, "");
                              if (raw !== value) flashWarning("phone");
                              field.onChange(value);
                            }}
                          />
                          {charWarning === "phone" && (
                            <span className="absolute -bottom-[16px] left-0 text-[10px] text-[#FFD6A5] animate-pulse">
                              Only numbers allowed
                            </span>
                          )}
                        </div>
                      )}
                    />
                  </div>

                  <div className="flex flex-col space-y-4 text-xs font-light text-white leading-snug accent-[#ac8d56]">
                    {/* SMS Consent */}
                    <Controller
                      name="smsConsent"
                      control={control}
                      rules={{ required: "You must accept Terms & Conditions" }}
                      render={({ field }) => (
                        <label className="flex gap-2 items-start">
                          <input
                            type="checkbox"
                            required
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            className="mt-1 w-3 h-3"
                          />
                          <span>
                            I Consent to Receive SMS Notifications, Alerts &
                            Occasional Marketing Communication from company.
                            Message frequency varies. Message & data rates may
                            apply. Text HELP to (888) 660-4620 for assistance.
                            You can reply STOP to unsubscribe at any time.
                          </span>
                        </label>
                      )}
                    />

                    {/* Privacy */}
                    <Controller
                      name="privacyConsent"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <label className="flex gap-2 items-start leading-[1.3]">
                          <input
                            type="checkbox"
                            required
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            className="mt-1 w-3 h-3"
                          />
                          <span className="block">
                            I have understood and agree to the{" "}
                            <Link
                              href="/en/privacy-policy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-[#F7931E] transition-colors cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Privacy Policy
                              <span aria-hidden className="text-[10px]">
                                ↗
                              </span>
                            </Link>{" "}
                            |{" "}
                            <Link
                              href="en/terms-and-conditions"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-[#F7931E] transition-colors cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Terms & Conditions
                              <span aria-hidden className="text-[10px]">
                                ↗
                              </span>
                            </Link>
                          </span>
                        </label>
                      )}
                    />
                  </div>
                </form>
                <div className="mt-4 flex flex-col items-center gap-2">
                  <CTAButton
                    type="submit"
                    form="expert-advice-form-mobile"
                    disabled={isSubmitting}
                    text={isSubmitting ? "Submitting..." : "Book Your Call"}
                    isMobile
                    bgColor="#FFFFFF"
                    textColor="#494745"
                    hoverAnimation={smokeAnimation}
                    showAnimation
                    className="text-base"
                  />
                  <p
                    className={`text-sm font-normal italic transition-all duration-500 ${
                      contactError || apiError
                        ? "rounded-lg px-4 py-1.5 text-[11px] font-medium not-italic bg-[var(--very-light-peach)] text-[var(--brand-black)] border border-[var(--surface-border-1)]"
                        : "text-[#FFFFFF]"
                    }`}
                  >
                    {contactError
                      ? "⚠ Please enter either an Email address or a Phone number."
                      : apiError
                        ? "❌ Something went wrong. Please try again."
                        : "We will call you!"}
                  </p>
                </div>

                <div className="relative w-full mt-6 rounded-lg overflow-hidden aspect-[343/223]">
                  <Image
                    src="/images/call-to-action-2.png"
                    alt=""
                    fill
                    className="object-cover scale-[0.94]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ====================== HELP CENTER ====================== */}
      <div className="relative px-10 max-w-[1000px] mx-auto text-center">
        <div className="mb-14">
          <h3 className="text-2xl font-semibold text-gray-700">Help Center</h3>
        </div>
        <div className="flex flex-wrap justify-center gap-15 mb-8">
          {HELP_CARDS.map((card, i) => (
            <HelpCard key={i} {...card} locale={locale} />
          ))}
        </div>

        <Link href={`/${locale}/faqs`} className="mt-8 inline-block">
          <CTAButtonV2
            text="View All FAQs"
            hoverAnimation={smokeAnimation}
            showAnimation
          />
        </Link>
      </div>

      {showSuccessModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="relative bg-[#82614D] text-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-3 right-3 text-white hover:text-[#F7931E] text-xl"
            >
              ✕
            </button>

            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="bg-white text-[#82614D] rounded-full w-16 h-16 flex items-center justify-center text-3xl shadow-md">
                ✓
              </div>
            </div>

            {/* Heading */}
            <h3 className="text-2xl font-semibold mb-3">Thank You!</h3>

            {/* Message */}
            <p className="text-sm opacity-90 mb-6 leading-relaxed">
              Let’s make this trip unforgettable. Our team will reach out to you
              shortly.
            </p>

            {/* CTA */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="bg-[#F7931E] font-semibold px-6 py-2 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ====================== SELECT BOX ====================== */

function SelectBox({
  options,
  minWidth,
  value,
  onChange,
  required,
}: {
  options: string[];
  minWidth: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className="relative inline-block" style={{ minWidth }}>
      <select
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        tabIndex={-1}
        className="absolute inset-0 opacity-0 pointer-events-none"
      >
        <option value=""></option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <div
        onClick={() => setOpen(!open)}
        className="border-b border-white text-white text-sm flex items-center justify-between px-1 cursor-pointer"
      >
        <span>{value || "\u00A0"}</span>
        <svg
          className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="white"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {open && (
        <div className="absolute z-[999] mt-1 bg-white rounded-2xl shadow-xl py-2 min-w-full">
          {options.map((opt, idx) => (
            <div
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`
      px-4 py-2 text-sm cursor-pointer
      ${
        value === opt
          ? "bg-[#FFEBD2] text-black font-medium"
          : "text-[#333] hover:bg-[#FFEBD2]"
      }
      ${idx === 0 ? "rounded-t-2xl" : ""}
      ${idx === options.length - 1 ? "rounded-b-2xl" : ""}
    `}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ====================== HELP CARD ====================== */

function HelpCard({
  title,
  linkText,
  icon,
  href,
  locale,
}: {
  title: string;
  linkText: string;
  icon: string;
  href: string;
  locale: string | string[];
}) {
  return (
    <div className="relative bg-white rounded-lg shadow-sm px-4 py-2 pt-10 text-left border border-gray-100 hover:shadow-md transition flex flex-col justify-between w-[220px]">
      <div className="absolute -top-4 -left-5 bg-[#4A4441] rounded-t-sm rounded-bl-sm p-2">
        <Image src={icon} alt="" width={32} height={32} />
      </div>

      <h4 className="text-md text-[#2D3F33] mb-4 mt-4">{title}</h4>
      <Link
        href={href.startsWith("http") ? href : `/${locale}${href}`}
        className=" mt-2 text-[#2D3F33] font-bold text-sm underline inline-flex items-center"
        {...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        <span className="mr-1">{linkText}</span>

        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="8.5" y1="12" x2="14" y2="12" />
          <polyline points="12 10 15 12 12 14" />
        </svg>
      </Link>
    </div>
  );
}
