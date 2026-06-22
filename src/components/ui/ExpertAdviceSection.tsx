"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { Check, ChevronDown, CircleArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Controller,
  useForm,
  type ControllerRenderProps,
} from "react-hook-form";

import CloseButton from "@/components/common/CloseButton";
import { CommonInput } from "@/components/common/CommonInput";
import CTAButton from "@/components/common/CTAButton";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import { FormValidationTooltip } from "@/components/common/FormValidationTooltip";
import MobileWave from "@/components/common/mobileWave";
import styles from "./styles/ExpertAdviceSection.module.scss";

import {
  EXPERT_ADVICE_CHAR_WARNING_DURATION_MS,
  EXPERT_ADVICE_COMMON_INPUT_CLASS,
  EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS,
  EXPERT_ADVICE_FIELD_LINK_CLASS,
  EXPERT_ADVICE_FORM_IDS,
  EXPERT_ADVICE_LINKS,
  EXPERT_ADVICE_MESSAGES,
  EXPERT_ADVICE_SELECT_MIN_WIDTHS,
  EXPERT_ADVICE_STATUS_AUTO_HIDE_MS,
  EXPERT_ADVICE_STATUS_ERROR_CLASS,
  EXPERT_ADVICE_STATUS_MESSAGES,
  getExpertAdviceSelectOptionClass,
  scrollToExpertAdviceField,
} from "@/constants/expertAdvice";
import {
  EXPERT_ADVICE_COPY,
  EXPERT_ADVICE_HELP_CARDS,
  EXPERT_ADVICE_IMAGES,
} from "@/data/expertAdviceData";
import { createExpertAdviceRequest } from "@/lib/api/expertAdvice";
import {
  EXPERIENCE_LEVEL_OPTIONS,
  GROUP_SIZE_OPTIONS,
  PRIORITY_OPTIONS,
  TRIP_TYPE_OPTIONS,
} from "@/lib/constants/expertAdviceOptions";
import { cn } from "@/lib/utils";
import {
  ExpertAdviceFormDefaultValues,
  expertAdviceSchema,
  processExpertAdviceNameInput,
  validateExpertAdviceFormSequentially,
  type ExpertAdviceFormData,
} from "@/schemas/expertAdviceSchema";
import { CloseButtonVariant } from "@/types/closeButton";

