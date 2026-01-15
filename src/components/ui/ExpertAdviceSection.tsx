"use client";

import { createExpertAdviceRequest } from "@/lib/api/expertAdvice";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CTAButton from "../common/CTAButton";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";
import styles from "./styles/ExpertAdviceSection.module.scss";
import { WAIVER_URL } from "@/lib/constants/common";
import smokeAnimation from "../../../public/icons/smoke.json";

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

/* ====================== MAIN COMPONENT ====================== */

export default function ExpertAdviceSection() {
  const params = useParams();
  const locale =
    (typeof params?.locale === "string"
      ? params.locale
      : Array.isArray(params?.locale)
        ? params.locale[0]
        : params?.locale) || "en";

  const [formData, setFormData] = useState({
    groupSize: "",
    tripType: "",
    experienceLevel: "",
    priority: "",
    name: "",
    contact: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setSuccess(false);

      await createExpertAdviceRequest({
        groupSize: formData.groupSize,
        tripType: formData.tripType,
        sxsExperience: formData.experienceLevel, // ✅ FIX
        priority: formData.priority,
        name: formData.name,
        contact: formData.contact,
      });

      setSuccess(true);
      setFormData({
        groupSize: "",
        tripType: "",
        experienceLevel: "",
        priority: "",
        name: "",
        contact: "",
      });
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      {/* ====================== TOP SECTION ====================== */}
      <div
        className="relative overflow-hidden py-10 lg:py-30 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/call-to-action-bg.png')" }}
      >
        <div
          className="relative w-[90%] mx-auto flex flex-col justify-center py-10 md:py-0 items-center md:h-[380px] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/image.png')" }}
        >
          <div className={styles.polkaDotPattern} />

          <div className="relative z-10 mx-auto px-10 flex flex-col md:flex-row gap-10 items-center">
            <div className="text-white w-full lg:w-2/3 flex flex-col">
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
              <div className="space-y-5 bg-[#82614D] p-5 rounded-md">
                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>We are a group of</span>
                  <SelectBox
                    options={["2", "4", "6", "8", "10", "12+"]}
                    minWidth="40px"
                    value={formData.groupSize}
                    onChange={(v) => setFormData({ ...formData, groupSize: v })}
                  />
                  <span>people. This trip is more of a</span>
                  <SelectBox
                    options={[
                      "Bro-cation",
                      "Family Trip",
                      "Bachelor/bachelorette Party",
                      "Couples Gateway",
                      "Other",
                    ]}
                    minWidth="120px"
                    value={formData.tripType}
                    onChange={(v) => setFormData({ ...formData, tripType: v })}
                  />
                </div>

                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>When it comes to Side-by-Sides (SxS), we&apos;re</span>
                  <SelectBox
                    options={["Newbies", "Intermediate", "Pros"]}
                    minWidth="100px"
                    value={formData.experienceLevel}
                    onChange={(v) =>
                      setFormData({
                        ...formData,
                        experienceLevel: v,
                      })
                    }
                  />
                </div>

                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>What matters most to us is</span>
                  <SelectBox
                    options={["Safety", "Thrill", "Comfort"]}
                    minWidth="100px"
                    value={formData.priority}
                    onChange={(v) => setFormData({ ...formData, priority: v })}
                  />
                </div>

                <div className="flex gap-3 text-white text-sm flex-wrap">
                  <span>My name is</span>
                  <input
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    className="bg-transparent border-b border-white outline-none min-w-[130px]"
                  />
                  <span>You can reach</span>
                  <input
                    value={formData.contact}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: e.target.value,
                      })
                    }
                    className="bg-transparent border-b border-white outline-none min-w-[120px]"
                  />
                </div>
              </div>

              {/* ====================== CTA ====================== */}
              <div className="flex items-center gap-3 mt-8">
                <button onClick={handleSubmit} disabled={loading}>
                  <CTAButton
                    text={loading ? "Submitting..." : "Get in Touch"}
                    isMobile={false}
                    bgColor="#FFFFFF"
                    textColor="#000000"
                    iconBackgroundColor="transparent"
                    iconWrapperClassName="border border-[var(--brand-orange)]"
                  />
                </button>

                {/* <p className="text-white text-sm">We will call you!</p> */}
                <div className="relative group">
                  <p
                    className={`text-sm flex items-center gap-2 transition-colors ${
                      success ? "text-green-300" : "text-white"
                    }`}
                  >
                    {success && <span>✔</span>}
                    We will call you!
                  </p>

                  {success && (
                    <div className="absolute left-0 -bottom-8 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs px-3 py-1 rounded-md whitespace-nowrap">
                      Your request has been received by our team
                    </div>
                  )}
                </div>
              </div>
            </div>

            <Image
              src="/images/call-to-action.png"
              alt=""
              width={400}
              height={900}
              className="rounded-lg"
            />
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

/* ====================== CUSTOM SELECT ====================== */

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
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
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
              className="px-4 py-2 text-sm text-[#333] rounded-xl hover:bg-gray-100 cursor-pointer"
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

      <h4 className="text-md text-[#2D3F33] mb-4">{title}</h4>

      <Link
        href={href.startsWith("http") ? href : `/${locale}${href}`}
        className="text-[#2D3F33] font-bold text-sm"
        {...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        <span className="underline underline-offset-2">{linkText}</span>
      </Link>
    </div>
  );
}
