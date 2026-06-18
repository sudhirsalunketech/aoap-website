"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import DropDown from "@/components/common/form-fields/DropDown";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import TextArea from "@/components/common/form-fields/TextArea";
import TextInput from "@/components/common/form-fields/TextInput";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

import { submitContactForm } from "@/lib/api/contactUs";
import { CONTACT_INFO, GMAIL_COMPOSE_URL } from "@/lib/constants/contact";
import {
  CONTACT_FORM_COPY,
  CONTACT_FORM_FIELD_CLASSES,
  CONTACT_FORM_LAYOUT_CLASSES,
  CONTACT_FORM_MAP,
  CONTACT_INTERACTIVE_CARDS,
  CONTACT_INTERACTIVE_HERO,
  CONTACT_INTERACTIVE_SECTION_HEADING,
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_SMS_CONSENT_TEXT,
  HEAR_ABOUT_US,
  REASON_FOR_VISIT,
} from "@/lib/constants/contactInteractiveSection";
import { showToast } from "@/lib/toast";
import { cn, openUrlWithFallback } from "@/lib/utils";
import {
  contactInteractiveFormDefaultValues,
  contactInteractiveFormSchema,
  type ContactInteractiveFormValues,
} from "@/schemas/formValidationSchema";
import { LIMITS } from "@/schemas/proposalSchema";

import { ContactAction } from "@/types/contact";

const capitalizeFirstLetter = (value: string) => {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
};