export default function ExpertAdviceSection() {
  const params = useParams();
  const locale =
    (typeof params?.locale === "string"
      ? params.locale
      : Array.isArray(params?.locale)
        ? params.locale[0]
        : params?.locale) || "en";

  const formRef = useRef<HTMLFormElement>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [apiError, setApiError] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const [charWarning, setCharWarning] = useState<string | null>(null);
  const charWarningTimer = useRef<NodeJS.Timeout | null>(null);
  const flashWarning = (field: "name" | "phone") => {
    if (charWarningTimer.current) clearTimeout(charWarningTimer.current);
    setCharWarning(field);
    charWarningTimer.current = setTimeout(
      () => setCharWarning(null),
      EXPERT_ADVICE_CHAR_WARNING_DURATION_MS
    );
  };

  const getExpertAdviceFieldTooltip = (
    field: "name" | "phone",
    fieldError?: string
  ) => {
    if (fieldError) return fieldError;
    if (charWarning === field) {
      return field === "name"
        ? EXPERT_ADVICE_MESSAGES.lettersOnly
        : EXPERT_ADVICE_MESSAGES.numbersOnly;
    }
    return undefined;
  };

  const [countryCode, setCountryCode] = useState<string>("+1");

  const {
    control,
    handleSubmit,
    reset,
    trigger,
    setError,
    clearErrors,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ExpertAdviceFormData>({
    resolver: zodResolver(expertAdviceSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: ExpertAdviceFormDefaultValues,
  });

  const handleExpertAdviceNameChange = (
    raw: string,
    onChange: (value: string) => void
  ) => {
    const { value, hadInvalidChars } = processExpertAdviceNameInput(raw);
    if (hadInvalidChars) flashWarning("name");
    onChange(value);
    clearErrors("name");
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApiError(false);

    const result = await validateExpertAdviceFormSequentially(
      trigger,
      getValues,
      setError,
      clearErrors
    );
    if (!result.isValid) {
      scrollToExpertAdviceField(result.field);
      return;
    }

    void handleSubmit(onSubmit)();
  };

  const onSubmit = async (data: ExpertAdviceFormData) => {
    setApiError(false);
    setSuccess(false);

    const payload = {
      groupSize: data.groupSize,
      tripType: data.tripType,
      sxsExperience: data.experienceLevel,
      priority: data.priority,
      name: data.name,
      email: data.email,
      smsConsent: data.smsConsent,
      privacyConsent: data.privacyConsent,
      ...(data.phone ? { phone: `${countryCode}${data.phone}` } : {}),
    };

    try {
      await createExpertAdviceRequest(payload);
      setSuccess(true);
      setShowSuccessModal(true);
      reset();
      setCountryCode("+1");
    } catch (error) {
      if (isAxiosError(error)) {
        setApiError(true);
      }
    }
  };
  useEffect(() => {
    if (success || apiError) {
      const timer = setTimeout(() => {
        setSuccess(false);
        setApiError(false);
      }, EXPERT_ADVICE_STATUS_AUTO_HIDE_MS);

      return () => clearTimeout(timer);
    }
  }, [success, apiError]);

  return (
    <section>
      {/* ====================== TOP SECTION ====================== */}
      <div className="hidden md:block">
        <div
          className={cn(
            styles.desktopBg,
            "pl-90 relative py-10 lg:py-30 my-auto"
          )}
        >
          <div
            className={cn(
              styles.desktopCard,
              "relative w-9/10 mx-auto max-[2400px]:mr-24",
              styles.desktopCardShell
            )}
          >
            <div className={styles.polkaDotPattern} />

            <div className="relative px-4 md:px-10 lg:px-10 flex flex-col lg:flex-row gap-6 lg:gap-20 items-center justify-center">
              <div
                className={cn(
                  "text-white w-full lg:flex-1 lg:min-w-0 flex flex-col mt-2",
                  styles.desktopContentColumn
                )}
              >
                <h2 className="text-3xl font-semibold flex items-center gap-3">
                  <Image
                    src={EXPERT_ADVICE_IMAGES.customerSupportGif}
                    alt="Customer Support"
                    width={40}
                    height={40}
                    unoptimized
                  />
                  {EXPERT_ADVICE_COPY.sectionTitle}
                </h2>

                <p className="text-base mb-4 opacity-90">
                  {EXPERT_ADVICE_COPY.sectionSubtitle}
                </p>

                {/* ====================== FORM ====================== */}
                <form
                  ref={formRef}
                  noValidate
                  onSubmit={handleFormSubmit}
                  id={EXPERT_ADVICE_FORM_IDS.desktop}
                  className={cn(
                    styles.desktopForm,
                    "space-y-4 p-5 rounded-md font-normal overflow-visible"
                  )}
                >
                  {/* Line 1 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>{EXPERT_ADVICE_COPY.form.groupPrefix}</span>

                    <Controller
                      name="groupSize"
                      control={control}
                      render={({ field }) => (
                        <div className="relative overflow-visible">
                          <SelectBox
                            options={GROUP_SIZE_OPTIONS}
                            minWidth={
                              EXPERT_ADVICE_SELECT_MIN_WIDTHS.groupSize.desktop
                            }
                            value={field.value}
                            hasError={Boolean(errors.groupSize)}
                            onChange={(value) => {
                              field.onChange(value);
                              clearErrors("groupSize");
                            }}
                          />
                          {errors.groupSize?.message && (
                            <FormValidationTooltip
                              message={errors.groupSize?.message}
                            />
                          )}
                        </div>
                      )}
                    />

                    <span>{EXPERT_ADVICE_COPY.form.groupSuffixDesktop}</span>

                    <Controller
                      name="tripType"
                      control={control}
                      render={({ field }) => (
                        <div className="relative inline-block">
                          <SelectBox
                            options={TRIP_TYPE_OPTIONS}
                            minWidth={
                              EXPERT_ADVICE_SELECT_MIN_WIDTHS.tripType.desktop
                            }
                            value={field.value}
                            hasError={Boolean(errors.tripType)}
                            onChange={(value) => {
                              field.onChange(value);
                              clearErrors("tripType");
                            }}
                          />
                          {errors.tripType?.message && (
                            <FormValidationTooltip
                              message={errors.tripType?.message}
                            />
                          )}
                        </div>
                      )}
                    />
                  </div>

                  {/* Line 2 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>
                      {EXPERT_ADVICE_COPY.form.experiencePrefixDesktop}
                    </span>

                    <Controller
                      name="experienceLevel"
                      control={control}
                      render={({ field }) => (
                        <div className="relative inline-block">
                          <SelectBox
                            options={EXPERIENCE_LEVEL_OPTIONS}
                            minWidth={
                              EXPERT_ADVICE_SELECT_MIN_WIDTHS.experienceLevel
                                .desktop
                            }
                            value={field.value}
                            hasError={Boolean(errors.experienceLevel)}
                            onChange={(value) => {
                              field.onChange(value);
                              clearErrors("experienceLevel");
                            }}
                          />
                          {errors.experienceLevel?.message && (
                            <FormValidationTooltip
                              message={errors.experienceLevel?.message}
                            />
                          )}
                        </div>
                      )}
                    />
                  </div>

                  {/* Line 3 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>{EXPERT_ADVICE_COPY.form.priorityPrefix}</span>

                    <Controller
                      name="priority"
                      control={control}
                      render={({ field }) => (
                        <div className="relative inline-block">
                          <SelectBox
                            options={PRIORITY_OPTIONS}
                            minWidth={
                              EXPERT_ADVICE_SELECT_MIN_WIDTHS.priority.desktop
                            }
                            value={field.value}
                            hasError={Boolean(errors.priority)}
                            onChange={(value) => {
                              field.onChange(value);
                              clearErrors("priority");
                            }}
                          />
                          {errors.priority?.message && (
                            <FormValidationTooltip
                              message={errors.priority?.message}
                            />
                          )}
                        </div>
                      )}
                    />
                  </div>

                  {/* Line 4 */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span>{EXPERT_ADVICE_COPY.form.namePrefix}</span>

                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => {
                        const nameTooltip = getExpertAdviceFieldTooltip(
                          "name",
                          errors.name?.message
                        );
                        return (
                          <ExpertAdviceInlineInput
                            field={field}
                            aria-invalid={Boolean(errors.name)}
                            className={cn(
                              styles.desktopNameField,
                              errors.name
                                ? EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS
                                : "border-white/50"
                            )}
                            tooltip={nameTooltip}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              handleExpertAdviceNameChange(
                                e.currentTarget.value,
                                field.onChange
                              );
                            }}
                          />
                        );
                      }}
                    />
                  </div>

                  {/* Line 5 */}
                  <div className="flex flex-col gap-3 w-full">
                    <div className="flex items-center gap-3 w-full">
                      <span className="shrink-0">
                        {EXPERT_ADVICE_COPY.form.contactPrefix}
                      </span>

                      <Controller
                        name="email"
                        control={control}
                        render={({ field }) => (
                          <ExpertAdviceInlineInput
                            field={field}
                            containerClassName="relative flex-1 min-w-0"
                            type="email"
                            placeholder={
                              EXPERT_ADVICE_COPY.form.emailPlaceholder
                            }
                            aria-invalid={Boolean(errors.email)}
                            className={cn(
                              "w-full placeholder-white/50",
                              styles.desktopEmailField,
                              errors.email
                                ? EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS
                                : "border-white/50"
                            )}
                            tooltip={errors.email?.message}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              field.onChange(e.target.value);
                              clearErrors("email");
                            }}
                          />
                        )}
                      />
                    </div>

                    <div className="flex items-center gap-3 w-full">
                      <span className="shrink-0">
                        {EXPERT_ADVICE_COPY.form.contactOr}
                      </span>

                      <Controller
                        name="phone"
                        control={control}
                        render={({ field: { ref, ...field } }) => {
                          const phoneTooltip = getExpertAdviceFieldTooltip(
                            "phone",
                            errors.phone?.message
                          );
                          return (
                            <div className="relative flex-1 min-w-0">
                              <PhoneInput
                                {...field}
                                ref={ref}
                                label="Phone"
                                labelClassName="hidden"
                                countryCode={countryCode}
                                onCountryCodeChange={setCountryCode}
                                formGroupClassName="relative w-full"
                                inputWrapperClassName={cn(
                                  styles.expertAdvicePhoneWrapperDesktop,
                                  "flex items-center border-b border-x-0 border-t-0 rounded-none bg-transparent shadow-none !h-auto !bg-transparent",
                                  errors.phone
                                    ? EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS
                                    : "border-white/50"
                                )}
                                hideChevron
                                countryWrapperClassName={cn(
                                  "relative shrink-0 h-auto",
                                  styles.expertAdvicePhoneCountry
                                )}
                                countrySelectClassName={cn(
                                  styles.phoneCountryButton,
                                  "!h-auto !w-auto !min-w-0 !border-0 !rounded-none !bg-transparent !pr-0"
                                )}
                                countryTextClassName="text-white !text-[length:inherit]"
                                inputClassName={cn(
                                  EXPERT_ADVICE_COMMON_INPUT_CLASS,
                                  styles.phoneNumberInput,
                                  "w-full !border-0 placeholder-white/50"
                                )}
                                placeholder={
                                  EXPERT_ADVICE_COPY.form.phonePlaceholder
                                }
                                aria-invalid={Boolean(errors.phone)}
                                onChange={(
                                  e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                  const value = e.currentTarget.value;
                                  field.onChange(value);
                                  clearErrors("phone");
                                }}
                              />
                              {phoneTooltip && (
                                <FormValidationTooltip message={phoneTooltip} />
                              )}
                            </div>
                          );
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2.5 text-xs font-light text-white leading-snug">
                    {/* Checkbox 1 */}
                    <Controller
                      name="smsConsent"
                      control={control}
                      render={({ field }) => (
                        <div className="relative w-full">
                          <label className="flex gap-2 items-start text-[8px] ">
                            <input
                              type="checkbox"
                              checked={field.value}
                              onChange={(e) => {
                                field.onChange(e.target.checked);
                                clearErrors("smsConsent");
                              }}
                              className="mt-0.5 accent-white w-3 h-3 shrink-0"
                            />
                            <span>{EXPERT_ADVICE_COPY.smsConsent}</span>
                          </label>
                          {errors.smsConsent?.message && (
                            <FormValidationTooltip
                              message={errors.smsConsent?.message}
                            />
                          )}
                        </div>
                      )}
                    />

                    {/* Checkbox 2 */}
                    <Controller
                      name="privacyConsent"
                      control={control}
                      render={({ field }) => (
                        <div className="relative w-full">
                          <label className="flex gap-2 items-start text-white leading-[1.3]">
                            <input
                              type="checkbox"
                              checked={field.value}
                              onChange={(e) => {
                                field.onChange(e.target.checked);
                                clearErrors("privacyConsent");
                              }}
                              className="mt-0.5 accent-white w-3 h-3 shrink-0"
                            />

                            <span className="block text-[8px]">
                              {EXPERT_ADVICE_COPY.privacyConsentPrefix}{" "}
                              <Link
                                href={EXPERT_ADVICE_LINKS.privacyPolicy}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={EXPERT_ADVICE_FIELD_LINK_CLASS}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {EXPERT_ADVICE_COPY.privacyPolicyLabel}
                                <span aria-hidden className="text-[10px]">
                                  ↗
                                </span>
                              </Link>{" "}
                              {EXPERT_ADVICE_COPY.privacyConsentSeparator}{" "}
                              <Link
                                href={EXPERT_ADVICE_LINKS.termsConditions}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={EXPERT_ADVICE_FIELD_LINK_CLASS}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {EXPERT_ADVICE_COPY.termsConditionsLabel}
                                <span aria-hidden className="text-[10px]">
                                  ↗
                                </span>
                              </Link>
                            </span>
                          </label>
                          {errors.privacyConsent?.message && (
                            <FormValidationTooltip
                              message={errors.privacyConsent?.message}
                            />
                          )}
                        </div>
                      )}
                    />
                  </div>
                </form>

                <div className="flex items-center gap-3 mt-4 mb-4">
                  <CTAButton
                    type="submit"
                    form="expert-advice-form"
                    disabled={isSubmitting}
                    text={isSubmitting ? "Submitting..." : "Get in Touch"}
                    isMobile={false}
                    bgColor="#FFFFFF"
                    textColor="#494745"
                    showAnimation
                  />

                  <p
                    className={cn(
                      "text-sm font-normal italic transition-all duration-500",
                      apiError
                        ? `text-sm ${EXPERT_ADVICE_STATUS_ERROR_CLASS}`
                        : "text-white"
                    )}
                  >
                    {apiError
                      ? EXPERT_ADVICE_STATUS_MESSAGES.apiError
                      : EXPERT_ADVICE_STATUS_MESSAGES.default}
                  </p>
                </div>
              </div>
              <div
                className={cn(
                  "hidden lg:block relative",
                  styles.desktopCtaImage
                )}
              >
                <Image
                  src={EXPERT_ADVICE_IMAGES.callToActionDesktop}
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
          className={cn("absolute inset-x-0 -top-50", styles.mobileBackground)}
          style={{
            backgroundImage: `url('${EXPERT_ADVICE_IMAGES.mobileBackground}')`,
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
            <div className={cn(styles.mobileCard, "relative z-10 pt-8")}>
              <div className={styles.polkaDotPattern} />
              <div className="relative p-1 pb-20 text-white">
                {/* Header only */}
                <div className="text-center">
                  <div className="flex justify-center pt-4 mb-2">
                    <Image
                      src={EXPERT_ADVICE_IMAGES.customerSupportGif}
                      alt="Customer Support"
                      width={60}
                      height={60}
                      unoptimized
                    />
                  </div>

                  <h2 className="text-3xl font-semibold">
                    {EXPERT_ADVICE_COPY.sectionTitle}
                  </h2>

                  <p className="text-base mt-2 mb-4">
                    {EXPERT_ADVICE_COPY.sectionSubtitleMobile.line1} <br />
                    {EXPERT_ADVICE_COPY.sectionSubtitleMobile.line2}
                  </p>
                </div>

                <form
                  ref={formRef}
                  noValidate
                  onSubmit={handleFormSubmit}
                  id={EXPERT_ADVICE_FORM_IDS.mobile}
                  className="space-y-4 w-full px-8 py-8 font-normal text-lg overflow-visible text-white bg-(--accent-warm-brown)"
                >
                  {/* Line 1 */}
                  <div
                    className="flex flex-wrap items-center gap-2 leading-tight"
                    data-expert-advice-field="groupSize"
                  >
                    <span>{EXPERT_ADVICE_COPY.form.groupPrefix}</span>

                    <Controller
                      name="groupSize"
                      control={control}
                      render={({ field }) => (
                        <div className="relative inline-block">
                          <SelectBox
                            options={GROUP_SIZE_OPTIONS}
                            minWidth={
                              EXPERT_ADVICE_SELECT_MIN_WIDTHS.groupSize.mobile
                            }
                            value={field.value}
                            hasError={Boolean(errors.groupSize)}
                            onChange={(value) => {
                              field.onChange(value);
                              clearErrors("groupSize");
                            }}
                          />
                          {errors.groupSize?.message && (
                            <FormValidationTooltip
                              message={errors.groupSize?.message}
                            />
                          )}
                        </div>
                      )}
                    />

                    <span>{EXPERT_ADVICE_COPY.form.groupSuffixMobile}</span>
                  </div>

                  {/* Trip type */}
                  <div
                    className="flex flex-wrap items-center gap-2 leading-tight mt-4"
                    data-expert-advice-field="tripType"
                  >
                    <span>{EXPERT_ADVICE_COPY.form.tripTypePrefix}</span>

                    <Controller
                      name="tripType"
                      control={control}
                      render={({ field }) => (
                        <div className="relative inline-block">
                          <SelectBox
                            options={TRIP_TYPE_OPTIONS}
                            minWidth={
                              EXPERT_ADVICE_SELECT_MIN_WIDTHS.tripType.mobile
                            }
                            value={field.value}
                            hasError={Boolean(errors.tripType)}
                            onChange={(value) => {
                              field.onChange(value);
                              clearErrors("tripType");
                            }}
                          />
                          {errors.tripType?.message && (
                            <FormValidationTooltip
                              message={errors.tripType?.message}
                            />
                          )}
                        </div>
                      )}
                    />
                  </div>

                  {/* Line 2 */}
                  <div
                    className="flex flex-col gap-1 leading-tight"
                    data-expert-advice-field="experienceLevel"
                  >
                    <span>
                      {EXPERT_ADVICE_COPY.form.experiencePrefixMobileLine1}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="whitespace-nowrap">
                        {EXPERT_ADVICE_COPY.form.experiencePrefixMobileLine2}
                      </span>

                      <Controller
                        name="experienceLevel"
                        control={control}
                        render={({ field }) => (
                          <div className="relative inline-block">
                            <SelectBox
                              options={EXPERIENCE_LEVEL_OPTIONS}
                              minWidth={
                                EXPERT_ADVICE_SELECT_MIN_WIDTHS.experienceLevel
                                  .mobile
                              }
                              value={field.value}
                              hasError={Boolean(errors.experienceLevel)}
                              onChange={(value) => {
                                field.onChange(value);
                                clearErrors("experienceLevel");
                              }}
                            />
                            {errors.experienceLevel?.message && (
                              <FormValidationTooltip
                                message={errors.experienceLevel?.message}
                              />
                            )}
                          </div>
                        )}
                      />
                    </div>
                  </div>

                  {/* Line 3 */}
                  <div
                    className="flex flex-wrap items-center gap-2 leading-tight"
                    data-expert-advice-field="priority"
                  >
                    <span>{EXPERT_ADVICE_COPY.form.priorityPrefix}</span>

                    <Controller
                      name="priority"
                      control={control}
                      render={({ field }) => (
                        <div className="relative inline-block">
                          <SelectBox
                            options={PRIORITY_OPTIONS}
                            minWidth={
                              EXPERT_ADVICE_SELECT_MIN_WIDTHS.priority.mobile
                            }
                            value={field.value}
                            hasError={Boolean(errors.priority)}
                            onChange={(value) => {
                              field.onChange(value);
                              clearErrors("priority");
                            }}
                          />
                          {errors.priority?.message && (
                            <FormValidationTooltip
                              message={errors.priority?.message}
                            />
                          )}
                        </div>
                      )}
                    />
                  </div>
                  {/* Line 4 */}
                  <div
                    className="flex items-center gap-2 leading-tight"
                    data-expert-advice-field="name"
                  >
                    <span className="whitespace-nowrap">
                      {EXPERT_ADVICE_COPY.form.namePrefix}
                    </span>

                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => {
                        const nameTooltip = getExpertAdviceFieldTooltip(
                          "name",
                          errors.name?.message
                        );
                        return (
                          <ExpertAdviceInlineInput
                            field={field}
                            containerClassName="relative flex-1 min-w-35"
                            aria-invalid={Boolean(errors.name)}
                            className={cn(
                              "w-full py-0.5",
                              errors.name
                                ? EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS
                                : "border-white"
                            )}
                            tooltip={nameTooltip}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              handleExpertAdviceNameChange(
                                e.currentTarget.value,
                                field.onChange
                              );
                            }}
                          />
                        );
                      }}
                    />
                  </div>

                  {/* Line 5 */}
                  <div className="flex flex-col gap-2 leading-tight w-full">
                    <span>{EXPERT_ADVICE_COPY.form.contactPrefix}</span>

                    <div className="w-full" data-expert-advice-field="email">
                      <Controller
                        name="email"
                        control={control}
                        render={({ field }) => (
                          <ExpertAdviceInlineInput
                            field={field}
                            containerClassName="relative w-full"
                            type="email"
                            placeholder={
                              EXPERT_ADVICE_COPY.form.emailPlaceholder
                            }
                            aria-invalid={Boolean(errors.email)}
                            className={cn(
                              "w-full placeholder-white/50",
                              errors.email
                                ? EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS
                                : "border-white"
                            )}
                            tooltip={errors.email?.message}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              field.onChange(e.target.value);
                              clearErrors("email");
                            }}
                          />
                        )}
                      />
                    </div>

                    <span>{EXPERT_ADVICE_COPY.form.contactOr}</span>

                    <div className="w-full" data-expert-advice-field="phone">
                      <Controller
                        name="phone"
                        control={control}
                        render={({ field: { ref, ...field } }) => {
                          const phoneTooltip = getExpertAdviceFieldTooltip(
                            "phone",
                            errors.phone?.message
                          );
                          return (
                            <div className="relative w-full">
                              <PhoneInput
                                {...field}
                                ref={ref}
                                label="Phone"
                                labelClassName="hidden"
                                countryCode={countryCode}
                                onCountryCodeChange={setCountryCode}
                                formGroupClassName="relative w-full"
                                inputWrapperClassName={cn(
                                  styles.expertAdvicePhoneWrapperMobile,
                                  "flex items-center gap-2 border-b border-x-0 border-t-0 rounded-none bg-transparent shadow-none !h-auto !bg-transparent",
                                  errors.phone
                                    ? EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS
                                    : "border-white"
                                )}
                                hideChevron
                                countryWrapperClassName={cn(
                                  "relative shrink-0 h-auto",
                                  styles.expertAdvicePhoneCountryMobile
                                )}
                                countrySelectClassName={cn(
                                  styles.phoneCountryButtonMobile,
                                  "!h-auto !w-auto !min-w-0 !border-0 !rounded-none !bg-transparent !pr-1"
                                )}
                                countryTextClassName="text-white !text-[length:inherit] truncate"
                                inputClassName={cn(
                                  EXPERT_ADVICE_COMMON_INPUT_CLASS,
                                  styles.phoneNumberInput,
                                  "w-full !border-0 placeholder-white/50"
                                )}
                                placeholder={
                                  EXPERT_ADVICE_COPY.form.phonePlaceholder
                                }
                                aria-invalid={Boolean(errors.phone)}
                                onChange={(
                                  e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                  const value = e.currentTarget.value;
                                  field.onChange(value);
                                  clearErrors("phone");
                                }}
                              />
                              {phoneTooltip && (
                                <FormValidationTooltip message={phoneTooltip} />
                              )}
                            </div>
                          );
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-4 text-xs font-light text-white leading-snug accent-(--bronze)">
                    {/* SMS Consent */}
                    <Controller
                      name="smsConsent"
                      control={control}
                      render={({ field }) => (
                        <div
                          className="relative w-full"
                          data-expert-advice-field="smsConsent"
                        >
                          <label className="flex gap-2 items-start text-[9px] ">
                            <input
                              type="checkbox"
                              checked={field.value}
                              onChange={(e) => {
                                field.onChange(e.target.checked);
                                clearErrors("smsConsent");
                              }}
                              className="mt-1 w-3 h-3"
                            />
                            <span>{EXPERT_ADVICE_COPY.smsConsent}</span>
                          </label>
                          {errors.smsConsent?.message && (
                            <FormValidationTooltip
                              message={errors.smsConsent?.message}
                            />
                          )}
                        </div>
                      )}
                    />

                    {/* Privacy */}
                    <Controller
                      name="privacyConsent"
                      control={control}
                      render={({ field }) => (
                        <div
                          className="relative w-full"
                          data-expert-advice-field="privacyConsent"
                        >
                          <label className="flex gap-2 items-center text-[9px]">
                            <div>
                              <input
                                type="checkbox"
                                checked={field.value}
                                onChange={(e) => {
                                  field.onChange(e.target.checked);
                                  clearErrors("privacyConsent");
                                }}
                                className="mt-1 w-3 h-3"
                              />
                            </div>
                            <div className="block mt-0.2">
                              {EXPERT_ADVICE_COPY.privacyConsentPrefix}{" "}
                              <Link
                                href={EXPERT_ADVICE_LINKS.privacyPolicy}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={EXPERT_ADVICE_FIELD_LINK_CLASS}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {EXPERT_ADVICE_COPY.privacyPolicyLabel}
                                <span aria-hidden className="text-[10px]">
                                  ↗
                                </span>
                              </Link>{" "}
                              {EXPERT_ADVICE_COPY.privacyConsentSeparator}{" "}
                              <Link
                                href={EXPERT_ADVICE_LINKS.termsConditions}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={EXPERT_ADVICE_FIELD_LINK_CLASS}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {EXPERT_ADVICE_COPY.termsConditionsLabel}
                                <span aria-hidden className="text-[10px]">
                                  ↗
                                </span>
                              </Link>
                            </div>
                          </label>
                          {errors.privacyConsent?.message && (
                            <FormValidationTooltip
                              message={errors.privacyConsent?.message}
                            />
                          )}
                        </div>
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
                    showAnimation
                    className="text-base"
                  />
                  <p
                    className={cn(
                      "text-sm font-normal italic transition-all duration-500",
                      apiError
                        ? `text-xs ${EXPERT_ADVICE_STATUS_ERROR_CLASS}`
                        : "text-white"
                    )}
                  >
                    {apiError
                      ? EXPERT_ADVICE_STATUS_MESSAGES.apiError
                      : EXPERT_ADVICE_STATUS_MESSAGES.default}
                  </p>
                </div>

                <div className="relative w-full mt-6 rounded-lg overflow-hidden aspect-[343/223]">
                  <Image
                    src={EXPERT_ADVICE_IMAGES.callToActionMobile}
                    alt="call-to-action"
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
      <div
        className={cn("relative px-10 mx-auto text-center", styles.helpCenter)}
      >
        <div className="mb-14">
          <h3 className="text-2xl font-semibold text-gray-700">
            {EXPERT_ADVICE_COPY.helpCenterTitle}
          </h3>
        </div>
        <div className="flex flex-wrap justify-center gap-15 mb-8">
          {EXPERT_ADVICE_HELP_CARDS.map((card, i) => (
            <HelpCard key={i} {...card} locale={locale} />
          ))}
        </div>

        <Link href={EXPERT_ADVICE_LINKS.faqs} className="mt-8 inline-block">
          <CTAButton
            text={EXPERT_ADVICE_COPY.viewAllFaqs}
            isMobile={false}
            showAnimation
          />
        </Link>
      </div>

      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="relative bg-(--accent-warm-brown) text-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fadeIn">
            <CloseButton
              variant={CloseButtonVariant.Default}
              iconClassName="hover:text-(--brand-orange) size-5"
              onClick={() => setShowSuccessModal(false)}
            />

            {/* Icon */}
            <div className="flex justify-center mt-6 mb-4">
              <div
                className={cn(
                  "bg-white rounded-full w-16 h-16 flex items-center justify-center text-3xl shadow-md",
                  styles.successModalIcon
                )}
              >
                <Check className="size-8" />
              </div>
            </div>

            {/* Heading */}
            <h3 className="text-2xl font-semibold mb-3">
              {EXPERT_ADVICE_COPY.successModal.title}
            </h3>

            {/* Message */}
            <p className="text-sm opacity-90 mb-6 leading-relaxed">
              {EXPERT_ADVICE_COPY.successModal.message}
            </p>

            {/* CTA */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="bg-(--accent-orange) font-semibold px-6 py-2 rounded-lg transition"
            >
              {EXPERT_ADVICE_COPY.successModal.close}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ====================== FORM FIELDS ====================== */

type ExpertAdviceInlineInputProps = {
  field: ControllerRenderProps<ExpertAdviceFormData, "name" | "email">;
  tooltip?: string;
  containerClassName?: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
} & Omit<React.ComponentProps<typeof CommonInput>, "onChange">;

function ExpertAdviceInlineInput({
  field,
  tooltip,
  containerClassName = "relative inline-block",
  className,
  onChange,
  ...props
}: ExpertAdviceInlineInputProps) {
  return (
    <div className={containerClassName}>
      <CommonInput
        {...field}
        {...props}
        containerClassName="contents"
        className={cn(EXPERT_ADVICE_COMMON_INPUT_CLASS, className)}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          onChange?.(e);
        }}
      />
      {tooltip && <FormValidationTooltip message={tooltip} />}
    </div>
  );
}

/* ====================== SELECT BOX ====================== */

function SelectBox({
  options,
  minWidth,
  value,
  onChange,
  hasError = false,
}: {
  options: string[];
  minWidth: string;
  value: string;
  onChange: (val: string) => void;
  hasError?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative inline-block overflow-visible"
      style={{ minWidth }}
    >
      <select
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
        className={cn(
          "border-b text-white text-sm flex items-center justify-between px-1 cursor-pointer",
          hasError ? EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS : "border-white"
        )}
      >
        <span>{value || "\u00A0"}</span>
        <ChevronDown
          className={cn(
            "size-3 shrink-0 text-white transition-transform",
            open && "rotate-180"
          )}
          strokeWidth={2}
        />
      </div>

      {open && (
        <div className="absolute z-50 mt-1 bg-white rounded-2xl shadow-xl py-2 min-w-full">
          {options.map((opt, idx) => (
            <div
              key={opt}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onChange(opt);
                setOpen(false);
              }}
              className={getExpertAdviceSelectOptionClass(
                value === opt,
                idx === 0,
                idx === options.length - 1
              )}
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
    <div
      className={cn(
        "relative bg-white rounded-lg shadow-sm px-4 py-2 pt-10 text-left border border-gray-100 hover:shadow-md transition flex flex-col justify-between",
        styles.helpCard
      )}
    >
      <div className="absolute -top-4 -left-5 bg-(--brand-black) rounded-t-sm rounded-bl-sm p-2">
        <Image src={icon} alt={title} width={32} height={32} />
      </div>

      <h4 className="text-md text-(--accent-green) mb-4 mt-4">{title}</h4>
      <Link
        href={href}
        className=" mt-2 text-(--accent-green) font-bold text-sm underline inline-flex items-center"
        {...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        <span className="mr-1">{linkText}</span>

        <CircleArrowRight className="size-4" />
      </Link>
    </div>
  );
}
