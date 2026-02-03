"use client";
import { COLORS } from "@/constants/colors";
import { showToast } from "@/lib/toast";
import Image from "next/image";
import React, { useMemo, useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";

import MobileSidebar from "@/components/MobileSidebar";
import BookingAvailabilityWidget from "@/components/common/BookingAvailabilityWidget";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import { ITINERARY_DATA } from "./itineraries.data";

// Itinerary Icons
import CouplesIcon from "@/components/icons/itineraries/CouplesIcon";
import FamilyIcon from "@/components/icons/itineraries/FamilyIcon";
import ThrillSeekerIcon from "@/components/icons/itineraries/ThrillSeekerIcon";

// CTA Button
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import smokeAnimation from "../../../../public/icons/smoke.json";

import HeroHeadderSection from "@/components/common/HeroHeadderSection";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import styles from "./itineraries.module.scss";

// Category tab types
type CategoryType = "thrill-seekers" | "family" | "couples";
type DurationType = "3-day" | "5-day" | "7-day";

function ItinerariesPageContent() {
  const isMobile = useMobile();
  const searchParams = useSearchParams();
  const itinerarySectionRef = useRef<HTMLDivElement>(null);

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<CategoryType>("thrill-seekers");
  const [activeDuration, setActiveDuration] = useState<DurationType>("3-day");

  // Read category from URL and set active category
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (
      categoryParam &&
      ["thrill-seekers", "family", "couples"].includes(categoryParam)
    ) {
      setActiveCategory(categoryParam as CategoryType);

      // Scroll to itinerary section after a short delay to ensure page is loaded
      setTimeout(() => {
        if (itinerarySectionRef.current) {
          const element = itinerarySectionRef.current;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - 100; // 100px offset from top

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }, 100);
    }
  }, [searchParams]);

  const handleCall = () => {
    const PHONE_NUMBER = "+18886604620";

    // Trigger the dialer
    window.location.href = `tel:${PHONE_NUMBER}`;

    // Clipboard fallback for desktop users
    setTimeout(async () => {
      try {
        await navigator.clipboard.writeText(PHONE_NUMBER);
        showToast.warning(
          "Call from your phone",
          "No calling app detected, the toll-free number has been copied."
        );
      } catch (err) {
        console.error("Clipboard failed", err);
      }
    }, 500);
  };

  const handleDownload = () => {
    try {
      const fileName = `${activeCategory}-${activeDuration}.pdf`;
      const S3_BASE_URL = process.env.NEXT_PUBLIC_S3_BASE_URL;
      const filePath = `${S3_BASE_URL}/${fileName}`;

      const link = document.createElement("a");
      link.href = filePath;
      link.setAttribute("download", fileName);
      // target="_blank" ensures it doesn't navigate away if the browser ignores "download"
      link.setAttribute("target", "_blank");
      document.body.appendChild(link);
      link.click();
      link.remove();

      showToast.success(
        "Download Started",
        `Your ${activeDuration.replace("-", " ")} ${activeCategory.replace("-", " ")} itinerary is downloading.`
      );
    } catch (err) {
      console.error("Download failed", err);
      showToast.error(
        "Download Error",
        "Something went wrong while triggering the download."
      );
    }
  };

  const activeItinerary = useMemo(() => {
    return ITINERARY_DATA[activeCategory]?.[activeDuration];
  }, [activeCategory, activeDuration]);

  const bookingCTAConfig = useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
      onClick: () => {
        if (typeof window !== "undefined") {
          window.open(
            "https://www.campspot.com/book/americas-outdoor-adventure-park",
            "_blank",
            "noopener,noreferrer"
          );
        }
      },
    }),
    [isMobile]
  );

  // Prevent body scroll when sidebar is open
  React.useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  return (
    <div className={`${styles.itinerariesPage} ${styles.pagerWrapper}`}>
      <main>
        <HeroHeaderSectionV2
          bgImage="/images/itineraries/itineraries-hero.png"
          heading="Example Itineraries for Every Kind of Explorer"
        >
          {/* Optional: Add the specific orange sketch effect if HeroHeadderSection supports children */}
          <div className={styles.introSection}>
            <div className={styles.introContent}>
              <h2 className={styles.introTitle}>
                Your Adventure,{" "}
                <span className={styles.introTitleHighlight}>Planned.</span>
              </h2>
              <p className={styles.introDescription}>
                Not sure how to plan your stay? We&apos;ve mapped out sample
                itineraries to help you make the most of AOAP — whether
                you&apos;re chasing adrenaline, planning a romantic escape, or
                traveling with the whole crew. Choose your style, pick your trip
                length, and get ready for an all-inclusive experience built for
                unforgettable days (and even better nights).
              </p>
            </div>
          </div>
        </HeroHeaderSectionV2>

        {/* Itinerary Section - Green Background */}
        <section ref={itinerarySectionRef} className={styles.itinerarySection}>
          {/* Wave pattern overlay */}
          <div className={styles.itineraryWaves} />

          {/* Top border */}
          <div className={styles.itineraryBorderTop} />

          {/* Bottom border (rotated) */}
          <div className={`${styles.itineraryBorderBottom} !md:mt-[-1px]`} />

          {/* Category Tabs */}
          <div className={styles.categoryTabsWrapper}>
            {/* For Thrill Seekers Tab */}
            <button
              type="button"
              className={`mr-2 ${styles.categoryTab} ${
                activeCategory === "thrill-seekers"
                  ? styles.categoryTabActive
                  : ""
              }`}
              onClick={() => setActiveCategory("thrill-seekers")}
            >
              <span className={styles.categoryTabIcon}>
                <ThrillSeekerIcon />
              </span>
              <span className={styles.categoryTabText}>For Thrill Seekers</span>
            </button>

            {/* For Family Tab */}
            <button
              type="button"
              className={`mr-2 ${styles.categoryTab} ${
                activeCategory === "family" ? styles.categoryTabActive : ""
              }`}
              onClick={() => setActiveCategory("family")}
            >
              <span className={styles.categoryTabIcon}>
                <FamilyIcon />
              </span>
              <span className={styles.categoryTabText}>For Family</span>
            </button>

            {/* For Couples Tab */}
            <button
              type="button"
              className={`${styles.categoryTab} ${
                activeCategory === "couples" ? styles.categoryTabActive : ""
              }`}
              onClick={() => setActiveCategory("couples")}
            >
              <span className={styles.categoryTabIcon}>
                <CouplesIcon />
              </span>
              <span className={styles.categoryTabText}>For Couples</span>
            </button>
          </div>

          {/* Content Card */}
          <div className={styles.itineraryParentWrapper}>
            {/* Duration Tabs Header */}
            <div className={styles.durationTabsHeader}>
              <div className={styles.durationTabsWrapper}>
                <button
                  type="button"
                  className={`${styles.durationTab} ${
                    activeDuration === "3-day" ? styles.durationTabActive : ""
                  }`}
                  onClick={() => setActiveDuration("3-day")}
                >
                  3-Day Itinerary
                </button>
                <button
                  type="button"
                  className={`${styles.durationTab} ${
                    activeDuration === "5-day" ? styles.durationTabActive : ""
                  }`}
                  onClick={() => setActiveDuration("5-day")}
                >
                  5-Day Itinerary
                </button>
                <button
                  type="button"
                  className={`${styles.durationTab} ${
                    activeDuration === "7-day" ? styles.durationTabActive : ""
                  }`}
                  onClick={() => setActiveDuration("7-day")}
                >
                  7-Day Itinerary
                </button>
              </div>
            </div>

            {/* Itinerary Title Row */}
            <div className={styles.itineraryTitleRow}>
              <h2 className={styles.itineraryTitle}>
                {activeItinerary?.title}
              </h2>
              <div className={styles.itineraryActions}>
                {/* <button type="button" className={styles.itineraryActionBtn}>
                  <img
                    src="/icons/whatsapp.svg"
                    alt="WhatsApp"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Send Itinerary</span>
                </button> */}
                <button
                  type="button"
                  className={styles.itineraryActionBtn}
                  onClick={handleDownload}
                >
                  <img
                    src="/icons/download.svg"
                    alt="Download"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Download Itinerary</span>
                </button>
                {/* <button type="button" className={styles.itineraryActionBtn}>
                  <img
                    src="/icons/email.svg"
                    alt="Email"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Email Itinerary</span>
                </button> */}
                <button
                  type="button"
                  className={styles.itineraryActionBtn}
                  onClick={() => handleCall()}
                >
                  <img
                    src="/icons/headphone.svg"
                    alt="Talk to Experts"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Talk to Experts</span>
                </button>
              </div>
            </div>

            {/* CTA Buttons Row */}
            <div className={styles.ctaButtonsRow}>
              <CTAButtonV2
                text="Book My Experience"
                variant="orange"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.open(
                      "https://www.campspot.com/book/americas-outdoor-adventure-park",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
              />
              <CTAButtonV2
                text="Get in Touch with us"
                variant="white"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.href = "/en/contact-us";
                  }
                }}
              />
            </div>

            {/* Itinerary Content */}
            {activeItinerary?.days.map((day, index) => (
              <div key={index} className={styles.itineraryContainer}>
                {/* Day label */}
                <div className={styles.dayContainer}>{day.num}</div>

                <div className={styles.itineraryDetails}>
                  {/* Header */}
                  <div className={styles.headerTxt}>{day.header}</div>

                  <div className={styles.dayDetailsWrapper}>
                    {/* COMBINED LEFT & MIDDLE: One loop to keep rows aligned */}
                    <div
                      className={styles.detailsText}
                      style={{ gridColumn: "span 2" }}
                    >
                      <div className="w-full">
                        {day.descriptions.map((desc, idx) => {
                          // 1. Don't display empty time slots
                          if (!day.times[idx] || day.times[idx].trim() === "")
                            return null;

                          return (
                            <div
                              key={idx}
                              className="flex items-stretch w-full border-b border-gray-400 last:border-0"
                            >
                              {/* TIME COLUMN: Fixed width to prevent the 'staggered' look in image_2f9d1f.png */}
                              <div className="bg-[#FFF5EA] w-[180px] min-w-[180px] p-6 flex flex-col justify-start items-start">
                                <div className="flex items-center gap-2">
                                  <span className="material-symbols-outlined text-[#E48109] text-xl">
                                    schedule
                                  </span>
                                  <span className="text-xs font-semibold whitespace-nowrap text-[#494745]">
                                    {day.times[idx]}
                                  </span>
                                </div>
                              </div>

                              {/* TEXT COLUMN */}
                              <div className="flex-1 py-6 px-8 flex flex-col justify-start bg-white">
                                <p className="text-[#494745] font-poppins leading-relaxed m-0">
                                  {desc.text}
                                </p>

                                {desc.list && (
                                  <ul className="list-disc pl-5 mt-4 font-semibold text-[#494745] space-y-2">
                                    {desc.list.map(
                                      (activity: string, i: number) => (
                                        <li key={i}>{activity}</li>
                                      )
                                    )}
                                  </ul>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* RIGHT – IMAGES (Remains on the right) */}
                    <div className={styles.activityImageWrapper}>
                      <img
                        src="/images/itineraries/itinerary-1.png"
                        alt="Activity"
                      />
                      <img
                        src="/images/itineraries/itinerary-2.png"
                        alt="Activity"
                      />
                      <img
                        src="/images/itineraries/itinerary-2.png"
                        alt="Activity"
                      />
                      <img
                        src="/images/itineraries/itinerary-4.png"
                        alt="Activity"
                      />
                      <img
                        src="/images/itineraries/itinerary-1.png"
                        alt="Activity"
                      />
                      <img
                        src="/images/itineraries/itinerary-5.png"
                        alt="Activity"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ScenicFooterBlock />
      </main>
    </div>
  );
}

export default function ItinerariesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ItinerariesPageContent />
    </Suspense>
  );
}