export default function ContactInteractiveSection() {
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [countryCode, setCountryCode] = useState<string>("");

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm<ContactInteractiveFormValues>({
    resolver: zodResolver(contactInteractiveFormSchema),
    defaultValues: contactInteractiveFormDefaultValues,
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const handleContactAction = (
    action: ContactAction | undefined,
    actionValue: string | undefined
  ) => {
    if (!action || !actionValue) return;

    if (action === ContactAction.Redirection) {
      window.open(actionValue, "_blank", "noopener,noreferrer");
      return;
    }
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

  const onSubmit = async (data: ContactInteractiveFormValues) => {
    try {
      const res = await submitContactForm({
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNo: `${countryCode}${data.phone}`,
        email: data.email,
        message: data.message,
        smsConsent: Boolean(data.agreeSms),
        privacyConsent: Boolean(data.agreeTerms),
        referralSource: data.referralSource,
        visitReason: data.reasonForVisit,
      });
      if (res?.success) {
        setShowSuccessModal(true);
        reset(contactInteractiveFormDefaultValues);
        setCountryCode("");
      } else {
        showToast.error(
          "Error",
          res?.message ?? CONTACT_FORM_COPY.genericError
        );
      }
    } catch (error) {
      if (isAxiosError(error)) {
        showToast.error(
          "Error",
          error.response?.data?.message[0] || CONTACT_FORM_COPY.genericError
        );
      }
    }
  };

  return (
    <>
      <HeroHeaderV2 {...CONTACT_INTERACTIVE_HERO} stickyShowsNavLinks={false} />

      <div className="mt-10 flex w-full flex-col justify-center gap-12 px-4 sm:px-6 lg:flex-row lg:px-0">
        <div className="flex w-full justify-center lg:w-auto lg:sticky lg:top-32 lg:self-start">
          <div className="mx-auto w-full max-w-175">
            <h2 className="mb-4.5 text-center text-2xl text-sm font-semibold leading-5 text-text-dark sm:text-left sm:text-xl sm:leading-normal">
              {CONTACT_INTERACTIVE_SECTION_HEADING.line1}
              <span className="mt-4 block sm:hidden" />
              <span className="block sm:inline">
                {CONTACT_INTERACTIVE_SECTION_HEADING.line2BreakMobile}
              </span>
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-8">
              {CONTACT_INTERACTIVE_CARDS.map((card, idx) => {
                const isClickable = Boolean(card.action && card.actionValue);
                return (
                  <div
                    key={idx}
                    className={`mx-auto w-full sm:w-68 ${isClickable ? "group cursor-pointer" : ""}`}
                    onClick={() => {
                      if (isClickable) {
                        handleContactAction(card.action, card.actionValue);
                      }
                    }}
                    role={isClickable ? "button" : undefined}
                    tabIndex={isClickable ? 0 : undefined}
                  >
                    <div
                      className={`flex h-14 items-center justify-center gap-3 rounded-lg px-3 sm:h-8.5 sm:justify-start sm:rounded-t-md bg-[linear-gradient(90deg,var(--gradient-cream)_0%,var(--gradient-cream-light)_50%,var(--gradient-mint)_100%)] ${isClickable ? "transition-all duration-200 group-hover:bg-[linear-gradient(90deg,var(--gradient-cream-hover)_0%,var(--gradient-beige-hover)_50%,var(--gradient-mint-hover)_100%)]" : ""}`}
                    >
                      <Image
                        src={card.icon}
                        alt={card.label}
                        width={16}
                        height={16}
                      />
                      <span className="text-center text-sm font-semibold leading-3.5 sm:text-left sm:text-sm">
                        {card.label}
                      </span>
                    </div>

                    <div className="px-3 py-2">
                      {card.lines.map((line, lineIdx) => (
                        <p
                          key={`${card.label}-${lineIdx}`}
                          className={cn(
                            "mt-4 text-xs leading-4 sm:mt-0",
                            line.includes("Click here")
                              ? "cursor-pointer font-medium text-link-blue underline"
                              : "text-text-dark",
                            isClickable &&
                              lineIdx === 0 &&
                              "transition-colors duration-200 group-hover:text-accent-2"
                          )}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className={CONTACT_FORM_LAYOUT_CLASSES.formWrapper}>
          <div className={CONTACT_FORM_LAYOUT_CLASSES.formHalo} />
          <form
            id="contact-form"
            onSubmit={handleSubmit(onSubmit)}
            className={CONTACT_FORM_LAYOUT_CLASSES.form}
          >
            <h2 className="mb-5 text-center text-2xl font-semibold">
              {CONTACT_FORM_COPY.formTitle}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              <Controller
                name="firstName"
                control={control}
                render={({ field: { ref, ...field }, fieldState }) => (
                  <TextInput
                    ref={ref}
                    {...field}
                    label="First Name"
                    required
                    error={fieldState.error?.message}
                    formGroupClassName={CONTACT_FORM_FIELD_CLASSES.formGroup}
                    labelClassName={CONTACT_FORM_FIELD_CLASSES.label}
                    inputWrapperClassName={
                      CONTACT_FORM_FIELD_CLASSES.inputWrapper
                    }
                    inputClassName={CONTACT_FORM_FIELD_CLASSES.input}
                    maxLength={LIMITS.NAME_MAX}
                    placeholder="First Name"
                    autoComplete="given-name"
                    onChange={(e) => {
                      const value = e.target.value;
                      field.onChange(capitalizeFirstLetter(value));
                    }}
                  />
                )}
              />

              <Controller
                name="lastName"
                control={control}
                render={({ field: { ref, ...field }, fieldState }) => (
                  <TextInput
                    ref={ref}
                    {...field}
                    label="Last Name"
                    required
                    error={fieldState.error?.message}
                    formGroupClassName={CONTACT_FORM_FIELD_CLASSES.formGroup}
                    labelClassName={CONTACT_FORM_FIELD_CLASSES.label}
                    inputWrapperClassName={
                      CONTACT_FORM_FIELD_CLASSES.inputWrapper
                    }
                    inputClassName={CONTACT_FORM_FIELD_CLASSES.input}
                    maxLength={LIMITS.NAME_MAX}
                    placeholder="Last Name"
                    autoComplete="family-name"
                    onChange={(e) => {
                      const value = e.target.value;
                      field.onChange(capitalizeFirstLetter(value));
                    }}
                  />
                )}
              />

              <Controller
                name="phone"
                control={control}
                render={({ field: { ref, ...field }, fieldState }) => (
                  <PhoneInput
                    {...field}
                    ref={ref}
                    label="Phone No."
                    required
                    countryCode={countryCode}
                    onCountryCodeChange={setCountryCode}
                    countryTextClassName="text-2xs text-center"
                    formGroupClassName={CONTACT_FORM_FIELD_CLASSES.formGroup}
                    labelClassName={CONTACT_FORM_FIELD_CLASSES.label}
                    countryWrapperClassName="h-full flex-shrink-0 border-r border-r-border-light-blue"
                    countrySelectClassName="flex h-full w-20 cursor-pointer appearance-none items-center bg-white pl-2 pr-5 text-xs text-black focus:outline-none"
                    inputWrapperClassName="flex h-10.5 items-center rounded-md border border-[var(--border-light-blue)] bg-white text-xs focus-within:border-black"
                    inputClassName="h-full min-w-0 flex-1 px-3 !text-sm placeholder:text-placeholder-gray placeholder:text-sm focus:outline-none"
                    placeholder="Enter Phone Number"
                    error={fieldState.error?.message}
                    onChange={(e) => field.onChange(e.target.value)}
                  />
                )}
              />

              <Controller
                name="email"
                control={control}
                render={({ field: { ref, ...field }, fieldState }) => (
                  <TextInput
                    ref={ref}
                    {...field}
                    type="email"
                    label="Email Address"
                    required
                    error={fieldState.error?.message}
                    formGroupClassName={CONTACT_FORM_FIELD_CLASSES.formGroup}
                    labelClassName={CONTACT_FORM_FIELD_CLASSES.label}
                    inputWrapperClassName={cn(
                      CONTACT_FORM_FIELD_CLASSES.inputWrapper,
                      ""
                    )}
                    inputClassName={CONTACT_FORM_FIELD_CLASSES.input}
                    maxLength={LIMITS.EMAIL_MAX}
                    placeholder="Email Address"
                    autoComplete="email"
                  />
                )}
              />

              <div className="relative col-span-1 md:col-span-2 mb-4">
                <Controller
                  name="message"
                  control={control}
                  render={({ field: { ref, ...field }, fieldState }) => (
                    <TextArea
                      ref={ref}
                      {...field}
                      label="Your Message"
                      required
                      error={fieldState.error?.message}
                      formGroupClassName={CONTACT_FORM_FIELD_CLASSES.formGroup}
                      labelClassName={CONTACT_FORM_FIELD_CLASSES.label}
                      inputWrapperClassName={
                        CONTACT_FORM_FIELD_CLASSES.textAreaWrapper
                      }
                      inputClassName={CONTACT_FORM_FIELD_CLASSES.textArea}
                      maxLength={CONTACT_MESSAGE_MAX_LENGTH}
                      placeholder="Your message"
                      rows={4}
                      characterCount={{
                        current: field.value.length,
                        max: CONTACT_MESSAGE_MAX_LENGTH,
                      }}
                    />
                  )}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
              <Controller
                name="referralSource"
                control={control}
                render={({ field }) => (
                  <DropDown
                    label="How did you hear about us?"
                    labelClassName="text-sm font-medium"
                    value={field.value}
                    onChange={(val) => field.onChange(val as string)}
                    items={HEAR_ABOUT_US}
                  />
                )}
              />
              <Controller
                name="reasonForVisit"
                control={control}
                render={({ field }) => (
                  <DropDown
                    label="Reason for visit"
                    labelClassName="text-sm font-medium"
                    value={field.value}
                    onChange={(val) => field.onChange(val as string)}
                    items={REASON_FOR_VISIT}
                  />
                )}
              />
            </div>
            <div className="mt-8 space-y-4 text-xs text-black accent-[var(--accent-2)] lg:text-xs">
              <Controller
                name="agreeSms"
                control={control}
                render={({ field }) => (
                  <label className="flex items-start gap-3 leading-4">
                    <input
                      type="checkbox"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      name={field.name}
                      className="mt-1 size-4"
                    />
                    <span>{CONTACT_SMS_CONSENT_TEXT}</span>
                  </label>
                )}
              />

              <Controller
                name="agreeTerms"
                control={control}
                render={({ field, fieldState }) => (
                  <div>
                    <label className="flex items-start gap-3 leading-4">
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        onBlur={field.onBlur}
                        ref={field.ref}
                        name={field.name}
                        className="mt-1.2 size-4"
                      />
                      <span>
                        I have understood and agree to the{" "}
                        <Link
                          href="/privacy-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cursor-pointer border-b border-current pb-px"
                        >
                          Privacy Policy
                        </Link>{" "}
                        |{" "}
                        <Link
                          href="/terms-and-conditions"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cursor-pointer border-b border-current pb-px"
                        >
                          Terms & Conditions
                        </Link>
                      </span>
                    </label>
                    {fieldState.error?.message && (
                      <p className="mt-1 text-xs text-red-500">
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />
            </div>

            <div className="mt-6 flex justify-center">
              <CTAButtonV2
                type="submit"
                text={
                  isSubmitting
                    ? CONTACT_FORM_COPY.submitting
                    : CONTACT_FORM_COPY.submit
                }
                showAnimation
                disabled={isSubmitting}
                className="!w-46 !text-lg sm:!text-sm"
              />
            </div>
          </form>
        </div>
      </div>

      <section id="map" className="mb-10 mt-22.5 text-center">
        <h2 className="mb-7 text-2xl font-semibold text-accent-green">
          {CONTACT_FORM_COPY.mapHeading}
        </h2>

        <div className="flex w-full justify-center">
          <div className="w-23/25 max-w-275 overflow-hidden rounded-xl border border-border-light shadow">
            <iframe
              title={CONTACT_FORM_MAP.iframeTitle}
              src={CONTACT_FORM_MAP.embedUrl}
              className="h-75 w-full border-0 sm:h-95 md:h-120"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="border-t border-pale-gray bg-white py-5 text-center">
              <CTAButtonV2
                text={CONTACT_FORM_COPY.directionsButton}
                variant="orange"
                iconSrc="/icons/location.svg"
                onClick={() =>
                  window.open(
                    CONTACT_FORM_MAP.directionsUrl,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              />
            </div>
          </div>
        </div>
      </section>

      <ScenicFooterBlock />
      {showSuccessModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 px-4 backdrop-blur-sm">
          <div className={CONTACT_FORM_LAYOUT_CLASSES.successModal}>
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="absolute right-4 top-4 text-xl text-gray-400 transition hover:text-[var(--brand-orange)]"
            >
              ✕
            </button>

            <div className="mb-5 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--gradient-cream)_0%,var(--gradient-cream-light)_50%,var(--gradient-mint)_100%)] shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-black"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            <h3 className="mb-3 text-xl font-semibold">
              {CONTACT_FORM_COPY.successTitle}
            </h3>

            <p className="mb-6 text-sm leading-relaxed text-gray-600">
              {CONTACT_FORM_COPY.successBody}
            </p>

            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="rounded-lg bg-[var(--brand-orange)] px-6 py-2 font-medium !text-white transition hover:bg-[var(--brand-orange-200)]"
            >
              {CONTACT_FORM_COPY.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
