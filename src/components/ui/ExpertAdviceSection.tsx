"use client";

import Image from "next/image";
import styles from "./styles/ExpertAdviceSection.module.scss";
import CTAButton from "../common/CTAButton";
import Link from "next/link";
import { useParams } from "next/navigation";

// Data moved outside to prevent re-creation on every render
const HELP_CARDS = [
  {
    title: "Sponsor an event at AOAP",
    linkText: "Get in Touch",
    icon: "/icons/get-in-touch.svg",
    href: "/contact-us",
  },
  {
    title: "Download and fill the online Waiver form ",
    linkText: "Sign Now",
    icon: "/icons/sign-now.svg",
    href: "/login",
  },
  {
    title: "Online Payments and Discounts",
    linkText: "Make a Payment",
    icon: "/icons/make-payment.svg",
    href: "/faqs",
  },
  {
    title: "Work with us - Careers at AOAP",
    linkText: "Join us",
    icon: "/icons/join-us.svg",
    href: "/careers",
  },
];

export default function ExpertAdviceSection() {
  const params = useParams();
  const locale =
    (typeof params?.locale === "string"
      ? params.locale
      : Array.isArray(params?.locale)
        ? params.locale[0]
        : params?.locale) || "en";

  return (
    <section>
      {/* Top Background Section */}
      <div
        className="relative overflow-hidden py-10 lg:py-30 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/call-to-action-bg.png')" }}
      >
        <div
          className="relative w-[90%] mx-auto flex flex-col justify-center py-10 md:py-0 items-center md:h-[380px] bg-cover bg-center bg-multiply"
          style={{ backgroundImage: "url('/images/image.png')" }}
        >
          <div className={styles.polkaDotPattern} />

          <div className="relative z-10 mx-auto px-10 flex flex-col md:flex-row gap-10 items-center">
            <div className="text-white w-full lg:w-2/3 lg:flex-1 flex flex-col justify-center">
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
                We have Expert Advice to Get you started
              </p>

              <form className="space-y-5 bg-[#82614D] p-5 rounded-md">
                <div className="flex items-center gap-3 text-white text-sm flex-wrap">
                  <span className="shrink-0">We are a group of</span>
                  <SelectBox options={["2", "4", "6"]} minWidth="80px" />
                  <span>people. This trip is more of a</span>
                  <SelectBox
                    options={["Adventure", "Family", "Relaxation"]}
                    minWidth="100px"
                  />
                </div>

                <div className="flex items-center gap-3 text-white text-sm flex-wrap">
                  <span className="shrink-0">
                    When it comes to Side-by-Sides (SxS), we&apos;re
                  </span>
                  <SelectBox
                    options={["Newbies", "Intermediate", "Pros"]}
                    minWidth="100px"
                  />
                </div>

                <div className="flex items-center gap-3 text-white text-sm flex-wrap">
                  <span className="shrink-0">What matters most to us is</span>
                  <SelectBox
                    options={["Safety", "Thrill", "Comfort"]}
                    minWidth="100px"
                  />
                </div>
              </form>

              <div className="flex items-center gap-3 mt-8">
                <CTAButton
                  text="Get in Touch"
                  isMobile={false}
                  bgColor="#FFFFFF"
                  textColor="#000000"
                  iconBackgroundColor="transparent"
                  iconWrapperClassName="border border-[var(--brand-orange)]"
                />
                <p className="text-white text-sm">We will call you!</p>
              </div>
            </div>

            <div className="flex items-center overflow-hidden rounded-[10px]">
              <Image
                src="/images/call-to-action.png"
                alt="Call to action"
                width={400}
                height={900}
                className="w-full h-auto lg:!h-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Help Center Section */}
      <div className="relative py-10 flex flex-col justify-center px-10 max-w-[1000px] mx-auto text-center">
        <div className="mb-14">
          <h3 className="text-2xl font-semibold text-gray-700">Help Center</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15 mb-8">
          {HELP_CARDS.map((card, index) => (
            <HelpCard key={index} {...card} locale={locale} />
          ))}
        </div>

        <Link href={`/${locale}/faqs`} className="w-fit mx-auto">
          <CTAButton text="View all FAQs" isMobile={false} />
        </Link>
      </div>
    </section>
  );
}

// Sub-component for Cleaner Select Inputs
function SelectBox({
  options,
  minWidth,
}: {
  options: string[];
  minWidth: string;
}) {
  return (
    <select
      className="border-b border-white bg-transparent text-white outline-none cursor-pointer"
      style={{ minWidth }}
      defaultValue=""
    >
      <option value="" disabled hidden />
      {options.map((opt) => (
        <option key={opt} value={opt} className="text-[#333]">
          {opt}
        </option>
      ))}
    </select>
  );
}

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
    <div className="relative bg-white rounded-lg shadow-sm px-4 py-2 pt-10 text-left border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
      <div className="absolute -top-4 -left-5 bg-[#4A4441] rounded-t-sm rounded-bl-sm p-2 flex items-center justify-center shadow-sm">
        <Image
          src={icon}
          alt="icon"
          width={32}
          height={32}
          className="object-contain"
        />
      </div>

      <div className="mt-2">
        <h4 className="text-md text-[#2D3F33] leading-tight mb-4">{title}</h4>
      </div>

      <Link
        href={`/${locale}${href}`}
        className="text-[#2D3F33] mt-2 font-bold text-sm flex items-center gap-2 group"
      >
        <span className="underline underline-offset-2 group-hover:text-opacity-80 transition-all">
          {linkText}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5 border rounded-full p-1 border-black shrink-0"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
          />
        </svg>
      </Link>
    </div>
  );
}
