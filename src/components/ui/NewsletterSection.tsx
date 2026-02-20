"use client";

import { useMobile } from "@/hooks/useMobile";
import { subscribeToNewsletter } from "@/lib/api/newsLetter";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";

function NewsletterBadge() {
  return (
    <div className="relative -top-14 w-3xs h-[400px] sm:w-42 sm:h-42">
      {/* GIF instead of green circle */}
      <img
        src="/images/NewsLetter.gif"
        alt="Newsletter"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

function NewsletterBox() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [consentSMS, setConsentSMS] = useState(false);
  const [acceptPolicy, setAcceptPolicy] = useState(false);
  const isMobile = useMobile();
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Auto capitalize First Letter
  const capitalizeFirstLetter = (value: string) => {
    if (!value) return value;
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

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

      setShowSuccessModal(true);
      setSuccessMessage(""); // remove inline success

      setName("");
      setEmail("");
      setConsentSMS(false);
      setAcceptPolicy(false);
    } catch (error) {
      setErrorMessage("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!errorMessage) return;

    const timer = setTimeout(() => {
      setErrorMessage("");
    }, 3000); // disappears after 3 seconds

    return () => clearTimeout(timer);
  }, [errorMessage]);

  return (
    <div
      className={`relative mx-auto ${isMobile ? "w-[347 px] h-fill-content px-4 py-8" : "w-full max-w-[520px] px-10 py-8"} rounded-2xl overflow-hidden`}
    >
      {/* 1️⃣ SOLID BASE */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: "#8C6B57",
          zIndex: 0,
        }}
      />
      {/* SVG TEXTURE */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/images/svg/itineraries/lines.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "580px 460px",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 text-black md:flex flex-col items-center">
        {/* Newsletter Icon */}
        <div className="relative flex justify-center h-12 mb-4 pointer-events-none">
          <NewsletterBadge />
        </div>

        {/* Description Text */}
        <p className="w-full text-center text-sm px-11 pt-20 lg:text-xs font-normal leading-relaxed text-white sm:pt-5 mb-2 sm:px-3 sm:mb-4">
          Subscribe to our newsletter and be the first to learn about new
          collaborations, exclusive, important events, and much more happening
          at AOAP!
        </p>

        {/* Form - Stacked on mobile, inline on desktop */}
        <form
          id="newsletter-form"
          onSubmit={handleSubmit}
          className={`w-full ${isMobile ? "max-w-[304px] mx-auto space-y-3" : "max-w-[420px] flex gap-3 items-end"} mb-2 z-10`}
        >
          {/* Name Input */}
          <div className={`${isMobile ? "justify-center" : "flex-1"}`}>
            <input
              type="text"
              placeholder="Name"
              required
              maxLength={50}
              pattern="^[A-Za-z\s]{1,50}$"
              value={name}
              onChange={(e) => {
                e.currentTarget.setCustomValidity("");
                const value = e.target.value;
                const formatted =
                  value.charAt(0).toUpperCase() + value.slice(1);

                setName(formatted);
              }}
              onInvalid={(e) =>
                e.currentTarget.setCustomValidity(
                  "Name must contain letters only (max 50 characters)"
                )
              }
              className={`w-full ${
                isMobile ? "max-w-[304px] mx-auto h-[44px]" : "h-auto"
              } px-4 py-2.5 rounded-4xl bg-white text-[#5A5A5A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F7931E]`}
            />
          </div>

          {/* Email Input */}
          <div className={`${isMobile ? "w-full" : "flex-1"}`}>
            <input
              type="email"
              required
              placeholder="Email ID"
              value={email}
              onChange={(e) => {
                e.currentTarget.setCustomValidity("");
                setEmail(e.target.value);
              }}
              onInvalid={(e) =>
                e.currentTarget.setCustomValidity(
                  "Please enter a valid email address"
                )
              }
              className={`w-full ${
                isMobile ? "max-w-[304px] mx-auto h-[44px]" : "h-auto"
              } px-4 py-2.5 rounded-4xl bg-white text-[#5A5A5A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F7931E]`}
            />
          </div>

          {/* Submit Button */}
          <div className={`${isMobile ? "flex justify-center pt-2" : ""}`}>
            <CTAButtonV2
              type="submit"
              text={loading ? "Submitting..." : "Submit"}
              hoverAnimation={smokeAnimation}
              showAnimation
              className={`${isMobile ? "!text-xl w-[140px] h-[44px] [&_span]:!text-center" : "px-6 py-2"}`}
            />
          </div>
        </form>

        {errorMessage && (
          <div className="mt-2 mx-auto max-w-md rounded-lg px-4 py-2 text-[11px] font-medium text-center bg-[var(--very-light-peach)] text-[var(--brand-black)] border border-[var(--surface-border-1)">
            {errorMessage}
          </div>
        )}

        {/* Checkboxes */}
        <div
          className={`mt-6 flex flex-col gap-3 text-sm sm:text-[8.5px] font-light text-white leading-snug accent-[#ac8d56] sm:accent-white ${
            isMobile
              ? "max-w-[304px] mx-auto text-left px-0"
              : "max-w-[420px] mx-auto px-2 sm:px-0"
          }`}
        >
          {/* Checkbox 1 */}
          <label className="relative pl-5 block">
            <input
              type="checkbox"
              checked={consentSMS}
              onChange={(e) => setConsentSMS(e.target.checked)}
              className="absolute left-0 top-[2px] h-[12px] w-[12px]"
            />
            <span className="block leading-[1.3]">
              I consent to receive SMS notifications, alerts & occasional
              marketing communication from the company. Message frequency
              varies. Message & data rates may apply. Text HELP to (888)
              660-4620 for assistance. You can reply STOP to unsubscribe at any
              time.
            </span>
          </label>

          {/* Checkbox 2 */}
          <label className="relative pl-5 block text-white leading-[1.3]">
            <input
              type="checkbox"
              required
              form="newsletter-form"
              checked={acceptPolicy}
              onChange={(e) => setAcceptPolicy(e.target.checked)}
              className="absolute left-0 top-[2px] h-[12px] w-[12px]"
            />

            <span className="block sm:mt-[1.5px]">
              I have understood and agree to the{" "}
              <Link
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-[#F7931E] transition-colors cursor-pointer"
                onClick={(e) => e.stopPropagation()}
              >
                Privacy Policy
                <span aria-hidden className="text-[10px]">
                  ↗
                </span>
              </Link>{" "}
              |{" "}
              <Link
                href="/terms-and-conditions"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-[#F7931E] transition-colors cursor-pointer"
                onClick={(e) => e.stopPropagation()}
              >
                Terms & Conditions
                <span aria-hidden className="text-[10px]">
                  ↗
                </span>
              </Link>
            </span>
          </label>
        </div>
      </div>
      {showSuccessModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="relative bg-[var(--accent-warm-brown)] text-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-3 right-3 text-white hover:text-[#F7931E] text-xl"
            >
              ✕
            </button>

            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="bg-[#16a34a] text-white rounded-full w-16 h-16 flex items-center justify-center text-3xl shadow-md">
                ✓
              </div>
            </div>

            {/* Heading */}
            <h3 className="text-2xl font-semibold mb-3">
              Successfully Subscribed!
            </h3>

            {/* Message */}
            <p className="text-sm opacity-90 mb-6 leading-relaxed">
              Thank you for subscribing to our newsletter. Stay tuned for
              exciting updates from AOAP!
            </p>

            {/* CTA */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="bg-[#F7931E] font-semibold px-6 py-2 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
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
