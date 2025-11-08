"use client";

import React, { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import MobileSidebar from "@/components/MobileSidebar";
import Image from "next/image";
import GearheadExperience from "@/components/ui/GearheadExperience";
import NewsletterSection from "@/components/ui/NewsletterSection";
import Footer from "@/components/ui/Footer";
import CTAButton from "@/components/ui/CTAButton";
import { useMobile } from "@/hooks/useMobile";

/**
 * AOAP – Wireframe – Homepage – Compressed
 * Exact HTML + Tailwind-only implementation (no shadcn components).
 * Mobile-first with sensible breakpoints. Replace gray blocks with images.
 */

export default function AoapHomepageCompressed() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const bookingCTAConfig = useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
    }),
    [isMobile],
  );

  // Prevent body scroll when sidebar is open
  React.useEffect(() => {
    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen, isMobile]);

  return (
    <div className="flex min-h-dvh bg-transparent text-gray-900 font-syne">
      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Desktop Sidebar - hidden on mobile */}
      {!isMobile && (
        <div className="flex flex-col" style={{ backgroundColor: "#494745" }}>
          <Sidebar />
        </div>
      )}
      <main className="flex-1 flex flex-col">
        {/* Top Announcement Bar */}
        {!isMobile && (
          <div
            className="text-white"
            style={{ backgroundColor: "#494745", width: "100%" }}
          >
            <div
              className={`px-4 sm:px-6 lg:px-8 flex items-center ${isMobile ? "justify-start overflow-x-auto gap-2" : "justify-center gap-4"} h-9`}
              style={{ fontSize: 9 }}
            >
              {/* Megaphone Icon */}
              <Image
                src="/megaphone.gif"
                alt="Announcement"
                width={24}
                height={24}
                className="w-5 h-5 flex-shrink-0"
                unoptimized
              />

              {/* All ATV Trails Open */}
              <span>All ATV Trails Open</span>

              {/* Right arrow icon */}
              <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <path
                  d="M8 12l4-3 4 3"
                  fill="white"
                  transform="rotate(90 12 12)"
                />
              </svg>

              {/* Lazy River Open */}
              <span>Lazy River Open</span>

              {/* Right arrow icon */}
              <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <path
                  d="M8 12l4-3 4 3"
                  fill="white"
                  transform="rotate(90 12 12)"
                />
              </svg>

              {/* Cabins 70% Booked */}
              <span>Cabins 70% Booked</span>
            </div>
          </div>
        )}
        {/* Booking Widget - centered below navbar */}
        <section className={`sticky ${isMobile ? "top-0" : "top-22"} z-30`}>
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
            <div
              className={`mt-1 shadow flex items-center justify-between mx-auto ${isMobile ? "p-2 gap-1" : ""}`}
              style={{
                width: isMobile ? "100%" : 600,
                height: isMobile ? "auto" : 56,
                flexShrink: 0,
                borderRadius: 40,
                background: "#FFF",
                fontSize: 9,
              }}
            >
              {/* Left block: nights + date range */}
              <div
                className={`flex items-center ${isMobile ? "gap-1.5 px-1" : "gap-3 pl-6 py-3"} ${isMobile ? "flex-shrink-0" : "flex-1"}`}
              >
                <svg
                  className={`${isMobile ? "w-3 h-3" : "w-4 h-4"} text-gray-800 flex-shrink-0`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3M4 11h16M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"
                  />
                </svg>
                <div className={`flex ${isMobile ? "flex-col" : "flex-col"}`}>
                  <span
                    className={`uppercase tracking-wide text-gray-700 ${isMobile ? "text-[8px]" : "text-sm"}`}
                    style={isMobile ? {} : { fontSize: "10px" }}
                  >
                    1 Night
                  </span>
                  <span
                    className={`text-gray-900 ${isMobile ? "text-[9px]" : ""}`}
                    style={isMobile ? {} : { fontSize: "12px" }}
                  >
                    Mon, Sep 15 – Tue, Sep 16
                  </span>
                </div>
              </div>

              {/* Divider - hidden on mobile */}
              {!isMobile && <div className="h-10 w-px bg-gray-300" />}

              {/* Guests */}
              <div
                className={`flex items-center ${isMobile ? "gap-1.5 px-1" : "gap-3 px-6 py-3"} ${isMobile ? "flex-shrink-0" : "flex-1"}`}
              >
                <svg
                  className={`${isMobile ? "w-3 h-3" : "w-4 h-4"} text-gray-800 flex-shrink-0`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-4 7c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4Z"
                  />
                </svg>
                <div className={`flex ${isMobile ? "flex-col" : "flex-col"}`}>
                  <span
                    className={`uppercase tracking-wide text-gray-700 ${isMobile ? "text-[8px]" : ""}`}
                    style={isMobile ? {} : { fontSize: "10px" }}
                  >
                    No. of Guests
                  </span>
                  <span
                    className={`text-gray-500 ${isMobile ? "text-[9px]" : ""}`}
                    style={isMobile ? {} : { fontSize: "12px" }}
                  >
                    Add Guests
                  </span>
                </div>
              </div>

              {/* CTA */}
              <button
                className={`${isMobile ? "px-2 py-1 flex-shrink-0" : "mr-2 my-2"} rounded-full text-white ${isMobile ? "pl-2 pr-1" : "pl-5 pr-2"} py-1.5 flex items-center ${isMobile ? "gap-1" : "gap-3"}`}
                style={{ backgroundColor: "#2D2C2A" }}
              >
                <span
                  className={isMobile ? "text-[9px]" : ""}
                  style={isMobile ? {} : { fontSize: "12px", fontWeight: 400 }}
                >
                  Check Availability
                </span>
                <span
                  className={`inline-flex items-center justify-center ${isMobile ? "w-4 h-4" : "w-6 h-6"} rounded-full border border-white/40`}
                >
                  <svg
                    className={`${isMobile ? "w-2 h-2" : "w-3 h-3"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Hero Banner — video with navbar inside */}
        <section
          className={`relative h-screen min-h-[700px] w-full overflow-hidden ${isMobile ? "-mt-6" : "-mt-16"}`}
        >
          {/* Video background - Desktop */}
          <video
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 hidden md:block"
            src="https://aoap-dev.s3.us-east-2.amazonaws.com/public/www/995e6976-2490-451c-99c3-69c1284c26b4.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          {/* Video background - Mobile */}
          <video
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 block md:hidden"
            src="https://aoap-dev.s3.us-east-2.amazonaws.com/public/www/40eb61c8-334a-4d5e-9c7c-f51a713f81b5.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />

          {/* Navbar/Header over video */}
          <header className="relative z-20">
            <div
              className={`max-w-[1200px] ${isMobile ? "mx-auto px-4" : "ml-1 sm:ml- lg:ml-6 px-2 sm:px-4 lg:px-6"} h-16 flex items-center ${isMobile ? "justify-between" : "gap-8"}`}
            >
              {/* Logo */}
              <a href="#" className="flex items-center gap-9 -ml-1">
                <Image
                  src="/AOA-icon-white-text-transparent.png"
                  alt="AOAP Logo"
                  width={210}
                  height={96}
                  className={`${isMobile ? "h-8" : "h-12"} w-auto -ml-2`}
                  priority
                  quality={100}
                />
                <span className="sr-only">AOAP Home</span>
              </a>
              {/* Nav - hidden on mobile */}
              <nav
                className={`${isMobile ? "hidden" : "hidden md:flex"} items-center`}
                style={{ gap: "40px" }}
              >
                {[
                  "Stays",
                  "Amenities",
                  "Adventure",
                  "Group Bookings",
                  "More",
                ].map((label) => (
                  <a
                    key={label}
                    href="#"
                    className="text-white flex items-center gap-1"
                    style={{
                      fontFamily: "Poppins",
                      fontSize: "11px",
                      fontWeight: 400,
                      lineHeight: "18px",
                    }}
                  >
                    {label}
                    <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                      <path d="M7 10l5 5 5-5z" />
                    </svg>
                  </a>
                ))}
              </nav>
              <div
                className={`${isMobile ? "flex" : "ml-auto flex"} items-center ${isMobile ? "gap-2" : "gap-4"}`}
                style={{ fontSize: 14 }}
              >
                {/* Search Icon */}

                {/* Login Section - hidden on mobile */}
                {!isMobile && (
                  <button
                    className="flex items-center gap-2 text-white"
                    style={{
                      fontFamily: "Poppins",
                      fontSize: "11px",
                      lineHeight: "18px",
                    }}
                  >
                    <Image
                      src="/person.svg"
                      alt="Login icon"
                      width={20}
                      height={20}
                      className="w-5 h-5"
                      unoptimized
                    />
                    <span style={{ fontWeight: 400 }}>LOGIN</span>
                  </button>
                )}
                {/* Book My Experience Button */}
                <CTAButton
                  text={bookingCTAConfig.text}
                  bgColor={bookingCTAConfig.bgColor}
                  isMobile={isMobile}
                />

                {/* Language Selector - hidden on mobile */}
                {!isMobile && (
                  <button
                    className="flex items-center gap-1 text-white"
                    style={{
                      fontFamily: "Poppins",
                      fontSize: "11px",
                      fontWeight: 400,
                      lineHeight: "18px",
                    }}
                  >
                    <span>EN</span>
                    <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                      <path d="M7 10l5 5 5-5z" />
                    </svg>
                  </button>
                )}
                {/* Mobile Menu Button */}
                {isMobile && (
                  <button
                    onClick={() => setIsMobileMenuOpen(true)}
                    className="text-white"
                    aria-label="Open menu"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* Copy, positioned over the video */}
          <div
            className={`absolute ${isMobile ? "left-4 top-20" : "left-6 top-6 sm:left-10 sm:top-50"} ${isMobile ? "max-w-[90%]" : "max-w-[520px]"} text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-xs" : "text-sm"} opacity-90 font-syne`}
            >
              Adventure Awaits. All-Inclusive. All Fun.
            </p>
            <h1
              className={`mt-2 ${isMobile ? "text-xl" : "text-2xl sm:text-4xl"} font-semibold leading-tight font-syne`}
            >
              Stay 2 Nights, Get <br />
              <span className="inline-block">the 3rd Night FREE</span>
            </h1>
            <p
              className={`mt-2 ${isMobile ? "text-xs" : "text-sm sm:text-base"} opacity-90 font-syne`}
            >
              Limited-time offer, don't miss your chance to book.
            </p>
            <CTAButton
              text={isMobile ? "Book" : "Book Now"}
              bgColor="#ffffff"
              textColor="#1F1F1F"
              iconBackgroundColor="#F5A039"
              isMobile={isMobile}
            />
          </div>
        </section>
        {/* Gearhead Experience Section */}
        <div
          className="relative z-50 w-full"
          style={{
            margin: "80px 0",
            padding: "40px 0",
            backgroundColor: "#333",
            minHeight: "600px",
          }}
        >
          <GearheadExperience />
        </div>{" "}
        {/* What's happening list */}
        {/* Instagram grid */}
        <section className="py-10">
          <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-sm font-medium">Join our community!</h3>
            <p className="text-lg font-semibold">@aaooffroad</p>
            <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-md bg-gray-200" />
              ))}
            </div>
          </div>
        </section>
        {/* Top amenities */}
        <section className="py-10">
          <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
            <h3 className="text-center text-lg font-semibold">Top Amenities</h3>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] rounded-md bg-gray-700 text-white p-4 flex items-end"
                >
                  Amenity {i + 1}
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <button className="rounded-lg border px-4 py-2 text-sm">
                See all amenities
              </button>
            </div>
          </div>
        </section>
        {/* 3D Walkthrough Banner */}
        <section className="py-10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="aspect-[16/5] w-full rounded-2xl bg-gray-200 flex items-center justify-center text-gray-600">
              Take the 3D Walkthrough Tour
            </div>
          </div>
        </section>
        {/* Experience a full day */}
        <section className="py-10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-[1fr_360px]">
            <div className="rounded-2xl bg-gray-200 aspect-[16/7]" />
            <div className="space-y-3">
              <h3 className="text-center md:text-left text-lg font-semibold">
                Experience a Full Day of Fun, Thrills, and Relaxation — All in
                One Pass!
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[4/3] rounded-xl bg-gray-200"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">
                Single affordable day pass. No hidden fees.
              </p>
              <button className="rounded-lg border px-4 py-2 text-sm">
                See what’s included
              </button>
            </div>
          </div>
        </section>
        {/* Not sure where to start */}
        <section className="py-10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-[1fr_520px]">
            <div className="rounded-2xl border p-4">
              <h3 className="text-lg font-semibold">
                Not sure where to start?
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                We’ll recommend the perfect stay & activities based on your
                interests.
              </p>
              <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select className="rounded-lg border px-3 py-2 text-sm">
                  <option>Trip Type</option>
                </select>
                <select className="rounded-lg border px-3 py-2 text-sm">
                  <option>Group Size</option>
                </select>
                <select className="rounded-lg border px-3 py-2 text-sm sm:col-span-2">
                  <option>Preferred Activities</option>
                </select>
                <input
                  className="rounded-lg border px-3 py-2 text-sm sm:col-span-2"
                  placeholder="Email address"
                />
                <button className="rounded-lg bg-gray-900 text-white px-4 py-2 text-sm w-fit">
                  Get Guide
                </button>
              </form>
            </div>
            <div className="rounded-2xl bg-gray-200 aspect-[16/7]" />
          </div>
        </section>
        {/* Help Center */}
        <section className="py-10">
          <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-lg font-semibold">Help Center</h3>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                "Booking & Cancel",
                "Amenities & Rules",
                "Location & Access",
                "Support",
              ].map((t) => (
                <div key={t} className="rounded-xl border p-4">
                  <p className="text-sm font-medium">{t}</p>
                  <button className="mt-3 rounded-lg border px-3 py-1.5 text-xs">
                    See FAQs
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Newsletter CTA */}
        <section className="py-10">
          <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-gray-100 p-5 text-center">
              <h3 className="text-lg font-semibold">Let’s Stay Connected</h3>
              <p className="mt-1 text-sm text-gray-600">
                Get offers, trail updates, and event alerts in your inbox.
              </p>
              <form className="mt-4 mx-auto grid max-w-[520px] grid-cols-[1fr_auto] gap-2">
                <input
                  className="rounded-lg border px-3 py-2 text-sm"
                  placeholder="Your email"
                />
                <button className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
        {/* Newsletter Section */}
        <NewsletterSection />
        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}
