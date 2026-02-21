"use client";
import CTAButton from "@/components/common/CTAButton";
import {
  GroupBookingPayload,
  submitGroupBookingEnquiry,
} from "@/lib/api/enquiry";
import { format, startOfToday } from "date-fns";
import Image from "next/image";
import PhoneIcon from "public/icons/phone-icon.svg";
import ClockIcon from "public/icons/schedule.svg";
import React, { useEffect, useRef, useState } from "react";
import { DateRange, DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  useForm,
} from "react-hook-form";
import smokeAnimation from "../../../../public/icons/smoke.json";
import calendarStyles from "../../../components/ui/styles/BookingCalendar.module.scss";
import styles from "./groupbooking.module.scss";
import EmailSvg from "/public/icons/email-2.svg";

// Import validation logic and types
import { useBookingLimits } from "@/hooks/useBookingLimits";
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
  const { maxGuests, maxChildren } = useBookingLimits();
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [selectWidth, setSelectWidth] = useState<number>(72);

  const today = startOfToday();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [activeField, setActiveField] = useState<"start" | "end" | null>(null);
  const [calendarRange, setCalendarRange] = useState<DateRange | undefined>(
    undefined
  );
  const [editingRange, setEditingRange] = useState<DateRange | undefined>(
    undefined
  );
  const calendarRef = useRef<HTMLDivElement>(null);
  const calendarWrapperRef = useRef<HTMLDivElement>(null);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    trigger,
    formState: { isSubmitting, errors },
  } = useForm<ProposalFormValues>({
    mode: "onTouched",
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

  useEffect(() => {
    if (measureRef.current) {
      const text = `${selectedCountry.code} (${selectedCountry.short})`;
      measureRef.current.textContent = text;
      setSelectWidth(measureRef.current.offsetWidth + 28);
    }
  }, [selectedCountry]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsCodeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close calendar on outside click (desktop only — mobile uses backdrop onClick)
  useEffect(() => {
    if (isMobile || !calendarOpen) return;
    const handleCalendarClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        calendarWrapperRef.current &&
        !calendarWrapperRef.current.contains(target)
      ) {
        setCalendarOpen(false);
        setEditingRange(undefined);
      }
    };
    document.addEventListener("mousedown", handleCalendarClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleCalendarClickOutside);
  }, [calendarOpen, isMobile]);

  // Desktop: range selection (pick start then end in one calendar)
  const handleCalendarSelect = (range: DateRange | undefined) => {
    if (editingRange?.from && editingRange?.to && range?.from) {
      const isNewSelection =
        range.from.getTime() !== editingRange.from.getTime() ||
        (range.to && range.to.getTime() !== editingRange.to.getTime());
      if (isNewSelection) {
        const clickedDate =
          range.to && range.to.getTime() !== editingRange.to?.getTime()
            ? range.to
            : range.from;
        setEditingRange({ from: clickedDate, to: undefined });
        return;
      }
    }

    setEditingRange(range);

    if (
      range?.from &&
      range?.to &&
      range.from.getTime() !== range.to.getTime()
    ) {
      setCalendarRange(range);
      setValue("startDate", format(range.from, "yyyy-MM-dd"), {
        shouldValidate: true,
      });
      setValue("endDate", format(range.to, "yyyy-MM-dd"), {
        shouldValidate: true,
      });
      setTimeout(() => {
        setCalendarOpen(false);
        setEditingRange(undefined);
      }, 300);
    }
  };

  // Mobile: single date selection — tap one date, it saves and closes
  const handleMobileDateSelect = (selected: Date | undefined) => {
    if (!selected) return;
    const formatted = format(selected, "yyyy-MM-dd");

    if (activeField === "start") {
      setValue("startDate", formatted, { shouldValidate: true });
      setCalendarRange((prev) => ({
        from: selected,
        to: prev?.to,
      }));
      if (endDate && new Date(endDate + "T00:00:00") < selected) {
        setValue("endDate", "", { shouldValidate: true });
        setCalendarRange((prev) => ({
          from: prev?.from ?? selected,
          to: undefined,
        }));
      }
    } else if (activeField === "end") {
      setValue("endDate", formatted, { shouldValidate: true });
      setCalendarRange((prev) => ({
        from: prev?.from ?? today,
        to: selected,
      }));
    }

    setCalendarOpen(false);
    setActiveField(null);
  };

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

  const onSubmit = async (data: ProposalFormValues) => {
    setApiError(false);
    try {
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

      setSelectedCountry(COUNTRIES[0]);
      setCalendarRange(undefined);
      setEditingRange(undefined);
      setActiveField(null);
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
      setSuccess(true);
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
      const allErrors = validateProposalForm(
        {
          ...formValues,
          [fieldName]: value,
        },
        { maxGuests, maxChildren }
      );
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
            className={`bg-white rounded-3xl px-4 py-6 shadow-2xl md:p-10 w-full max-w-3xl mx-auto ${styles["border-custom"]}`}
          >
            <h3 className={`${styles.formTitle} !mt-2`}>
              Share your vision with us
            </h3>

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
                <div className="relative" ref={calendarWrapperRef}>
                  {/* Hidden controllers to register validation rules */}
                  <Controller
                    name="startDate"
                    control={control}
                    rules={schemaRule("startDate")}
                    render={() => <input type="hidden" />}
                  />
                  <Controller
                    name="endDate"
                    control={control}
                    rules={schemaRule("endDate")}
                    render={() => <input type="hidden" />}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label
                        className={`text-[10px] font-bold ml-1 ${styles.label}`}
                      >
                        Start Date <span className={styles.red}>*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveField("start");
                          setCalendarOpen(true);
                          if (!isMobile) setEditingRange(calendarRange);
                        }}
                        className={`w-full flex items-center gap-2 border rounded-md p-3 text-sm text-left outline-none transition-colors ${
                          errors.startDate
                            ? "border-red-500"
                            : "border-gray-200 focus:border-orange-300"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[18px] text-[#3A3A3A]">
                          calendar_month
                        </span>
                        <span
                          className={
                            startDate ? "text-[#3A3A3A]" : "text-[#9AA3B2]"
                          }
                        >
                          {startDate
                            ? format(
                                new Date(startDate + "T00:00:00"),
                                "EEE, MMM d, yyyy"
                              )
                            : "Select Start Date"}
                        </span>
                      </button>
                      {errors.startDate && (
                        <span className={`text-xs mt-1 italic ${styles.red}`}>
                          {errors.startDate.message}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className={`text-[10px] font-bold ml-1 ${styles.label}`}
                      >
                        End Date <span className={styles.red}>*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveField("end");
                          setCalendarOpen(true);
                          if (!isMobile) setEditingRange(calendarRange);
                        }}
                        className={`w-full flex items-center gap-2 border rounded-md p-3 text-sm text-left outline-none transition-colors ${
                          errors.endDate
                            ? "border-red-500"
                            : "border-gray-200 focus:border-orange-300"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[18px] text-[#3A3A3A]">
                          calendar_month
                        </span>
                        <span
                          className={
                            endDate ? "text-[#3A3A3A]" : "text-[#9AA3B2]"
                          }
                        >
                          {endDate
                            ? format(
                                new Date(endDate + "T00:00:00"),
                                "EEE, MMM d, yyyy"
                              )
                            : "Select End Date"}
                        </span>
                      </button>
                      {errors.endDate && (
                        <span className={`text-xs mt-1 italic ${styles.red}`}>
                          {errors.endDate.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {calendarOpen &&
                    (isMobile ? (
                      <div
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
                        onClick={() => {
                          setCalendarOpen(false);
                          setActiveField(null);
                        }}
                      >
                        <div
                          className="relative bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] w-full max-w-sm p-4"
                          ref={calendarRef}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setCalendarOpen(false);
                              setActiveField(null);
                            }}
                            className="absolute top-3 right-3 text-gray-400 hover:text-[var(--brand-orange)] text-xl transition z-10"
                          >
                            ✕
                          </button>
                          <h4 className="text-center text-sm font-semibold mb-3 text-[#3A3A3A]">
                            {activeField === "start"
                              ? "Select Start Date"
                              : "Select End Date"}
                          </h4>
                          <div className="flex justify-center overflow-x-auto">
                            <DayPicker
                              mode="single"
                              selected={
                                activeField === "start" && startDate
                                  ? new Date(startDate + "T00:00:00")
                                  : activeField === "end" && endDate
                                    ? new Date(endDate + "T00:00:00")
                                    : undefined
                              }
                              onSelect={handleMobileDateSelect}
                              numberOfMonths={1}
                              disabled={
                                activeField === "end" && startDate
                                  ? {
                                      before: new Date(startDate + "T00:00:00"),
                                    }
                                  : { before: today }
                              }
                              defaultMonth={
                                activeField === "end" && startDate
                                  ? new Date(startDate + "T00:00:00")
                                  : activeField === "start" && startDate
                                    ? new Date(startDate + "T00:00:00")
                                    : today
                              }
                              weekStartsOn={1}
                              formatters={{
                                formatWeekdayName: (date: Date) =>
                                  format(date, "EEE").toUpperCase(),
                              }}
                              className={calendarStyles.dayPicker}
                              hideNavigation={false}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-white rounded-[30px] shadow-[0_6px_16px_0_rgba(0,0,0,0.16)] border border-white">
                        <div className="p-5 flex justify-center overflow-x-auto">
                          <DayPicker
                            mode="range"
                            selected={editingRange}
                            onSelect={handleCalendarSelect}
                            numberOfMonths={2}
                            disabled={{ before: today }}
                            defaultMonth={
                              editingRange?.from || calendarRange?.from || today
                            }
                            weekStartsOn={1}
                            formatters={{
                              formatWeekdayName: (date: Date) =>
                                format(date, "EEE").toUpperCase(),
                            }}
                            className={calendarStyles.dayPicker}
                            hideNavigation={false}
                          />
                        </div>
                      </div>
                    ))}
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
                    max={maxGuests}
                  />
                  <FormInput
                    control={control}
                    name="children"
                    label="Children Guests"
                    placeholder="No. of Children Guests"
                    type="number"
                    rules={schemaRule("children")}
                    min={0}
                    max={maxChildren}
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
                          className={`w-full rounded-md p-3 text-sm outline-none focus:border-orange-300 ${styles.black} ${styles["border-custom"]}`}
                        >
                          <option value="">Event Type</option>
                          <option value="corporate-retreats">
                            Corporate Retreats & Celebrations
                          </option>
                          <option value="team-building">
                            Team-Building Experiences
                          </option>
                          <option value="leadership-summits">
                            Leadership Summits
                          </option>
                          <option value="client-appreciation">
                            Client Appreciation / VIP Days
                          </option>
                          <option value="incentive-trips">
                            Incentive Trips
                          </option>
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
                          className={`w-full ${styles["border-custom"]} rounded-md p-3 text-sm outline-none focus:border-orange-300 ${styles.black}`}
                        >
                          <option value="">Interested Activities</option>
                          <option value="racing-clinic">Racing Clinic</option>
                          <option value="guided-trail-rides">
                            Guided Trail Rides
                          </option>
                          <option value="guided-night-rides">
                            Guided Night Rides
                          </option>
                          <option value="excursion-to-disney">
                            Excursion to Disney, Oklahoma
                          </option>
                          <option value="archery-course">Archery Course</option>
                          <option value="disc-golf">Disc Golf</option>
                          <option value="pond-fishing">Pond Fishing</option>
                          <option value="resort-pool">Resort Pool</option>
                          <option value="go-karts">Go Karts</option>
                          <option value="bonfire-and-smores">
                            Bonfire and S&apos;more&apos;s
                          </option>
                          <option value="animal-encounter">
                            Animal Encounter
                          </option>
                          <option value="outdoor-movie-nights">
                            Outdoor Movie Nights
                          </option>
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
                      <span
                        ref={measureRef}
                        className="absolute invisible whitespace-nowrap text-xs pointer-events-none"
                        aria-hidden="true"
                      />

                      <div
                        className="relative h-full flex-shrink-0"
                        ref={dropdownRef}
                      >
                        <button
                          type="button"
                          onClick={() => setIsCodeOpen((prev) => !prev)}
                          style={{ width: selectWidth }}
                          className="h-full bg-white border-r border-r-[#D6E0F5] rounded-l-md appearance-none focus:outline-none cursor-pointer pl-2 pr-5 text-xs text-[#3A3A3A] flex items-center whitespace-nowrap"
                        >
                          <span className="text-xs">
                            {selectedCountry.code} ({selectedCountry.short})
                          </span>
                        </button>

                        <span
                          className="pointer-events-none absolute right-[6px] top-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-black transition-transform duration-200"
                          style={{
                            transform: isCodeOpen
                              ? "translateY(-50%) rotate(180deg)"
                              : "translateY(-50%)",
                          }}
                        />

                        {isCodeOpen && (
                          <div className="absolute top-[calc(100%+4px)] left-0 z-50 min-w-[170px] bg-white rounded-md border border-gray-200 shadow-[0_8px_24px_rgba(0,0,0,0.10)] max-h-[200px] overflow-y-auto py-1">
                            {COUNTRIES.map((c) => {
                              const isSelected =
                                selectedCountry.code === c.code &&
                                selectedCountry.short === c.short;
                              return (
                                <button
                                  key={`${c.name}-${c.code}`}
                                  type="button"
                                  onClick={() => {
                                    setSelectedCountry(c);
                                    setIsCodeOpen(false);
                                  }}
                                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-3 transition-colors duration-150 ${
                                    isSelected
                                      ? "bg-gradient-to-r from-[#fff7f1] to-[#f6e6d0] text-orange-600 font-semibold"
                                      : "text-[#3A3A3A] hover:bg-[#fef7f0]"
                                  }`}
                                >
                                  <span className="whitespace-nowrap text-xs">
                                    {c.code} ({c.short})
                                  </span>
                                  <span className="text-[10px] text-[#9AA3B2] truncate">
                                    {c.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <Controller
                        name="phone"
                        control={control}
                        rules={schemaRule("phone")}
                        render={({ field }) => (
                          <input
                            {...field}
                            type="tel"
                            placeholder="Enter Phone Number"
                            autoComplete="off"
                            inputMode="numeric"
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
                  text={isSubmitting ? "Submitting..." : "\u2003 Submit"}
                  isMobile={isMobile}
                  bgColor="var(--brand-orange)"
                  textColor="var(--white)"
                  hoverAnimation={smokeAnimation}
                  showAnimation
                  className={`${isSubmitting ? "w-42" : "w-40"} h-11 !text-lg`}
                />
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

      {success && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
          <div className="relative bg-white text-[var(--brand-black)] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] max-w-md w-full p-8 text-center animate-fadeIn">
            <button
              onClick={() => setSuccess(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[var(--brand-orange)] text-xl transition"
            >
              ✕
            </button>

            <div className="flex justify-center mb-5">
              <div className="bg-[linear-gradient(90deg,var(--gradient-cream)_0%,var(--gradient-cream-light)_50%,var(--gradient-mint)_100%)] rounded-full w-16 h-16 flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 text-black"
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

            <h3 className="text-xl font-semibold mb-3">
              Proposal Request Sent!
            </h3>

            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Thank you! We&apos;ve received your proposal request and our
              Events Team will get back to you shortly.
            </p>

            <button
              onClick={() => setSuccess(false)}
              className="bg-[var(--brand-orange)] hover:bg-[var(--brand-orange-200)] !text-white font-medium px-6 py-2 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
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
              className={`w-full border rounded-md p-3 text-sm outline-none transition-colors ${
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
