"use client";

import { useMobile } from "@/hooks/useMobile";
//import { ChevronRight } from "lucide-react";
import { subscribeToNewsletter } from "@/lib/api/newsLetter";
import React, { useEffect, useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";
import CTAButton from "./CTAButton";

//import Image from "next/image";

function NewsletterBadge() {
  return (
    <div className="relative -top-14 w-42 h-42">
      {/* GIF instead of green circle */}
      <img
        src="\Images\NewsLetter.gif"
        alt="Newsletter"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

/* ===================== CHECKBOX ===================== */

function Checkbox({
  checked,
  onClick,
  text,
}: {
  checked: boolean;
  onClick: () => void;
  text: React.ReactNode;
}) {
  return (
    <label onClick={onClick} className="flex items-start gap-3 cursor-pointer">
      <span
        className={`mt-0.5 flex h-4 w-4 items-center justify-center rounded border ${
          checked ? "bg-white border-white" : "border-white/70"
        }`}
      >
        {checked && (
          <svg
            className="h-3 w-3 text-[#7A5E4D]"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </span>
      <span>{text}</span>
    </label>
  );
}

function NewsletterBox() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [consentSMS, setConsentSMS] = useState(false);
  const [acceptPolicy, setAcceptPolicy] = useState(false);
  const isMobile = useMobile();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!e.currentTarget.checkValidity()) {
      return;
    }

    e.preventDefault();

    try {
      setLoading(true);

      const res = await subscribeToNewsletter({
        name,
        email,
        smsConsent: consentSMS,
        privacyConsent: acceptPolicy,
      });

      setSuccessMessage(
        res?.message ||
          "Subscription successful! Stay tuned for exclusive AOAP updates."
      );

      setName("");
      setEmail("");
      setConsentSMS(false);
      setAcceptPolicy(false);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!successMessage) return;

    const timer = setTimeout(() => {
      setSuccessMessage("");
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [successMessage]);

  return (
    <div
      className={`relative mx-auto w-[520px] ${
        isMobile ? "px-6 py-10" : "px-10 py-8"
      } lg:max-w-[900px] rounded-2xl overflow-hidden max-w-[90%] sm:w-[520px]`}
    >
      {/* 1️⃣ SOLID BASE */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#8C6B57",
          zIndex: 0,
        }}
      />
      {/* SVG TEXTURE */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/svg/itineraries/lines.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "580px 460px", // 🔥 adjust this
          opacity: 0.9,
          zIndex: 1,
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 text-black text-center">
        {/* your existing content */}

        {/* Newsletter Icon */}
        <div className="relative flex justify-center h-12 mb-4">
          <NewsletterBadge />
        </div>

        {/* Description Text */}
        <p className="text-center text-[11px] font-normal leading-relaxed text-white/90 pt-2 mb-4">
          Subscribe to our newsletter and be the first to learn about new
          collaborations, exclusive, important events, and much more happening
          at AOAP!
        </p>

        {/* Form */}
        <form
          id="newsletter-form"
          onSubmit={handleSubmit}
          className={
            isMobile
              ? "w-full max-w-md space-y-3"
              : "flex flex-row gap-3 items-end w-full mb-4"
          }
        >
          <div className={isMobile ? "w-full" : "flex-1 w-full"}>
            <input
              type="text"
              placeholder="Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-4xl bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F7931E]"
            />
          </div>
          <div className={isMobile ? "w-full" : "flex-1 w-full"}>
            <input
              type="email"
              required
              typeof="email"
              placeholder="Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-4xl bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F7931E]"
            />
          </div>

          <CTAButtonV2
            type="submit"
            text={loading ? "Submitting..." : "Submit"}
            hoverAnimation={smokeAnimation}
            showAnimation
            className={isMobile ? "w-full py-3" : "px-6 py-2"}
          />
        </form>
        {successMessage && (
          <div className="mb-3 mx-auto max-w-md rounded-lg px-4 py-2 text-[11px] font-medium text-center bg-green-500/20 text-green-100 border border-green-400/30">
            {successMessage}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 text-[8px] font-light text-white leading-snug text-left max-w-[420px] mx-auto">
          {/* Checkbox 1 */}
          <label className="relative pl-5 block">
            <input
              type="checkbox"
              checked={consentSMS}
              onChange={(e) => setConsentSMS(e.target.checked)}
              className="absolute left-0 top-[2px] h-3 w-3 accent-white"
            />

            <span className="block leading-[1.3]">
              I consent to receive SMS notifications, alerts & occasional
              marketing communication from the company. Message frequency
              varies. Message & data rates may apply. Text HELP to (888)
              660-4620 for assistance. You can reply STOP to unsubscribe at any
              time.
            </span>
          </label>

          <label className="relative pl-5 cursor-pointer block">
            <input
              type="checkbox"
              required
              form="newsletter-form"
              checked={acceptPolicy}
              onChange={(e) => setAcceptPolicy(e.target.checked)}
              className="absolute left-0 top-[2px] h-3 w-3 accent-white"
            />

            <span className="block leading-[1.3]">
              I have understood and agree to the{" "}
              <a
                href="/en/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
                onClick={(e) => e.stopPropagation()}
              >
                Privacy Policy
              </a>{" "}
              |{" "}
              <a
                href="/en/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
                onClick={(e) => e.stopPropagation()}
              >
                Terms & Conditions
              </a>
              .
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default function NewsletterSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-24 pb-24 z-0"
      style={{
        backgroundImage: "url('/images/adventure-bg-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "300px",
      }}
    >
      <NewsletterBox />
    </section>
  );
}
