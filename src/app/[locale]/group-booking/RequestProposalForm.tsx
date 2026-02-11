"use client";
import CTAButton from "@/components/common/CTAButton";
import {
  GroupBookingPayload,
  submitGroupBookingEnquiry,
} from "@/lib/api/enquiry";
import Image from "next/image";
import PhoneIcon from "public/icons/phone-icon.svg";
import ClockIcon from "public/icons/schedule.svg";
import React, { useEffect, useRef, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  useForm,
} from "react-hook-form";
import smokeAnimation from "../../../../public/icons/smoke.json";
import styles from "./groupbooking.module.scss";
import EmailSvg from "/public/icons/email-2.svg";

// Import validation logic and types
import { useMobile } from "@/hooks/useMobile";
import { CONTACT_INFO, GMAIL_COMPOSE_URL } from "@/lib/constants/contact";
import { COUNTRIES } from "@/lib/constants/countryCode";
import { showToast } from "@/lib/toast";
import { openUrlWithFallback } from "@/lib/utils";
import Link from "next/link";
import {
  COMPANY_REGEX,
  JOB_TITLE_REGEX,
  LIMITS,
  ProposalFormValues,
  validateProposalForm,
} from "./proposalSchema";

interface FormInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  rules?: object;
  allowPattern?: RegExp;
  maxLength?: number;
  hintMessage?: string;
  min?: number;
  max?: number;
  casing?: "titlecase" | "lowercase";
}

/** Capitalize the first letter of each word (after space, hyphen, or start) */
const toTitleCase = (str: string) =>
  str.replace(/(^|\s|-)\S/g, (c) => c.toUpperCase());

