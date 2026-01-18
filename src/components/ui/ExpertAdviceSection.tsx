"use client";

import { createExpertAdviceRequest } from "@/lib/api/expertAdvice";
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
import CTAButton from "../common/CTAButton";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";
import styles from "./styles/ExpertAdviceSection.module.scss";
import { WAIVER_URL } from "@/lib/constants/common";
import smokeAnimation from "../../../public/icons/smoke.json";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

/* ====================== STATIC DATA ====================== */

const HELP_CARDS = [
  {
    title: "Sponsor an event at AOAP",
    linkText: "Get in Touch",
    icon: "/icons/get-in-touch.svg",
    href: "/contact-us",
  },
  {
    title: "Download and fill the online Waiver form",
    linkText: "Sign Now",
    icon: "/icons/sign-now.svg",
    href: WAIVER_URL,
  },
  // {
  //   title: "Online Payments and Discounts",
  //   linkText: "Make a Payment",
  //   icon: "/icons/make-payment.svg",
  //   href: "/faqs",
  // },
  {
    title: "Work with us - Careers at AOAP",
    linkText: "Join us",
    icon: "/icons/join-us.svg",
    href: "/career-page",
  },
];

/* ====================== ZOD SCHEMA ====================== */

const expertAdviceSchema = z.object({
  groupSize: z.string().min(1),
  tripType: z.string().min(1),
  experienceLevel: z.string().min(1),
  priority: z.string().min(1),
  name: z.string().min(1),
  contact: z.string().min(1),
});

type ExpertAdviceFormValues = z.infer<typeof expertAdviceSchema>;

/* ====================== MAIN COMPONENT ====================== */

export default function ExpertAdviceSection() {
  const params = useParams();
  const locale =
    (typeof params?.locale === "string"
      ? params.locale
      : Array.isArray(params?.locale)
        ? params.locale[0]
        : params?.locale) || "en";

  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExpertAdviceFormValues>({
    resolver: zodResolver(expertAdviceSchema),
    defaultValues: {
      groupSize: "",
      tripType: "",
      experienceLevel: "",
      priority: "",
      name: "",
      contact: "",
    },
  });
  const onSubmit = (data: ExpertAdviceFormValues) => {
    setSubmitError(false);
    setSuccess(false);

    return createExpertAdviceRequest({
      groupSize: data.groupSize,
      tripType: data.tripType,
      sxsExperience: data.experienceLevel,
      priority: data.priority,
      name: data.name,
      contact: data.contact,
    })
      .then(() => {
        setSuccess(true);
        reset();
      })
      .catch((err) => {
        console.error(err);
        setSubmitError(true);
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
          className="relative w-[90%] mx-auto flex flex-col justify-center py-8 items-center md:h-[348px] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/image.png')" }}
        >
          <div className={styles.polkaDotPattern} />

          <div className="relative md:mr-12 px-4 md:px-10 flex flex-col md:flex-row gap-10 items-center">
            <div className="text-white w-full max-w-[537px] flex flex-col">
              <h2 className="text-3xl font-semibold mb-2 flex items-center gap-3">
                <Image
                  src="/images/customer-support.gif"
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                />
                Not sure where to start?
              </h2>

              <p className="text-base mb-6 opacity-90">
                We have Expert Advice to get you started
              </p>

              {/* ====================== FORM ====================== */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                id="expert-advice-form"
                className="space-y-5 bg-[#82614D] p-5 rounded-md"
              >
                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>We are a group of</span>
                  <Controller
                    name="groupSize"
                    control={control}
                    render={({ field }) => (
                      <SelectBox
                        options={GROUP_SIZE_OPTIONS}
                        minWidth="40px"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                  <span>people. This trip is more of a</span>
                  <Controller
                    name="tripType"
                    control={control}
                    render={({ field }) => (
                      <SelectBox
                        options={TRIP_TYPE_OPTIONS}
                        minWidth="120px"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>When it comes to Side-by-Sides (SxS), we&apos;re</span>
                  <Controller
                    name="experienceLevel"
                    control={control}
                    render={({ field }) => (
                      <SelectBox
                        options={EXPERIENCE_LEVEL_OPTIONS}
                        minWidth="100px"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>What matters most to us is</span>
                  <Controller
                    name="priority"
                    control={control}
                    render={({ field }) => (
                      <SelectBox
                        options={PRIORITY_OPTIONS}
                        minWidth="100px"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>My name is</span>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className="bg-transparent border-b border-white outline-none min-w-[130px]"
                      />
                    )}
                  />
                  <span>You can reach</span>
                  <Controller
                    name="contact"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className="bg-transparent border-b border-white outline-none min-w-[120px]"
                      />
                    )}
                  />
                </div>

                {/* Validation Error */}
                {Object.keys(errors).length > 0 && (
                  <p className="text-red-200 text-sm">
                    Please fill in all the required fields.
                  </p>
                )}

                {/* API Error */}
                {submitError && (
                  <p className="text-red-200 text-sm">
                    ❌ Something went wrong. Please try again.
                  </p>
                )}
              </form>

              {/* CTA */}
              <div className="flex items-center gap-3 mt-4">
                <button
                  type="submit"
                  form="expert-advice-form"
                  disabled={isSubmitting}
                >
                  <CTAButton
                    text={isSubmitting ? "Submitting..." : "Get in Touch"}
                    isMobile={false}
                    bgColor="#FFFFFF"
                    textColor="#000000"
                  />
                </button>

                <p
                  className={`text-sm ${
                    success ? "text-green-300" : "text-white"
                  }`}
                >
                  {success && "✔ "}We will call you!
                </p>
              </div>
            </div>

            <div className="relative h-[280px] md:h-[405px] w-[260px] md:w-[397px]">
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
      <div className="relative py-10 px-10 max-w-[1000px] mx-auto text-center">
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
    </section>
  );
}

/* ====================== SELECT BOX ====================== */

function SelectBox({
  options,
  minWidth,
  value,
  onChange,
}: {
  options: string[];
  minWidth: string;
  value: string;
  onChange: (val: string) => void;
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
        <div className="absolute z-[999] mt-2 bg-white rounded-2xl shadow-xl py-2 min-w-full">
          {options.map((opt) => (
            <div
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className="px-4 py-2 text-sm text-[#333] hover:bg-gray-100 cursor-pointer"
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
        className="text-[#2D3F33] font-bold text-sm underline"
        {...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        {linkText}
      </Link>
    </div>
  );
}
