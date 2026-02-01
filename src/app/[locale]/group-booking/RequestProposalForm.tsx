import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  useForm,
} from "react-hook-form";
import styles from "./groupbooking.module.scss";
// Using common components from your existing code
import CTAButton from "@/components/common/CTAButton";
import { DivideSquare } from "lucide-react";
import PhoneIcon from "public/icons/phone-icon.svg";
import ClockIcon from "public/icons/schedule.svg";
import smokeAnimation from "../../../../public/icons/smoke.json";
import EmailSvg from "/public/icons/email-2.svg";

type ProposalFormValues = {
  startDate: string;
  endDate: string;
  adults: string;
  children: string;
  eventType: string;
  activities: string;
  description: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  companyName: string;
  jobTitle: string;
  privacyConsent: boolean;
};

interface FormInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>; // Ensures 'name' matches your schema keys
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

export default function RequestProposalSection() {
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ProposalFormValues>({
    defaultValues: {
      privacyConsent: false,
    },
  });

  const onSubmit = async (data: ProposalFormValues) => {
    setApiError(false);
    try {
      // Logic mirrored from ExpertAdviceSection.tsx
      console.log("Submitting Payload:", data);
      setSuccess(true);
      reset();
    } catch (error) {
      setApiError(true);
    }
  };

  // Auto-hide status messages like in ExpertAdviceSection.tsx
  useEffect(() => {
    if (success || apiError) {
      const timer = setTimeout(() => {
        setSuccess(false);
        setApiError(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [success, apiError]);

  return (
    <section className="relative w-full py-20 bg-[url('/images/request-proposal-bg.png')]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading from groupbooking.module.scss */}
        <div className="text-center mb-10">
          <h2 className={styles["request-proposal-heading"]}>
            Request a Proposal
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            Tell us a bit about your group and what you&apos;re planning. Our
            Events Team will follow up with availability, pricing, and a custom
            proposal tailored to your goals.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
          {/* Main White Card */}
          <div className="bg-white rounded-[2rem] shadow-2xl p-10 w-full max-w-3xl border border-gray-100">
            <h3 className={`${styles.formTitle}`}>Share your vision with us</h3>

            <form
              ref={formRef}
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-8"
            >
              {/* Event Details */}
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
                    required={true}
                  />
                  <FormInput
                    control={control}
                    name="endDate"
                    label="End Date"
                    type="date"
                    required={true}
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
                    required
                  />
                  <FormInput
                    control={control}
                    name="children"
                    label="Children Guests"
                    placeholder="No. of Children Guests"
                    required={true}
                  />
                </div>
                <h3 className={`${styles["form-subtitle"]} !my-6`}>
                  Event Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Controller
                    name="eventType"
                    control={control}
                    render={({ field }) => (
                      <div className="flex flex-col">
                        {" "}
                        <label className={styles.label}>
                          Event Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          {...field}
                          className="border border-gray-200 rounded-md p-3 text-sm text-gray-400 outline-none"
                        >
                          <option value="">Event Type</option>
                        </select>
                      </div>
                    )}
                  />
                  <Controller
                    name="activities"
                    control={control}
                    render={({ field }) => (
                      <div className="flex flex-col">
                        {" "}
                        <label className={styles.label}>
                          Interested Activites {""}
                          <span className="text-red-500">*</span>
                        </label>
                        <select
                          {...field}
                          className="border border-gray-200 rounded-md p-3 text-sm text-gray-400 outline-none"
                        >
                          <option value="">Interested Activities</option>
                        </select>
                      </div>
                    )}
                  />
                </div>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <>
                      {" "}
                      <label className={styles.label}>
                        Describe your event{""}{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        {...field}
                        placeholder="Describe your event *"
                        className="w-full border border-gray-200 rounded-md p-3 text-sm h-28 outline-none"
                        required
                      />
                    </>
                  )}
                />
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h4 className={styles["form-section-title"]}>
                  Contact Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    name="firstName"
                    label="First Name "
                    placeholder="First Name "
                    required={true}
                  />
                  <FormInput
                    control={control}
                    name="lastName"
                    label="Last Name "
                    placeholder="Last Name "
                    required={true}
                  />
                  <FormInput
                    control={control}
                    name="phone"
                    label="Phone No. "
                    placeholder="Phone No. "
                    required={true}
                  />
                  <FormInput
                    control={control}
                    name="email"
                    label="Email Address "
                    placeholder="Email Address "
                    type="email"
                    required={true}
                  />
                </div>
              </div>

              {/* Company Info */}
              <div className="space-y-4">
                <h4 className={styles["form-section-title"]}>
                  Company Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    label="Company Name "
                    name="companyName"
                    placeholder="Company Name"
                    required
                  />
                  <FormInput
                    control={control}
                    label="Title "
                    name="jobTitle"
                    placeholder="Your Title"
                    required
                  />
                </div>
              </div>

              {/* Consent & Common CTAButton */}
              <div className="flex flex-col items-start gap-6">
                <Controller
                  name="privacyConsent"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <label className={styles.privacyLabel}>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        className={styles.checkbox}
                      />
                      <p>
                        I have understood and agree to the
                        <span
                          className={styles.linkText}
                          onClick={() => {
                            window.location.href = "/en/privacy-policy";
                          }}
                        >
                          {" "}
                          Privacy Policy
                        </span>{" "}
                        |
                        <span
                          className={styles.linkText}
                          onClick={() => {
                            window.location.href = "/en/terms-and-conditions";
                          }}
                        >
                          {" "}
                          Terms & Conditions
                        </span>
                      </p>
                    </label>
                  )}
                />
              </div>
              <div className="flex flex-col items-center gap-2">
                <CTAButton
                  type="submit"
                  text={isSubmitting ? "Submitting..." : "Submit"}
                  isMobile={false}
                  bgColor="var(--brand-orange)" // Orange from the image
                  textColor="var(--brand-white)"
                  hoverAnimation={smokeAnimation}
                  showAnimation
                  className="w-37 h-11 flex items-center justify-cente"
                />
                {success && (
                  <p className="text-green-600 text-sm italic">
                    ✔ Proposal request sent!
                  </p>
                )}
                {apiError && (
                  <p className="text-red-500 text-sm italic">
                    ❌ Error. Please try again.
                  </p>
                )}
              </div>
            </form>
          </div>
          <div
            className={`relative text-white p-10 w-full lg:w-80 shadow-xl ${styles.blackBG}`}
          >
            {/* TOP BORDER - Lines will now flow through this */}
            <div className={styles.grungeHeader} />

            {/* CONTENT */}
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

            {/* BOTTOM BORDER - Lines will now flow through this */}
            <div className={styles.grungeFooter} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Reusable internal sub-components */

function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  required = false,
}: FormInputProps<T>) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className={`text-[10px] font-bold  ml-1 ${styles.label}`}>
          {label} {required && <span className="text-red-500">*</span>}{" "}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        rules={{ required }}
        render={({ field }) => (
          <input
            {...field}
            type={type}
            placeholder={placeholder}
            className="border border-gray-200 rounded-md p-3 text-sm outline-none focus:border-orange-300 transition-colors"
          />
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
        <p className="font-bold text-sm leading-tight text-brandWhite">
          {label}
        </p>
        <p className="text-xs opacity-70 mt-1 text-brandWhite">{value}</p>
      </div>
    </div>
  );
}
