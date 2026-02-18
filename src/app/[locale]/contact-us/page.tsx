"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { submitContactForm } from "@/lib/api/contactUs";
import { CONTACT_INFO, GMAIL_COMPOSE_URL } from "@/lib/constants/contact";
import { showToast } from "@/lib/toast";
import { openUrlWithFallback } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import smokeAnimation from "../../../../public/icons/smoke.json";
import { COUNTRIES } from "../../../lib/constants/countryCode";

const CONTACT_CARDS = [
  {
    icon: "/images/contactus-page-images/crewcall-icon.png",
    label: "Call Our Crew",
    lines: ["+1 (888) 660-4620", "Monday to Saturday (8:00 am to 7:00 pm)"],
    action: "call",
    actionValue: "tel:+18886604620",
  },
  // {
  //   icon: "/images/contactus-page-images/queries-icon.png",
  //   label: "For all other Queries",
  //   lines: ["+1 (888) 660-1234", "Monday to Friday (8:00 am to 6:00 pm)"],
  // },
  {
    icon: "/images/contactus-page-images/location-icon.png",
    label: "Location",
    lines: ["42162 OK-127, Jay, OK 74346"],
  },
  {
    icon: "/images/contactus-page-images/mail-icon.png",
    label: "E-mail to us",
    lines: ["info@aoapark.com"],
    action: "email",
    actionValue: "mailto:info@aoapark.com",
  },
  // {
  //   icon: "/images/contactus-page-images/partnership-icon.png",
  //   label: "Partner With AOAP",
  //   lines: [
  //     "Interested in a potential partnership?",
  //     "Click here to Fill the Details",
  //   ],
  // },
  // {
  //   icon: "/images/contactus-page-images/collab-icon.png",
  //   label: "For Collaboration",
  //   lines: ["collaboration@aoappark.com"],
  // },
  // {
  //   icon: "/images/contactus-page-images/livechat-icon.png",
  //   label: "Live Chat",
  //   lines: ["WhatsApp/Snapchat"],
  // },
];

const formSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(30, "Max 30 characters allowed")
    .regex(/^[A-Za-z\s]+$/, "Only letters are allowed"),

  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(30, "Max 30 characters allowed")
    .regex(/^[A-Za-z\s]+$/, "Only letters are allowed"),
  phone: z
    .string()
    .regex(/^\d+$/, "Only numbers allowed")
    .min(10, "Phone number must be at least 10 digits")
    .max(12, "Phone number must be at most 12 digits"),
  email: z.string().email("Invalid Email"),
  message: z.string().min(10, "Minimum 10 characters"),
  agreeSms: z.boolean().optional(),
  agreeTerms: z.boolean().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const capitalizeFirstLetter = (value: string) => {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
};

