"use client";

import { useMobile } from "@/hooks/useMobile";
//import { ChevronRight } from "lucide-react";
import { subscribeToNewsletter } from "@/lib/api/newsLetter";
import React, { useEffect, useState } from "react";
import CTAButton from "./CTAButton";

//import Image from "next/image";

function NewsletterBadge() {
  return (
    <div className="relative w-20 h-20 group">
      <div className="absolute inset-0 rounded-full bg-[#4CAF50] flex items-center justify-center animate-pulse-soft transition-transform duration-300 group-hover:scale-105">
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      </div>
      {/* Newsletter text around circle */}
      <svg
        className="absolute inset-0 w-20 h-20 animate-spin-slow"
        viewBox="0 0 80 80"
      >
        <defs>
          <path
            id="circle-path"
            d="M 40, 40 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
          />
        </defs>
        <text fill="white" fontSize="7" fontWeight="600" className="uppercase">
          <textPath href="#circle-path" startOffset="5%">
            Newsletter
          </textPath>
        </text>
        <text fill="white" fontSize="7" fontWeight="600" className="uppercase">
          <textPath href="#circle-path" startOffset="30%">
            Newsletter
          </textPath>
        </text>
        <text fill="white" fontSize="7" fontWeight="600" className="uppercase">
          <textPath href="#circle-path" startOffset="55%">
            Newsletter
          </textPath>
        </text>
        <text fill="white" fontSize="7" fontWeight="600" className="uppercase">
          <textPath href="#circle-path" startOffset="80%">
            Newsletter
          </textPath>
        </text>
      </svg>
    </div>
  );
}

function NewsletterBox() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const isMobile = useMobile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    if (!name.trim() || !email.trim()) {
      setErrorMessage("Please enter your name and email.");
      return;
    }

    try {
      setLoading(true);

      const res = await subscribeToNewsletter({ name, email });

      setSuccessMessage(
        res?.message ||
          "Subscription successful! Stay tuned for exciting updates from AOAP."
      );

      setName("");
      setEmail("");
    } catch (err) {
      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        typeof (err as { response?: { data?: { message?: string } } }).response
          ?.data?.message === "string"
      ) {
        setErrorMessage(
          (err as { response: { data: { message: string } } }).response.data
            .message
        );
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false); // ✅ THIS WAS MISSING
    }
  };

  useEffect(() => {
    if (successMessage || errorMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage("");
        setErrorMessage("");
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [successMessage, errorMessage]);

  return (
    <div
      className={`relative  z-[1]  mx-auto mt-16 ${isMobile ? "w-full px-6 py-10" : "max-w-lg px-6 py-8"} flex flex-col items-center text-center ${isMobile ? "gap-6" : "gap-4"} ${!isMobile ? "mb-0" : ""}
 rounded-2xl !shadow-none`}
      style={{
        backgroundColor: "rgba(122, 94, 77, 0.95)",
        backgroundImage: `repeating-linear-gradient(
          45deg,
          transparent,
          transparent 10px,
          rgba(139, 107, 88, 0.3) 10px,
          rgba(139, 107, 88, 0.3) 20px
        )`,
        position: "relative",
        boxShadow: "none",
        WebkitBoxShadow: "none",
        MozBoxShadow: "none",
      }}
    >
      {/* Background image with blur - only for the box */}

      {/* Brown overlay */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          backgroundColor: "rgba(122, 94, 77, 0.85)",
          zIndex: -1,
        }}
        aria-hidden="true"
      />
      {/* Content wrapper with relative positioning */}
      <div className="relative z-10 w-full">
        {/* Newsletter Icon */}
        <div className={`flex justify-center ${isMobile ? "mb-2" : "mb-4"}`}>
          <NewsletterBadge />
        </div>

        {isMobile && (
          <h2 className="text-white text-2xl font-semibold tracking-tight">
            Stay in the loop with AOAP
          </h2>
        )}

        {/* Description Text */}
        <p
          className={
            isMobile
              ? "text-white text-center text-base leading-relaxed max-w-md mx-auto"
              : "text-white text-center text-sm mb-4 mx-auto leading-relaxed"
          }
        >
          Subscribe to our newsletter and be the first to learn about new
          collaborations, exclusive events, and everything happening at AOAP.
        </p>
        {(successMessage || errorMessage) && (
          <div
            className={`mb-5 w-full max-w-md mx-auto rounded-xl px-4 py-3 text-sm font-medium text-center transition-all duration-300
      ${
        successMessage
          ? "bg-green-500/15 text-green-100 border border-green-400/30"
          : "bg-red-500/15 text-red-100 border border-red-400/30"
      }
    `}
          >
            {successMessage || errorMessage}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className={
            isMobile
              ? "w-full max-w-md space-y-3"
              : "flex flex-row gap-3 items-end w-full"
          }
        >
          <div className={isMobile ? "w-full" : "flex-1 w-full"}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F7931E]"
            />
          </div>

          <div className={isMobile ? "w-full" : "flex-1 w-full"}>
            <input
              type="email"
              placeholder="Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F7931E]"
            />
          </div>

          <CTAButton
            type="submit"
            isMobile={isMobile}
            text={loading ? "Submitting..." : "Submit"}
            bgColor="#F7931E"
            textColor="#FFFFFF"
            disabled={loading}
            iconSrc="/images/about-us-icons/button-bike.png"
            iconAlt="Bike"
            iconBackgroundColor="transparent"
            iconWrapperClassName="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center"
            className={isMobile ? "w-full px-5 py-3" : "px-5 py-2"}
          />
        </form>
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
