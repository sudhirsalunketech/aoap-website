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
import Link from "next/link";
import { ProposalFormValues, validateProposalForm } from "./proposalSchema";

interface FormInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  rules?: object;
}

export default function RequestProposalSection() {
  const isMobile = useMobile();
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [dialCode, setDialCode] = useState("+1");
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
    },
  });

  const descriptionValue = watch("description") || "";
  const charLimit = 280;
  const startDate = watch("startDate");
  const endDate = watch("endDate");

  // Re-trigger endDate validation when startDate changes to keep UI in sync
  useEffect(() => {
    if (endDate) {
      trigger("endDate");
    }
  }, [startDate, endDate, trigger]);

  const onSubmit = async (data: ProposalFormValues) => {
    setApiError(false);
    try {
      // 2. Format phone to E.164 (e.g., +11234567890)
      // Removes any non-digit characters from the input field
      const formattedPhone = `${dialCode}${data.phone.replace(/\D/g, "")}`;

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
      setDialCode("+1");
    } catch (error) {
      console.error("Submission Error:", error);
      setApiError(true);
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
                  />
                  <FormInput
                    control={control}
                    name="children"
                    label="Children Guests"
                    placeholder="No. of Children Guests"
                    type="number"
                    required
                    rules={schemaRule("children")}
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
                          // 2. Limit the input at the HTML level
                          maxLength={charLimit}
                          className={`w-full min-h-[120px] p-3 text-sm border rounded-md outline-none transition-colors ${
                            error
                              ? "border-red-500"
                              : "border-gray-200 focus:border-orange-300"
                          }`}
                          onChange={(e) => {
                            // Ensure manual typing doesn't bypass limit
                            if (e.target.value.length <= charLimit) {
                              field.onChange(e);
                            }
                          }}
                        />
                        <div className="flex justify-between mt-1">
                          {/* 3. Error message on the left */}
                          {error ? (
                            <span className={`text-xs italic ${styles.red}`}>
                              {error.message}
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
                  />
                  <FormInput
                    control={control}
                    name="lastName"
                    label="Last Name"
                    placeholder="Last Name"
                    required
                    rules={schemaRule("lastName")}
                  />
                  <div className="flex flex-col gap-1">
                    <label
                      className={`text-[10px] font-bold ml-1 ${styles.label}`}
                    >
                      Phone No. <span className={styles.red}>*</span>
                    </label>
                    <div
                      className={`flex items-center border rounded-md overflow-hidden transition-colors ${
                        errors.phone
                          ? "border-red-500"
                          : "border-gray-200 focus-within:border-orange-300"
                      }`}
                    >
                      {/* Country Code Selector */}
                      <div className="relative h-full">
                        <select
                          className="h-full min-w-[65px] pl-3 pr-4 text-[13px] text-[#3A3A3A] bg-white border-r border-[#D6E0F5] appearance-none focus:outline-none cursor-pointer"
                          value={dialCode}
                          onChange={(e) => setDialCode(e.target.value)}
                        >
                          <option value="+1">+1</option>
                          <option value="+91">+91</option>
                        </select>
                        {/* Down Arrow */}
                        <span className="pointer-events-none absolute right-[8px] top-1/2 -translate-y-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[#3A3A3A]" />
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
                            onChange={(e) => {
                              const value = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 10);
                              field.onChange(value);
                            }}
                            className="flex-1 p-3 text-sm outline-none text-[#3A3A3A] placeholder:text-[#9AA3B2]"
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
                  />
                  <FormInput
                    control={control}
                    label="Title"
                    name="jobTitle"
                    placeholder="What's your role in the company"
                    required
                    rules={schemaRule("jobTitle")}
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
                        <p className="text-xs leading-relaxed">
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
                  value="reservations@aoapark.com"
                />
                <ContactItem
                  Icon={PhoneIcon}
                  label="Call us"
                  value="+1 (888) 660-4620"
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
}: FormInputProps<T>) {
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
}: {
  Icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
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
        <p className="text-xs opacity-70 mt-1 text-white">{value}</p>
      </div>
    </div>
  );
}
function useMoblie() {
  throw new Error("Function not implemented.");
}