export default function ContactMidSection() {
  const [showSuccessModal, setShowSuccessModal] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const messageValue = watch("message") || "";

  // Special character warning state
  const [specialCharWarnings, setSpecialCharWarnings] = React.useState<
    Record<string, boolean>
  >({});
  const warningTimers = React.useRef<Record<string, NodeJS.Timeout>>({});

  const showSpecialCharWarning = (field: string) => {
    if (warningTimers.current[field]) {
      clearTimeout(warningTimers.current[field]);
    }
    setSpecialCharWarnings((prev) => ({ ...prev, [field]: true }));
    warningTimers.current[field] = setTimeout(() => {
      setSpecialCharWarnings((prev) => ({ ...prev, [field]: false }));
    }, 2000);
  };

  // Country code custom dropdown
  const [selectedCountry, setSelectedCountry] = React.useState(COUNTRIES[0]);
  const [isCodeOpen, setIsCodeOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<HTMLSpanElement>(null);
  const [selectWidth, setSelectWidth] = React.useState<number>(72);

  React.useEffect(() => {
    if (measureRef.current) {
      const text = `${selectedCountry.code} (${selectedCountry.short})`;
      measureRef.current.textContent = text;
      // Add extra space for arrow icon + left/right padding
      setSelectWidth(measureRef.current.offsetWidth + 28);
    }
  }, [selectedCountry]);

  // Close dropdown on outside click
  React.useEffect(() => {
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

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    reset();

    try {
      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNo: `+1${data.phone}`, // Static US code — see disabled-features.ts to restore dropdown
        email: data.email,
        message: data.message,
        smsConsent: Boolean(data.agreeSms),
        privacyConsent: Boolean(data.agreeTerms),
      };

      await submitContactForm(payload);

      setShowSuccessModal(true);
      setSubmitStatus("idle"); // prevent inline success text      reset();
      // Reset country on restore: setSelectedCountry(COUNTRIES[0]);
    } catch (error) {
      console.error("Contact form submission failed", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<
    "idle" | "success" | "error"
  >("idle");

  // Handle contact card actions (call/email)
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

  // Handle contact card click
  const handleCardClick = (card: (typeof CONTACT_CARDS)[number]) => {
    if (card.action && card.actionValue) {
      handleContactAction(card.action, card.actionValue);
    }
  };

  // Handle contact card keyboard navigation
  const handleCardKeyDown = (
    e: React.KeyboardEvent,
    card: (typeof CONTACT_CARDS)[number]
  ) => {
    if (
      card.action &&
      card.actionValue &&
      (e.key === "Enter" || e.key === " ")
    ) {
      e.preventDefault();
      handleContactAction(card.action, card.actionValue);
    }
  };

  React.useEffect(() => {
    if (submitStatus === "success" || submitStatus === "error") {
      const timer = setTimeout(() => {
        setSubmitStatus("idle");
      }, 4000); // clears after 4 seconds

      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  return (
    <>
      <HeroHeaderV2
        bgImage="/images/contactus-page-images/contact-bg.png"
        vectorText="Let's Connect"
        heading="We'd Love to Hear From You"
        description="Whether you're planning a visit, booking an event, or just need a quick answer, we're here for you. Reach out any time! Schedule a call to explore availability and to see if this adventure would be appropriate for you and your team!"
        stickyShowsNavLinks={false}
      />

      <div className="w-full flex flex-col lg:flex-row justify-center gap-[50px] mt-[40px] px-4 sm:px-6 lg:px-0">
        <div className="w-full lg:w-auto flex justify-center">
          <div className="w-full max-w-[700px] mx-auto">
            <h2 className="text-[24px] text-sm sm:text-[20px] leading-[20px] sm:leading-normal font-semibold text-text-dark text-center sm:text-left mb-[18px]">
              Questions? We&apos;ve Got Trail-
              <span className="block sm:hidden mt-[15px]"></span>
              <span className="block sm:inline">Tested Answers.</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-2 gap-y-[16px] sm:gap-y-[30px] gap-x-[16px] sm:gap-x-[30px] mt-6">
              {CONTACT_CARDS.map((card, idx) => {
                const isClickable = card.action && card.actionValue;
                return (
                  <div
                    key={idx}
                    className={`w-full sm:w-[270px] mx-auto ${isClickable ? "cursor-pointer group" : ""}`}
                    onClick={() => handleCardClick(card)}
                    role={isClickable ? "button" : undefined}
                    tabIndex={isClickable ? 0 : undefined}
                    onKeyDown={(e) => handleCardKeyDown(e, card)}
                  >
                    <div
                      className={`flex items-center justify-center sm:justify-start gap-3 h-[55px] sm:h-[34px] px-3 rounded-[10px] sm:rounded-t-[5px] bg-[linear-gradient(90deg,var(--gradient-cream)_0%,var(--gradient-cream-light)_50%,var(--gradient-mint)_100%)]   ${isClickable ? "group-hover:bg-[linear-gradient(90deg,var(--gradient-cream-hover)_0%,var(--gradient-beige-hover)_50%,var(--gradient-mint-hover)_100%)] transition-all duration-200" : ""}`}
                    >
                      <Image
                        src={card.icon}
                        alt={card.label}
                        width={16}
                        height={16}
                      />
                      <span className="text-[14px] sm:text-[13px] font-semibold text-center sm:text-left leading-[14px]">
                        {card.label}
                      </span>
                    </div>

                    <div className="px-3 py-[6px]">
                      {card.lines.map((line, i) => (
                        <p
                          key={i}
                          className={`mt-4 sm:mt-0 text-[12.5px] leading-[17px] ${
                            line.includes("Click here")
                              ? "underline text-link-blue cursor-pointer font-medium"
                              : "text-text-dark"
                          } ${isClickable && i === 0 ? "group-hover:text-accent-2 transition-colors duration-200" : ""}`}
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

        <div className="relative">
          {/* SHADOW LAYER (NON-INTERACTIVE) */}
          <div className="absolute inset-0 rounded-[22px] shadow-[0_14px_50px_rgba(0,0,0,0.09)] pointer-events-none" />
          <form
            id="contact-form"
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-[520px] bg-white rounded-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] px-5 py-5"
          >
            <h2 className="text-center text-2xl font-semibold mb-5">
              Drop Us a Line
            </h2>
            {submitStatus === "success" && (
              <div className="mb-4 text-center text-[13px] text-green-600 font-medium">
                ✅ Thank you! We&apos;ve received your message and will get back
                to you shortly.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-4 text-center text-[13px] text-red-600 font-medium">
                ❌ Something went wrong. Please try again later.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium">
                  First Name <span className="text-red-500">*</span>
                </label>

                <input
                  {...register("firstName")}
                  maxLength={30}
                  className="h-[30px] border border-[var(--border-light-blue)] rounded-md px-2 text-sm focus:border-black focus:outline-none"
                  placeholder="First Name"
                  onChange={(e) => {
                    const raw = e.target.value;
                    const filtered = raw.replace(/[^A-Za-z\s]/g, "");
                    if (raw !== filtered) showSpecialCharWarning("firstName");
                    const capitalized = capitalizeFirstLetter(filtered);
                    setValue("firstName", capitalized, {
                      shouldValidate: true,
                    });
                  }}
                />

                {specialCharWarnings.firstName && (
                  <p className="text-red-500 text-[10px] mt-1">
                    Special characters are not allowed
                  </p>
                )}
                {errors.firstName && !specialCharWarnings.firstName && (
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium">
                  Last Name <span className="text-red-500">*</span>
                </label>

                <input
                  {...register("lastName")}
                  maxLength={30}
                  className="h-[30px] border border-[var(--border-light-blue)] rounded-md px-2 text-sm focus:border-black focus:outline-none"
                  placeholder="Last Name"
                  onChange={(e) => {
                    const raw = e.target.value;
                    const filtered = raw.replace(/[^A-Za-z\s]/g, "");
                    if (raw !== filtered) showSpecialCharWarning("lastName");
                    const capitalized = capitalizeFirstLetter(filtered);
                    setValue("lastName", capitalized, { shouldValidate: true });
                  }}
                />

                {specialCharWarnings.lastName && (
                  <p className="text-red-500 text-[10px] mt-1">
                    Special characters are not allowed
                  </p>
                )}
                {errors.lastName && !specialCharWarnings.lastName && (
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.lastName.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium">
                  Phone No. <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center h-[30px] text-xs rounded-md border border-[var(--border-light-blue)] bg-white focus-within:border-black">
                  {/* Hidden span used to measure selected option text width */}
                  <span
                    ref={measureRef}
                    className="absolute invisible whitespace-nowrap text-xs pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Country Code Dropdown – auto-width */}
                  <div
                    className="relative h-full flex-shrink-0"
                    ref={dropdownRef}
                  >
                    <button
                      type="button"
                      onClick={() => setIsCodeOpen((prev) => !prev)}
                      style={{ width: selectWidth }}
                      className="h-full bg-white border-r border-r-[#d2d8e4] appearance-none focus:outline-none cursor-pointer pl-2 pr-5 text-xs text-black flex items-center"
                    >
                      {selectedCountry.code} ({selectedCountry.short})
                    </button>

                    {/* Arrow icon */}
                    <span
                      className="pointer-events-none absolute right-[6px] top-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-black transition-transform duration-200"
                      style={{
                        transform: isCodeOpen
                          ? "translateY(-50%) rotate(180deg)"
                          : "translateY(-50%)",
                      }}
                    />

                    {/* Options panel */}
                    {isCodeOpen && (
                      <div className="absolute top-[calc(100%+4px)] left-0 z-50 min-w-[170px] bg-white rounded-md border border-[var(--border-light-blue)] shadow-[0_8px_24px_rgba(0,0,0,0.10)] max-h-[200px] overflow-y-auto py-1">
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
                                  ? "bg-gradient-to-r from-[#fff7f1] to-[#f6e6d0] text-accent-2 font-semibold"
                                  : "text-[var(--dark-ink)] hover:bg-[#fef7f0] active:bg-light-orange-100"
                              }`}
                            >
                              <span className="whitespace-nowrap">
                                {c.code} ({c.short})
                              </span>
                              <span className="text-[10px] text-placeholder-gray truncate">
                                {c.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Phone Input */}
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="Enter Phone Number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={12}
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value.replace(
                        /\D/g,
                        ""
                      );
                    }}
                    className="flex-1 h-full px-3 text-[13px] placeholder:text-placeholder-gray focus:outline-none min-w-0"
                  />
                </div>

                {errors.phone && (
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium">
                  Email Address <span className="text-red-500">*</span>
                </label>

                <input
                  {...register("email")}
                  className="h-[30px] border border-[var(--border-light-blue)] rounded-md px-2 text-sm focus:border-black focus:outline-none"
                  placeholder="Email Address"
                />

                {errors.email && (
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="col-span-1 md:col-span-2 flex flex-col relative">
                <label className="text-sm font-medium">
                  Your Message <span className="text-red-500">*</span>
                </label>

                <textarea
                  {...register("message")}
                  maxLength={280}
                  className="h-[57px] border border-[var(--border-light-blue)] rounded-md p-2 text-sm resize-none focus:border-black focus:outline-none"
                  placeholder="Your message"
                  onChange={(e) => {
                    const raw = e.target.value;
                    const filtered = raw.replace(
                      /[^A-Za-z0-9\s.,!?'"\-()]/g,
                      ""
                    );
                    if (raw !== filtered) showSpecialCharWarning("message");
                    setValue("message", filtered, { shouldValidate: true });
                  }}
                />

                {/* Character Counter */}
                {/* Limit message – left side */}
                {messageValue.length >= 280 && (
                  <span className="absolute -bottom-6 left-2 text-[9px] text-red-500">
                    Character limit reached !
                  </span>
                )}

                {/* Character counter – right side */}
                <span
                  className={`absolute -bottom-6 right-2 text-[9px] ${
                    messageValue.length >= 280
                      ? "text-red-500"
                      : "text-gray-400"
                  }`}
                >
                  {messageValue.length}/280
                </span>

                {specialCharWarnings.message && (
                  <p className="text-red-500 text-[10px] mt-1">
                    Special characters are not allowed
                  </p>
                )}
                {errors.message && !specialCharWarnings.message && (
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 space-y-4 text-xs lg:text-[8.5px] text-black accent-[var(--accent-2)]">
              <label className="flex gap-3 items-start leading-[16px]">
                <input
                  type="checkbox"
                  {...register("agreeSms")}
                  className="mt-[2px] w-[13px] h-[13px]"
                />
                <span>
                  I Consent to Receive SMS Notifications, Alerts & Occasional
                  Marketing Communication from company. Message frequency
                  varies. Message & data rates may apply. Text HELP to (888)
                  660-4620 for assistance. You can reply STOP to unsubscribe at
                  any time.
                </span>
              </label>

              <label className="flex gap-3 items-start leading-[16px]">
                <input
                  type="checkbox"
                  {...register("agreeTerms")}
                  required
                  className="mt-[2px] w-[13px] h-[13px]"
                />

                <span>
                  I have understood and agree to the{" "}
                  <Link
                    href="/en/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="border-b border-current pb-[1px] cursor-pointer"
                  >
                    Privacy Policy
                  </Link>{" "}
                  |{" "}
                  <Link
                    href="/en/terms-and-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="border-b border-current pb-[1px] cursor-pointer"
                  >
                    Terms & Conditions
                  </Link>
                </span>
              </label>
            </div>

            <div className="flex justify-center mt-6">
              <CTAButtonV2
                type="submit"
                text={isSubmitting ? "Submitting..." : "Submit"}
                hoverAnimation={smokeAnimation}
                showAnimation
                disabled={isSubmitting}
                className="w-[120px] sm:w-[110px] !text-lg sm:!text-sm"
              />
            </div>
          </form>
        </div>
      </div>

      <section id="map" className="mt-[90px] mb-[40px] text-center">
        <h2 className="text-[24px] md:text-[28px] font-semibold text-accent-green mb-[28px]">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-border-light shadow">
            {/* Google Map */}
            <iframe
              title="America's Outdoor Adventure Park location map"
              src="https://www.google.com/maps?ll=36.4393338,-94.8074205&z=15&output=embed"
              className="w-full h-[300px] sm:h-[380px] md:h-[480px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Directions CTA */}
            <div className="bg-white text-center py-5 border-t border-pale-gray">
              <CTAButtonV2
                text="Get Directions"
                variant="orange"
                iconSrc="/icons/location.svg"
                onClick={() =>
                  window.open(
                    "https://www.google.com/maps/dir/?api=1&destination=36.4393338,-94.8074205",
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
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
          <div className="relative bg-white text-[var(--brand-black)] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] max-w-md w-full p-8 text-center animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[var(--brand-orange)] text-xl transition"
            >
              ✕
            </button>

            {/* Success Icon */}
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

            {/* Heading */}
            <h3 className="text-xl font-semibold mb-3">
              Message Sent Successfully!
            </h3>

            {/* Message */}
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Thank you for reaching out to us. Our team will get back to you
              shortly.
            </p>

            {/* CTA */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="bg-[var(--brand-orange)] hover:bg-[var(--brand-orange-200)] !text-white font-medium px-6 py-2 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