export default function RequestProposalSection() {
  const isMobile = useMobile();
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    trigger,
    formState: { isSubmitting, errors },
  } = useForm<ProposalFormValues>({
    mode: "onChange",
    defaultValues: {
      privacyConsent: false,
      eventType: "",
      activities: "",
      startDate: "",
      endDate: "",
      adults: 0,
      children: 0,
    },
  });

  const descriptionValue = watch("description") || "";
  const charLimit = LIMITS.DESCRIPTION_MAX;
  const startDate = watch("startDate");
  const endDate = watch("endDate");

  // Re-trigger endDate validation when startDate changes to keep UI in sync
  useEffect(() => {
    if (endDate) {
      trigger("endDate");
    }
  }, [startDate, endDate, trigger]);

  // Close country dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(e.target as Node)
      ) {
        setIsCountryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const onSubmit = async (data: ProposalFormValues) => {
    setApiError(false);
    try {
      // 2. Format phone to E.164 (e.g., +11234567890)
      // Removes any non-digit characters from the input field
      const formattedPhone = `${selectedCountry.code}${data.phone.replace(/\D/g, "")}`;

      const payload: GroupBookingPayload = {
        startDate: data.startDate,
        endDate: data.endDate,
        adultGuests: Number(data.adults),
        childrenGuests: Number(data.children),
        eventType: data.eventType,
        interestedActivities: [data.activities],
        eventDescription: data.description,
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNo: formattedPhone, // Use the formatted string
        email: data.email,
        companyName: data.companyName,
        title: data.jobTitle,
        privacyConsent: data.privacyConsent,
        requestType: "GROUP_BOOKING",
      };

      await submitGroupBookingEnquiry(payload);

      setSuccess(true);
      showToast.success(
        "Proposal Sent!",
        "Thank you! We've received your proposal request and will get back to you shortly."
      );
      reset({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        companyName: "",
        jobTitle: "",
        description: "",
        privacyConsent: false,
        eventType: "",
        activities: "",
        startDate: "",
        endDate: "",
        adults: 0,
        children: 0,
      });
      setSelectedCountry(COUNTRIES[0]);
    } catch (error) {
      console.error("Submission Error:", error);
      setApiError(true);
      showToast.error(
        "Submission Failed",
        "Something went wrong. Please try again later."
      );
    }
  };

  useEffect(() => {
    if (success || apiError) {
      const timer = setTimeout(() => {
        setSuccess(false);
        setApiError(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [success, apiError]);

  // Handle contact card actions (call/email) – same logic as contact-us page
  const handleContactAction = (
    action: "call" | "email" | string | undefined,
    actionValue: string | undefined
  ) => {
    if (!action || !actionValue) return;

    const isCall = action === "call";

    openUrlWithFallback(actionValue, {
      onSuccess: () => {
        showToast.success("Success!", `${isCall ? "Dialer" : "Email"} opened!`);
      },
      onFallback: () => {
        if (isCall) {
          showToast.error(
            "No App Found",
            `No calling app found. Please dial ${CONTACT_INFO.phone.display}.`
          );
        } else {
          window.open(GMAIL_COMPOSE_URL, "_blank");
          showToast.success(
            "Opening Email",
            "Gmail has been opened in your browser."
          );
        }
      },
    });
  };

  /**
   * Helper function to use rules from proposalSchema.ts
   * This calls the schema validator for the specific field.
   */
  const schemaRule = (fieldName: keyof ProposalFormValues) => ({
    validate: (
      value: ProposalFormValues[keyof ProposalFormValues],
      formValues: ProposalFormValues
    ) => {
      const allErrors = validateProposalForm({
        ...formValues,
        [fieldName]: value,
      });
      return allErrors[fieldName] || true;
    },
  });
  return (
    <section className="relative w-full py-20 bg-[url('/images/request-proposal-bg.png')]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col gap-4 text-center mb-10">
          <h2 className={`${styles["request-proposal-heading"]} !text-4xl`}>
            Request a Proposal
          </h2>
          <p className={`${styles.brandBlackText} max-w-2xl mx-auto text-md`}>
            Tell us a bit about your group and what you&apos;re planning. Our
            Events Team will follow up with availability, pricing, and a custom
            proposal tailored to your goals.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
          <div
            className={`bg-white rounded-3xl shadow-2xl p-10 w-full max-w-3xl ${styles["border-custom"]}`}
          >
            <h3 className={`${styles.formTitle}`}>Share your vision with us</h3>

            <form
              ref={formRef}
              onSubmit={handleSubmit(onSubmit)}
              autoComplete="off"
              className="space-y-8"
            >
              <div className="space-y-4">
                <h4 className={`${styles["form-section-title"]}`}>
                  Event Details
                </h4>
                <h3 className={`${styles["form-subtitle"]} !my-6`}>
                  Your preferred dates of travel
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    name="startDate"
                    label="Start Date"
                    type="date"
                    required
                    rules={schemaRule("startDate")}
                  />
                  <FormInput
                    control={control}
                    name="endDate"
                    label="End Date"
                    type="date"
                    required
                    rules={schemaRule("endDate")}
                  />
                </div>

                <h3 className={`${styles["form-subtitle"]} !my-6`}>
                  Guest Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    name="adults"
                    label="Adult Guests"
                    placeholder="No. of Adult Guests"
                    type="number"
                    required
                    rules={schemaRule("adults")}
                    min={1}
                    max={LIMITS.ADULTS_MAX}
                  />
                  <FormInput
                    control={control}
                    name="children"
                    label="Children Guests"
                    placeholder="No. of Children Guests"
                    type="number"
                    rules={schemaRule("children")}
                    min={0}
                    max={LIMITS.CHILDREN_MAX}
                  />
                </div>

                <h3 className={`${styles["form-subtitle"]} !my-6`}>
                  Event Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className={styles.label}>
                      Event Type <span className={styles.red}>*</span>
                    </label>
                    <Controller
                      name="eventType"
                      control={control}
                      rules={schemaRule("eventType")}
                      render={({ field }) => (
                        <select
                          {...field}
                          className={`rounded-md p-3 text-sm outline-none focus:border-orange-300 ${styles.black} ${styles["border-custom"]}`}
                        >
                          <option value="">Event Type</option>
                          <option value="corporate">Corporate</option>
                          <option value="wedding">Wedding</option>
                        </select>
                      )}
                    />
                    {errors.eventType && (
                      <span className={`text-xs mt-1 italic ${styles.red}`}>
                        {errors.eventType.message}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className={styles.label}>
                      Interested Activities{" "}
                      <span className={`${styles.red}`}>*</span>
                    </label>
                    <Controller
                      name="activities"
                      control={control}
                      rules={schemaRule("activities")}
                      render={({ field }) => (
                        <select
                          {...field}
                          className={`${styles["border-custom"]} rounded-md p-3 text-sm outline-none focus:border-orange-300 ${styles.black}`}
                        >
                          <option value="">Interested Activities</option>
                          <option value="hiking">Hiking</option>
                          <option value="spa">Spa</option>
                        </select>
                      )}
                    />
                    {errors.activities && (
                      <span className={`text-xs mt-1 italic ${styles.red}`}>
                        {errors.activities.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-[#3A3A3A]">
                    Describe your event <span className={styles.red}>*</span>
                  </label>
                  <Controller
                    name="description"
                    control={control}
                    rules={schemaRule("description")}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <textarea
                          {...field}
                          placeholder="Tell us more about your retreat goals..."
                          autoComplete="off"
                          // 2. Limit the input at the HTML level
                          maxLength={charLimit}
                          className={`w-full min-h-[120px] p-3 text-sm border rounded-md outline-none transition-colors ${
                            error
                              ? "border-red-500"
                              : "border-gray-200 focus:border-orange-300"
                          }`}
                          onKeyDown={(e) => {
                            // Block non-English (non-ASCII printable) characters
                            if (
                              e.key.length === 1 &&
                              !/[\x20-\x7E]/.test(e.key) &&
                              !e.ctrlKey &&
                              !e.metaKey
                            ) {
                              e.preventDefault();
                            }
                          }}
                          onChange={(e) => {
                            // Strip non-English characters and enforce char limit
                            const cleaned = e.target.value.replace(
                              /[^\x20-\x7E\n\r\t]/g,
                              ""
                            );
                            if (cleaned.length <= charLimit) {
                              field.onChange(cleaned);
                            }
                          }}
                        />
                        <div className="flex justify-between mt-1">
                          {/* 3. Error message or limit-reached message on the left */}
                          {error ? (
                            <span className={`text-xs italic ${styles.red}`}>
                              {error.message}
                            </span>
                          ) : descriptionValue.length >= charLimit ? (
                            <span className="text-xs italic text-red-500">
                              Character limit reached ({charLimit}/{charLimit})
                            </span>
                          ) : (
                            <span />
                          )}
                          {/* 4. Character counter on the right */}
                          <span
                            className={`text-xs ${descriptionValue.length >= charLimit ? "text-red-500" : "text-gray-400"}`}
                          >
                            {descriptionValue.length}/{charLimit}
                          </span>
                        </div>
                      </>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className={styles["form-section-title"]}>
                  Contact Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    name="firstName"
                    label="First Name"
                    placeholder="First Name"
                    required
                    rules={schemaRule("firstName")}
                    allowPattern={/[A-Za-z\s\-]/}
                    maxLength={LIMITS.NAME_MAX}
                    casing="titlecase"
                  />
                  <FormInput
                    control={control}
                    name="lastName"
                    label="Last Name"
                    placeholder="Last Name"
                    required
                    rules={schemaRule("lastName")}
                    allowPattern={/[A-Za-z\s\-]/}
                    maxLength={LIMITS.NAME_MAX}
                    casing="titlecase"
                  />
                  <div className="flex flex-col gap-1">
                    <label
                      className={`text-[10px] font-bold ml-1 ${styles.label}`}
                    >
                      Phone No. <span className={styles.red}>*</span>
                    </label>
                    <div
                      className={`flex items-center border rounded-md transition-colors ${
                        errors.phone
                          ? "border-red-500"
                          : "border-gray-200 focus-within:border-orange-300"
                      }`}
                    >
                      {/* Country Code Selector – custom dropdown */}
                      <div
                        ref={countryDropdownRef}
                        className="relative h-full flex-shrink-0"
                      >
                        <button
                          type="button"
                          onClick={() => setIsCountryOpen((prev) => !prev)}
                          className="h-full flex items-center gap-1 bg-white pl-2 pr-4 text-[10px] text-[#3A3A3A] border-r border-[#D6E0F5] cursor-pointer whitespace-nowrap rounded-l-md"
                        >
                          <span className="text-[11px]">
                            {" "}
                            {selectedCountry.code} ({selectedCountry.short}
                            ){" "}
                          </span>
                          {/* Down Arrow */}
                          <span className="ml-1 w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[3px] border-t-[#3A3A3A]" />
                        </button>

                        {isCountryOpen && (
                          <ul className="absolute top-full left-0 z-50 mt-[1px] min-w-[200px] max-h-[200px] overflow-y-auto bg-white border border-[#D6E0F5] rounded-md shadow-lg py-1">
                            {COUNTRIES.map((c) => (
                              <li
                                key={`${c.name}-${c.code}`}
                                onClick={() => {
                                  setSelectedCountry(c);
                                  setIsCountryOpen(false);
                                }}
                                className={`px-3 py-[6px] text-[11px] text-[#3A3A3A] cursor-pointer hover:bg-[var(--light-orange-100)] transition-colors flex items-center justify-between gap-3 ${
                                  selectedCountry.code === c.code
                                    ? "bg-[var(--light-orange-100)] font-semibold"
                                    : ""
                                }`}
                              >
                                <span className="whitespace-nowrap">
                                  {c.code} ({c.short})
                                </span>
                                <span className="text-[10px] text-placeholder-gray truncate text-right">
                                  {c.name}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Phone Input controlled by Hook Form */}
                      <Controller
                        name="phone"
                        control={control}
                        rules={schemaRule("phone")}
                        render={({ field }) => (
                          <input
                            {...field}
                            type="tel"
                            placeholder="Phone No."
                            autoComplete="off"
                            maxLength={LIMITS.PHONE_MAX}
                            onKeyDown={(e) => {
                              if (
                                e.key.length === 1 &&
                                !/[0-9]/.test(e.key) &&
                                !e.ctrlKey &&
                                !e.metaKey
                              ) {
                                e.preventDefault();
                              }
                            }}
                            onChange={(e) => {
                              const value = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, LIMITS.PHONE_MAX);
                              field.onChange(value);
                            }}
                            className="flex-1 p-3 text-sm outline-none text-[#3A3A3A] placeholder:text-[#9AA3B2] rounded-r-md"
                          />
                        )}
                      />
                    </div>
                    {errors.phone && (
                      <span className={`text-xs mt-1 italic ${styles.red}`}>
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                  <FormInput
                    control={control}
                    name="email"
                    label="Email Address"
                    placeholder="Email Address"
                    type="email"
                    required
                    rules={schemaRule("email")}
                    allowPattern={/[A-Za-z0-9@._+\-']/}
                    hintMessage="Only English characters are allowed"
                    maxLength={LIMITS.EMAIL_MAX}
                    casing="lowercase"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className={styles["form-section-title"]}>
                  Company Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    label="Company Name"
                    name="companyName"
                    placeholder="Company Name"
                    required
                    rules={schemaRule("companyName")}
                    allowPattern={COMPANY_REGEX}
                    hintMessage="Only letters, numbers, spaces, hyphens, and basic punctuation allowed"
                    maxLength={LIMITS.COMPANY_MAX}
                    casing="titlecase"
                  />
                  <FormInput
                    control={control}
                    label="Title"
                    name="jobTitle"
                    placeholder="What's your role in the company"
                    required
                    rules={schemaRule("jobTitle")}
                    allowPattern={JOB_TITLE_REGEX}
                    hintMessage="Only letters, numbers, spaces, hyphens, and basic punctuation allowed"
                    maxLength={LIMITS.JOB_TITLE_MAX}
                    casing="titlecase"
                  />
                </div>
              </div>

              <div className="flex flex-col items-start gap-6">
                <Controller
                  name="privacyConsent"
                  control={control}
                  rules={schemaRule("privacyConsent")}
                  render={({ field }) => (
                    <div className="flex flex-col gap-1">
                      <label
                        className={`${styles.privacyLabel} flex items-start gap-2`}
                      >
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className={`${styles.checkbox} mt-1`} // Aligns checkbox with the first line of text
                        />
                        <p className="text-sm leading-relaxed">
                          I have understood and agree to the{" "}
                          <Link
                            className={styles.linkText}
                            href="/en/privacy-policy"
                          >
                            Privacy Policy
                          </Link>{" "}
                          |{" "}
                          <Link
                            className={styles.linkText}
                            href="/en/terms-and-conditions"
                          >
                            Terms & Conditions
                          </Link>
                        </p>
                      </label>
                      {errors.privacyConsent && (
                        <span className={`text-xs mt-1 italic ${styles.red}`}>
                          {errors.privacyConsent.message}
                        </span>
                      )}
                    </div>
                  )}
                />
              </div>

              <div className="flex flex-col items-center gap-2">
                <CTAButton
                  type="submit"
                  text={
                    isSubmitting
                      ? "\u2003  Submitting..."
                      : "\u2003 \u2003  Submit"
                  }
                  isMobile={isMobile}
                  bgColor="var(--brand-orange)"
                  textColor="var(--white)"
                  hoverAnimation={smokeAnimation}
                  showAnimation
                  className="w-40 h-11 flex !items-center !justify-center"
                />
                {success && (
                  <p className={`text-xs mt-1 italic ${styles.green}`}>
                    ✔ Proposal request sent!
                  </p>
                )}
                {apiError && (
                  <p className={`text-xs mt-1 italic ${styles.red}`}>
                    ❌ Error. Please try again.
                  </p>
                )}
              </div>
            </form>
          </div>

          <div
            className={`relative text-white p-10 mt-6 w-full lg:w-80 shadow-xl ${styles.blackBG}`}
          >
            <div className={styles.grungeHeader} />
            <div className="relative z-10 py-4">
              <h3 className="text-xl font-bold mb-8">Connect with us now</h3>
              <div className="space-y-8">
                <ContactItem
                  Icon={EmailSvg}
                  label="Email us"
                  value={CONTACT_INFO.email}
                  onClick={() =>
                    handleContactAction("email", `mailto:${CONTACT_INFO.email}`)
                  }
                />
                <ContactItem
                  Icon={PhoneIcon}
                  label="Call us"
                  value={CONTACT_INFO.phone.display}
                  onClick={() =>
                    handleContactAction("call", `tel:${CONTACT_INFO.phone.tel}`)
                  }
                />
                <ContactItem
                  Icon={ClockIcon}
                  label="Hours"
                  value="10 am to 9 pm"
                />
              </div>
            </div>
            <div className={styles.grungeFooter} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  required = false,
  rules = {},
  allowPattern,
  maxLength,
  hintMessage = "Special characters are not allowed",
  min,
  max,
  casing,
}: FormInputProps<T>) {
  const [hint, setHint] = useState<string | null>(null);
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showHint = (msg?: string) => {
    setHint(msg || hintMessage);
    if (hintTimer.current) clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setHint(null), 2000);
  };

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className={`text-[10px] font-bold ml-1 ${styles.label}`}>
          {label} {required && <span className={styles.red}>*</span>}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState: { error } }) => (
          <>
            <input
              {...field}
              type={type}
              placeholder={placeholder}
              autoComplete="off"
              maxLength={maxLength}
              min={min}
              max={max}
              onKeyDown={(e) => {
                // Block characters not matching allowPattern
                if (
                  allowPattern &&
                  e.key.length === 1 &&
                  !allowPattern.test(e.key) &&
                  !e.ctrlKey &&
                  !e.metaKey
                ) {
                  e.preventDefault();
                  showHint();
                  return;
                }
                // Block negative sign for number inputs with min >= 0
                if (
                  type === "number" &&
                  min !== undefined &&
                  min >= 0 &&
                  (e.key === "-" || e.key === "e" || e.key === "E")
                ) {
                  e.preventDefault();
                  if (e.key === "-")
                    showHint("Negative numbers are not allowed");
                }
              }}
              onChange={
                casing
                  ? (e) => {
                      let val = e.target.value;
                      if (casing === "titlecase") val = toTitleCase(val);
                      else if (casing === "lowercase") val = val.toLowerCase();
                      field.onChange(val);
                    }
                  : field.onChange
              }
              onPaste={
                allowPattern
                  ? (e) => {
                      const pasted = e.clipboardData.getData("text");
                      const disallowed = new RegExp(
                        `[^${allowPattern.source.slice(1, -1)}]`,
                        "g"
                      );
                      if (disallowed.test(pasted)) {
                        e.preventDefault();
                        showHint();
                        const cleaned = pasted.replace(disallowed, "");
                        if (cleaned)
                          document.execCommand("insertText", false, cleaned);
                      }
                    }
                  : undefined
              }
              className={`border rounded-md p-3 text-sm outline-none transition-colors ${
                error
                  ? "border-red-500"
                  : "border-gray-200 focus:border-orange-300"
              }`}
            />
            {error && (
              <span className={`text-xs mt-1 italic ${styles.red}`}>
                {error.message}
              </span>
            )}
            {hint && !error && (
              <span className="text-amber-600 text-xs mt-1 animate-pulse">
                {hint}
              </span>
            )}
          </>
        )}
      />
    </div>
  );
}

function ContactItem({
  Icon,
  label,
  value,
  onClick,
}: {
  Icon: string;
  label: string;
  value: string;
  onClick?: () => void;
}) {
  return (
    <div
      className={`flex items-start gap-4 ${onClick ? "cursor-pointer group" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="w-4 h-4 flex items-center justify-center opacity-80 mt-1">
        <Image
          src={Icon}
          alt={label}
          width={16}
          height={16}
          className="object-contain"
        />
      </div>
      <div>
        <p className="font-bold text-sm leading-tight text-white">{label}</p>
        <p
          className={`text-xs opacity-70 mt-1 text-white ${onClick ? "group-hover:opacity-100 transition-opacity" : ""}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
