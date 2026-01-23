"use client";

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
import styles from "./styles/ExpertAdviceSection.module.scss";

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
  {
    title: "Download and fill the online Waiver form",
    linkText: "Sign Now",
    icon: "/icons/sign-now.svg",
    href: WAIVER_URL,
  },
  {
    title: "Looking for partnerships with AOAP?",
    linkText: "Connect with us",
    icon: "/icons/get-in-touch.svg",
    href: "/invest-with-us",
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
  const onSubmit = (data: ExpertAdviceFormValues) => {
    const form = formRef.current;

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
      ...(data.phone ? { phone: data.phone } : {}),
    };

    return createExpertAdviceRequest(payload)
      .then(() => {
        setSuccess(true);
        reset();
      })
      .catch(() => {
        setApiError(true);
      });
  };

  return (
    <section>
      {/* ====================== TOP SECTION ====================== */}
      <div
        className="pl-90 relative py-10 lg:py-30 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/call-to-action-bg.png')",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
        }}
      >
        <div
          className="relative w-[90%] mx-auto max-h-[420.5px] lg:mr-24"
          style={{
            backgroundImage: "url('/images/image.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className={styles.polkaDotPattern} />

          <div className="relative px-4 md:px-10 flex flex-col md:flex-row gap-[5rem] items-center">
            <div className="text-white w-full max-w-[537px] flex flex-col">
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
                  <span>When it comes to Side-by-Sides (SxS), we&apos;re</span>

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
                      <input
                        {...field}
                        required
                        className="bg-transparent border-b border-white/80 outline-none w-[416px]"
                      />
                    )}
                  />
                </div>

                {/* Line 5 */}
                <div className="flex flex-wrap gap-4 items-center">
                  <span>You can reach me at</span>

                  <Controller
                    name="email"
                    control={control}
                    // rules={{ required: "Email is required" }}
                    render={({ field }) => (
                      <input
                        {...field}
                        // required
                        type="email"
                        placeholder="E-mail address"
                        className="bg-transparent border-b border-white/50 outline-none w-[165px] placeholder-white/50"
                      />
                    )}
                  />

                  <span>or</span>

                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        // required
                        type="tel"
                        placeholder="(888) 660-4620"
                        // pattern="\(\d{3}\) \d{3}-\d{4}"
                        title="Phone number must be in the format (888) 660-4620"
                        className="bg-transparent border-b border-white/50 outline-none w-[163px] placeholder-white/50"
                      />
                    )}
                  />
                </div>
                {/* {submitError && (
                  <p className="text-red-200 text-xs mt-1">
                    ⚠ Please enter either an Email address or a Phone number.
                  </p>
                )} */}

                <div className="flex flex-col space-y-[10px] text-[8px] font-light text-white leading-snug">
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
                          apply. Text HELP to (888) 660-4620 for assistance. You
                          can reply STOP to unsubscribe at any time.
                        </span>
                      </label>
                    )}
                  />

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
                            href="/en/terms-and-condition"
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
                />

                <p
                  className={`text-sm font-normal italic ${
                    contactError || apiError
                      ? "text-red-300"
                      : success
                        ? "text-green-300"
                        : "text-[#FFFFFF]"
                  }`}
                >
                  {contactError
                    ? "⚠ Please enter either an Email address or a Phone number."
                    : apiError
                      ? "❌ Something went wrong. Please try again."
                      : success
                        ? "✔ We will call you!"
                        : "We will call you!"}
                </p>
              </div>
            </div>

            <div className="relative h-[280px] md:h-[421px] w-[260px] md:w-[377px] bottom-5">
              <Image
                src="/images/call-to-action.png"
                alt=""
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ====================== HELP CENTER ====================== */}
      <div className="relative py-8 px-10 max-w-[1000px] mx-auto text-center">
        <div className="mb-14">
          <h3 className="text-2xl font-semibold text-gray-700">Help Center</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15 mb-8">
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
    </section>
  );
}

/* ====================== SELECT BOX ====================== */

type Option =
  | string
  | {
      values: string[];
    };

function SelectBox({
  options,
  minWidth,
  value,
  onChange,
  required,
}: {
  options: Option[];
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
      {/* Hidden native select (form-safe) */}
      <select
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        tabIndex={-1}
        className="absolute inset-0 opacity-0 pointer-events-none"
      >
        <option value=""></option>
        {options.flatMap((opt) =>
          typeof opt === "string"
            ? [
                <option key={opt} value={opt}>
                  {opt}
                </option>,
              ]
            : opt.values.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))
        )}
      </select>

      {/* Field */}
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

      {/* Dropdown */}
      {open && (
        <div className="absolute z-[999] mt-3 min-w-full">
          {/* Notch */}
          <div className="absolute -top-2 left-[30%] -translate-x-1/2 w-4 h-4 bg-white rotate-45" />

          <div className="bg-white rounded-2xl shadow-xl py-2">
            {options.map((opt, idx) => {
              // NORMAL OPTIONS
              if (typeof opt === "string") {
                return (
                  <div
                    key={opt}
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`px-4 py-2 text-black text-sm cursor-pointer ${
                      value === opt
                        ? "bg-[#9B7B66] text-white"
                        : "hover:bg-[#82614D]/15"
                    }`}
                  >
                    {opt}
                  </div>
                );
              }

              // grouped buttons (NO LABEL)
              return (
                <div key={idx} className="flex gap-3 mb-3 last:mb-0">
                  {opt.values.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => {
                        onChange(v);
                        setOpen(false);
                      }}
                      className={`w-8 h-8 rounded-md text-[13px] font-medium transition flex items-center justify-center
    ${
      value === v
        ? "bg-[#9B7B66] !text-white"
        : "bg-gray-100 !text-black hover:bg-gray-200"
    }
  `}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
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
