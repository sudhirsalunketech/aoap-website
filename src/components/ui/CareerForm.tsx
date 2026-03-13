"use client";

import CTAButton from "@/components/common/CTAButton";
import { useMobile } from "@/hooks/useMobile";
import { submitCareerApplication } from "@/lib/api/careerApplication";
import { COUNTRIES } from "@/lib/constants/countryCode";
import { showToast } from "@/lib/toast";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  useForm,
} from "react-hook-form";
import {
  AREA_OF_EXPERTISE_OPTIONS,
  CAREER_LIMITS,
  CareerFormValues,
  getExpertiseLabel,
  // LOCATION_REGEX,
  validateCareerForm,
} from "../../schemas/careerFormSchema";
import styles from "@/components/ui/styles/careerform.module.scss";

// ─── Types ───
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

/** Capitalize the first letter of each word */
const toTitleCase = (str: string) =>
  str.replace(/(^|\s|-)\S/g, (c) => c.toUpperCase());

// ─── Main Component ───
export default function CareerForm() {
  const isMobile = useMobile();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Country code custom dropdown
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [selectWidth, setSelectWidth] = useState<number>(72);

  // Area of Expertise custom dropdown
  const [isExpertiseOpen, setIsExpertiseOpen] = useState(false);
  const [expertiseSearch, setExpertiseSearch] = useState<string | null>(null);
  const [expertiseHint, setExpertiseHint] = useState<string | null>(null);
  const expertiseDropdownRef = useRef<HTMLDivElement>(null);
  const expertiseInputRef = useRef<HTMLInputElement>(null);
  const expertiseHintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const expertiseOptions = AREA_OF_EXPERTISE_OPTIONS.filter(
    (opt) => opt.value !== ""
  );
  const expertiseSearchTerm = (expertiseSearch ?? "").trim().toLowerCase();
  const filteredExpertiseOptions = expertiseOptions.filter((opt) =>
    opt.label.toLowerCase().includes(expertiseSearchTerm)
  );

  useEffect(() => {
    if (measureRef.current) {
      const text = `${selectedCountry.code} (${selectedCountry.short})`;
      measureRef.current.textContent = text;
      setSelectWidth(measureRef.current.offsetWidth + 28);
    }
  }, [selectedCountry]);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(e.target as Node)
      ) {
        setIsCodeOpen(false);
      }
      if (
        expertiseDropdownRef.current &&
        !expertiseDropdownRef.current.contains(e.target as Node)
      ) {
        setIsExpertiseOpen(false);
        setExpertiseSearch(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<CareerFormValues>({
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      currentLocation: "",
      areaOfExpertise: "",
      totalWorkExperience: "",
      skills: "",
      resume: null,
      privacyConsent: false,
    },
  });

  const skillsValue = watch("skills") || "";
  const skillsLimit = CAREER_LIMITS.SKILLS_MAX;
  const resumeValue = watch("resume");

  /** Schema-based validation helper */
  const schemaRule = (fieldName: keyof CareerFormValues) => ({
    validate: (
      value: CareerFormValues[keyof CareerFormValues],
      formValues: CareerFormValues
    ) => {
      const allErrors = validateCareerForm({
        ...formValues,
        [fieldName]: value,
      });
      return allErrors[fieldName] || true;
    },
  });

  const onSubmit = async (data: CareerFormValues) => {
    setApiError(false);
    try {
      if (!data.resume) return;

      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        phoneCountryCode: selectedCountry.code,
        phoneNumber: data.phone.replace(/\D/g, ""),
        email: data.email,
        currentLocation: data.currentLocation,
        areaOfExpertise: getExpertiseLabel(data.areaOfExpertise),
        totalExperienceYears: Number(data.totalWorkExperience),
        skillsDescription: data.skills,
        privacyConsent: data.privacyConsent,
      };

      await submitCareerApplication(payload, data.resume);

      setShowSuccessModal(true);
      reset();
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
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
    if (apiError) {
      const timer = setTimeout(() => {
        setApiError(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [apiError]);

  useEffect(() => {
    if (!isExpertiseOpen) return;
    const timer = setTimeout(() => expertiseInputRef.current?.focus(), 0);
    return () => clearTimeout(timer);
  }, [isExpertiseOpen]);

  const showExpertiseHint = useCallback(() => {
    setExpertiseHint("Special characters are not allowed");
    if (expertiseHintTimer.current) clearTimeout(expertiseHintTimer.current);
    expertiseHintTimer.current = setTimeout(() => setExpertiseHint(null), 2000);
  }, []);

  // ─── File handling ───
  const handleFileSelect = useCallback(
    (file: File | null) => {
      if (!file) return;
      const ext = file.name.split(".").pop()?.toLowerCase();
      if (!ext || ext !== "pdf") {
        showToast.error("Invalid File", "Only PDF files are allowed.");
        return;
      }
      if (file.size > CAREER_LIMITS.RESUME_MAX_SIZE) {
        showToast.error("File Too Large", "File size must be 5 MB or less.");
        return;
      }
      setValue("resume", file, { shouldValidate: true });
    },
    [setValue]
  );

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
      }
    },
    [handleFileSelect]
  );

  const removeFile = useCallback(() => {
    setValue("resume", null, { shouldValidate: true });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [setValue]);

  return (
    <section className={styles.sectionWrapper}>
      {/* Single large glow circle behind the form */}
      <div className={styles.glowCircle} />

      <div className="relative z-10 py-16 md:py-20">
        {/* ─── Heading above form ─── */}
        <div className="max-w-3xl mx-auto px-4 text-center mb-4">
          <h2 className={styles.sectionHeading}>
            Don&apos;t See a Role That Fits?
          </h2>
          <p className={`${styles.sectionDescription} mt-3`}>
            At American Outdoor Adventure Park, we&apos;re always looking for
            passionate individuals who want to create unforgettable experiences
            and make a meaningful impact in outdoor adventure and hospitality.
            If you&apos;re excited about contributing to AOAP&apos;s growth and
            innovation, we&apos;d love to connect.
          </p>
        </div>

        {/* ─── Form Card ─── */}
        <div className="max-w-3xl mx-auto px-4">
          <div className={styles.formCard}>
            <h3 className={`${styles.formTitle} !mt-2`}>
              Share your details and resume
            </h3>

            <form
              ref={formRef}
              onSubmit={handleSubmit(onSubmit)}
              autoComplete="off"
              className="space-y-8"
            >
              {/* ─── CONTACT INFORMATION ─── */}
              <div className="space-y-4">
                <h4 className={styles["form-section-title"]}>
                  Contact Information
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    name="firstName"
                    label="First Name"
                    placeholder="Enter First Name"
                    required
                    rules={schemaRule("firstName")}
                    allowPattern={/[A-Za-z\s\-]/}
                    maxLength={CAREER_LIMITS.NAME_MAX}
                    casing="titlecase"
                  />
                  <FormInput
                    control={control}
                    name="lastName"
                    label="Last Name"
                    placeholder="Enter Last Name"
                    required
                    rules={schemaRule("lastName")}
                    allowPattern={/[A-Za-z\s\-]/}
                    maxLength={CAREER_LIMITS.NAME_MAX}
                    casing="titlecase"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Phone Number — custom dropdown */}
                  <div className="flex flex-col gap-1">
                    <label className={styles.label}>
                      Phone No. <span className={styles.red}>*</span>
                    </label>

                    <div
                      className={`${styles.phoneWrapper} ${errors.phone ? styles.phoneError : ""}`}
                    >
                      {/* Hidden measure span for auto-width */}
                      <span
                        ref={measureRef}
                        className={styles.measureSpan}
                        aria-hidden="true"
                      />

                      {/* Country Code Custom Dropdown */}
                      <div
                        ref={countryDropdownRef}
                        className={styles.countryDropdown}
                        style={{ width: selectWidth }}
                      >
                        <button
                          type="button"
                          className={styles.countryTrigger}
                          onClick={() => setIsCodeOpen((prev) => !prev)}
                          aria-expanded={isCodeOpen}
                          aria-haspopup="listbox"
                        >
                          <span className={styles.countryTriggerText}>
                            {selectedCountry.code} ({selectedCountry.short})
                          </span>
                          <span
                            className={`${styles.countryArrow} ${isCodeOpen ? styles.arrowOpen : ""}`}
                          >
                            <Image
                              src="/images/svg/BlackArrow-dropDown.svg"
                              alt=""
                              width={9}
                              height={9}
                            />
                          </span>
                        </button>

                        {isCodeOpen && (
                          <div className={styles.countryPanel} role="listbox">
                            {COUNTRIES.map((c) => {
                              const isSelected =
                                selectedCountry.code === c.code &&
                                selectedCountry.short === c.short;
                              return (
                                <button
                                  key={`${c.name}-${c.code}`}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setSelectedCountry(c);
                                    setIsCodeOpen(false);
                                  }}
                                  className={`${styles.countryOption} ${isSelected ? styles.countryOptionSelected : ""}`}
                                >
                                  <span className={styles.countryOptionCode}>
                                    {c.code} ({c.short})
                                  </span>
                                  <span className={styles.countryOptionName}>
                                    {c.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Phone Input */}
                      <Controller
                        name="phone"
                        control={control}
                        rules={schemaRule("phone")}
                        render={({ field }) => (
                          <input
                            {...field}
                            type="tel"
                            placeholder="(580) 762-7729"
                            autoComplete="off"
                            inputMode="numeric"
                            maxLength={CAREER_LIMITS.PHONE_MAX}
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
                                .slice(0, CAREER_LIMITS.PHONE_MAX);
                              field.onChange(value);
                            }}
                            className={styles.phoneInput}
                          />
                        )}
                      />
                    </div>

                    {errors.phone && (
                      <span className={styles.errorText}>
                        {errors.phone.message}
                      </span>
                    )}
                  </div>

                  {/* Email Address */}
                  <FormInput
                    control={control}
                    name="email"
                    label="Email Address"
                    placeholder="Enter Email Address"
                    type="email"
                    required
                    rules={schemaRule("email")}
                    allowPattern={/[A-Za-z0-9@._+\-']/}
                    hintMessage="Only English characters are allowed"
                    maxLength={CAREER_LIMITS.EMAIL_MAX}
                    casing="lowercase"
                  />
                </div>

                {/* Current Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    control={control}
                    name="currentLocation"
                    label="Current Location"
                    placeholder="Where do you live?"
                    required
                    rules={schemaRule("currentLocation")}
                    allowPattern={/[A-Za-z\s\-,.']/}
                    maxLength={CAREER_LIMITS.LOCATION_MAX}
                    casing="titlecase"
                  />
                </div>
              </div>

              {/* ─── WORK INFORMATION ─── */}
              <div className="space-y-4">
                <h4 className={styles["form-section-title"]}>
                  Work Information
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Area of Expertise - Custom Dropdown */}
                  <div className="flex flex-col gap-1">
                    <label className={styles.label}>
                      Area of Expertise <span className={styles.red}>*</span>
                    </label>
                    <Controller
                      name="areaOfExpertise"
                      control={control}
                      rules={schemaRule("areaOfExpertise")}
                      render={({ field }) => {
                        const selectedLabel =
                          AREA_OF_EXPERTISE_OPTIONS.find(
                            (opt) => opt.value === field.value
                          )?.label || "";
                        const expertiseInputValue =
                          expertiseSearch === null
                            ? selectedLabel
                            : expertiseSearch;
                        return (
                          <div
                            ref={expertiseDropdownRef}
                            className={styles.customSelectWrapper}
                          >
                            <div
                              className={`${styles.customSelectTrigger} ${errors.areaOfExpertise ? styles.inputError : ""}`}
                              onClick={() => {
                                if (!isExpertiseOpen) {
                                  setIsExpertiseOpen(true);
                                }
                              }}
                              role="combobox"
                              aria-expanded={isExpertiseOpen}
                              aria-haspopup="listbox"
                              aria-controls="expertise-options"
                            >
                              <input
                                ref={expertiseInputRef}
                                type="text"
                                value={expertiseInputValue}
                                onFocus={(e) => {
                                  setIsExpertiseOpen(true);
                                  if (
                                    expertiseSearch === null &&
                                    selectedLabel
                                  ) {
                                    e.currentTarget.setSelectionRange(
                                      e.currentTarget.value.length,
                                      e.currentTarget.value.length
                                    );
                                  }
                                }}
                                onChange={(e) => {
                                  if (!isExpertiseOpen)
                                    setIsExpertiseOpen(true);
                                  const cleaned = e.target.value.replace(
                                    /[^A-Za-z\s]/g,
                                    ""
                                  );
                                  if (cleaned !== e.target.value) {
                                    showExpertiseHint();
                                  }
                                  setExpertiseSearch(cleaned);
                                }}
                                onKeyDown={(e) => {
                                  if (
                                    e.key.length === 1 &&
                                    !/[A-Za-z\s]/.test(e.key) &&
                                    !e.ctrlKey &&
                                    !e.metaKey
                                  ) {
                                    e.preventDefault();
                                    showExpertiseHint();
                                    return;
                                  }
                                  if (e.key === "Escape") {
                                    setIsExpertiseOpen(false);
                                    setExpertiseSearch(null);
                                  }
                                }}
                                onPaste={(e) => {
                                  const pasted =
                                    e.clipboardData.getData("text");
                                  if (/[^A-Za-z\s]/.test(pasted)) {
                                    showExpertiseHint();
                                  }
                                }}
                                placeholder="Choose an area"
                                className={styles.customSelectInput}
                                aria-label="Search area of expertise"
                              />
                              <span
                                className={`${styles.customSelectArrow} ${isExpertiseOpen ? styles.arrowOpen : ""}`}
                              >
                                <Image
                                  src="/images/svg/BlackArrow-dropDown.svg"
                                  alt=""
                                  width={10}
                                  height={10}
                                />
                              </span>
                            </div>

                            {isExpertiseOpen && (
                              <div
                                id="expertise-options"
                                className={styles.customSelectPanel}
                                role="listbox"
                              >
                                {filteredExpertiseOptions.map((opt) => {
                                  const isSelected = field.value === opt.value;
                                  return (
                                    <button
                                      key={opt.value}
                                      type="button"
                                      role="option"
                                      aria-selected={isSelected}
                                      onClick={() => {
                                        field.onChange(opt.value);
                                        setIsExpertiseOpen(false);
                                        setExpertiseSearch(null);
                                      }}
                                      className={`${styles.customSelectOption} ${isSelected ? styles.customSelectOptionSelected : ""}`}
                                    >
                                      {opt.label}
                                    </button>
                                  );
                                })}
                                {filteredExpertiseOptions.length === 0 && (
                                  <div className="px-3 py-2 text-xs text-[#777]">
                                    No matching expertise found
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      }}
                    />
                    {errors.areaOfExpertise && (
                      <span className={styles.errorText}>
                        {errors.areaOfExpertise.message}
                      </span>
                    )}
                    {expertiseHint && !errors.areaOfExpertise && (
                      <span className="text-amber-600 text-xs mt-1 animate-pulse">
                        {expertiseHint}
                      </span>
                    )}
                  </div>

                  {/* Total Work Experience - number text field */}
                  <FormInput
                    control={control}
                    name="totalWorkExperience"
                    label="Total Work Experience"
                    placeholder="Choose no. of years"
                    type="number"
                    required
                    rules={schemaRule("totalWorkExperience")}
                    min={0}
                    max={CAREER_LIMITS.EXPERIENCE_MAX}
                    maxLength={2}
                  />
                </div>

                {/* Describe Your Skills */}
                <div className="flex flex-col gap-1">
                  <label className={styles.fieldLabel}>
                    Describe Your Skills <span className={styles.red}>*</span>
                  </label>
                  <Controller
                    name="skills"
                    control={control}
                    rules={schemaRule("skills")}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <textarea
                          {...field}
                          placeholder="Tell us more about your work and relevant skills"
                          autoComplete="off"
                          maxLength={skillsLimit}
                          className={`${styles.textarea} ${error ? styles.inputError : ""}`}
                          onKeyDown={(e) => {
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
                            const cleaned = e.target.value.replace(
                              /[^\x20-\x7E\n\r\t]/g,
                              ""
                            );
                            if (cleaned.length <= skillsLimit) {
                              field.onChange(cleaned);
                            }
                          }}
                        />
                        <div className="flex justify-between mt-1">
                          {error ? (
                            <span className={styles.errorText}>
                              {error.message}
                            </span>
                          ) : skillsValue.length >= skillsLimit ? (
                            <span
                              className={`${styles.charCounter} ${styles.charLimit}`}
                            >
                              Character limit reached ({skillsLimit}/
                              {skillsLimit})
                            </span>
                          ) : (
                            <span />
                          )}
                          <span
                            className={`${styles.charCounter} ${skillsValue.length >= skillsLimit ? styles.charLimit : ""}`}
                          >
                            {skillsValue.length}/{skillsLimit}
                          </span>
                        </div>
                      </>
                    )}
                  />
                </div>
              </div>

              {/* ─── UPLOAD RESUME ─── */}
              <div className="space-y-2">
                <label className={styles.fieldLabel}>
                  Upload Resume <span className={styles.red}>*</span>
                </label>

                <Controller
                  name="resume"
                  control={control}
                  rules={schemaRule("resume")}
                  render={({ fieldState: { error } }) => (
                    <>
                      <div
                        className={`${styles.uploadArea} ${dragActive ? styles.hasFile : ""} ${error ? styles.hasError : ""}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                      >
                        <div className={styles.uploadIcon}>
                          <Image
                            src="/images/svg/upload-docs.svg"
                            alt="Upload"
                            width={48}
                            height={48}
                          />
                        </div>
                        <p className={styles.uploadText}>
                          <span className={styles.uploadLink}>
                            Upload your Resume
                          </span>{" "}
                          or drag and drop
                        </p>
                        <p className={styles.uploadHint}>
                          PDF only, up to 5 MB
                        </p>
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleFileSelect(e.target.files[0]);
                          }
                        }}
                      />

                      {/* File preview */}
                      {resumeValue && (
                        <div className={styles.filePreview}>
                          <span className={styles.fileName}>
                            {resumeValue.name}
                          </span>
                          <button
                            type="button"
                            className={styles.removeFile}
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile();
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      )}

                      {error && (
                        <span className={styles.errorText}>
                          {error.message}
                        </span>
                      )}
                    </>
                  )}
                />
              </div>

              {/* ─── NOTE & PRIVACY CONSENT ─── */}
              <div className="flex flex-col items-start gap-4">
                <p className={styles.noteText}>
                  <strong>Note:</strong> The information provided above will
                  remain confidential with AOAP
                </p>

                <Controller
                  name="privacyConsent"
                  control={control}
                  rules={schemaRule("privacyConsent")}
                  render={({ field }) => (
                    <div className="flex flex-col gap-1">
                      <label
                        className={`${styles.privacyLabel} flex items-start !gap-2 !ml-1`}
                      >
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className={`${styles.checkbox} max-sm:!-mt-5 !shrink-0`}
                        />
                        <p className="text-sm leading-relaxed">
                          I have understood and agree to the{" "}
                          <Link
                            className={styles.linkText}
                            href="/privacy-policy"
                          >
                            Privacy Policy
                          </Link>{" "}
                          |{" "}
                          <Link
                            className={styles.linkText}
                            href="/terms-and-conditions"
                          >
                            Terms &amp; Conditions
                          </Link>
                        </p>
                      </label>
                      {errors.privacyConsent && (
                        <span className={styles.errorText}>
                          {errors.privacyConsent.message}
                        </span>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* ─── SUBMIT BUTTON ─── */}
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
                  showAnimation
                  className="w-40 h-11 flex !items-center !justify-center !text-sm"
                />
                {apiError && (
                  <p className={`text-xs mt-1 italic ${styles.red}`}>
                    ❌ Error. Please try again.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {showSuccessModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <button
              onClick={() => setShowSuccessModal(false)}
              className={styles.modalClose}
            >
              ✕
            </button>

            <div className={styles.modalIconWrapper}>
              <div className={styles.modalIcon}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8"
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

            <h3 className={styles.modalHeading}>Application Sent!</h3>

            <p className={styles.modalMessage}>
              Thank you for your interest in joining AOAP! We&apos;ve received
              your application and our team will review it shortly.
            </p>

            <button
              onClick={() => setShowSuccessModal(false)}
              className={styles.modalCta}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Reusable FormInput ───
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
        <label className={styles.label}>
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
                if (
                  type === "number" &&
                  min !== undefined &&
                  min >= 0 &&
                  (e.key === "-" ||
                    e.key === "e" ||
                    e.key === "E" ||
                    e.key === ".")
                ) {
                  e.preventDefault();
                  if (e.key === "-")
                    showHint("Negative numbers are not allowed");
                  return;
                }
                if (
                  type === "number" &&
                  maxLength &&
                  e.key.length === 1 &&
                  /[0-9]/.test(e.key) &&
                  !e.ctrlKey &&
                  !e.metaKey &&
                  String(field.value ?? "").length >= maxLength
                ) {
                  e.preventDefault();
                }
              }}
              onChange={(e) => {
                let val = e.target.value;

                if (allowPattern) {
                  const charClass = allowPattern.source.slice(1, -1);
                  const disallowed = new RegExp(`[^${charClass}]`, "g");
                  const cleaned = val.replace(disallowed, "");
                  if (cleaned !== val) {
                    showHint();
                    if (cleaned === String(field.value ?? "")) return;
                    val = cleaned;
                  }
                }

                if (type === "number" && maxLength) {
                  val = val.slice(0, maxLength);
                }

                if (casing === "titlecase") val = toTitleCase(val);
                else if (casing === "lowercase") val = val.toLowerCase();

                field.onChange(val);
              }}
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
              className={`${styles.textInput} ${error ? styles.inputError : ""}`}
            />
            {error && <span className={styles.errorText}>{error.message}</span>}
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
