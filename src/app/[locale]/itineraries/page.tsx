"use client";
import { useMobile } from "@/hooks/useMobile";
import { showToast } from "@/lib/toast";
import Image from "next/image"; // Imported for use
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import ItineraryDay from "./ItineraryDay";
import { ITINERARY_DATA } from "./itineraries.data";

// Itinerary Icons
import CouplesIcon from "@/components/icons/itineraries/CouplesIcon";
import FamilyIcon from "@/components/icons/itineraries/FamilyIcon";
import ThrillSeekerIcon from "@/components/icons/itineraries/ThrillSeekerIcon";

// CTA Button
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import smokeAnimation from "../../../../public/icons/smoke.json";

import MobileSidebar from "@/components/MobileSidebar";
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

  const handleCall = () => {
    const PHONE_NUMBER = "+18886604620";
    window.location.href = `tel:${PHONE_NUMBER}`;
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
      const categoryMap: Record<CategoryType, string> = {
        "thrill-seekers": "thrill-seekers",
        family: "family",
        couples: "couple",
      };
      const fileName = `${categoryMap[activeCategory]}-${activeDuration}-itinerary.pdf`;
      const S3_BASE_URL = process.env.NEXT_PUBLIC_S3_BASE_URL;
      const filePath = `${S3_BASE_URL}/${fileName}`;

      const link = document.createElement("a");
      link.href = filePath;
      link.setAttribute("download", fileName);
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
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <main>
        <HeroHeaderSectionV2
          bgImage="/images/itineraries/itineraries-hero.png"
          heading="Example Itineraries for Every Kind of Explorer"
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        >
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
                traveling with the whole crew.
              </p>
            </div>
          </div>
        </HeroHeaderSectionV2>

        <section
          ref={itinerarySectionRef}
          className={`${styles.itinerarySection} !mt-6`}
        >
          <div className={styles.itineraryWaves} />
          <div className={styles.itineraryBorderTop} />
          <div className={`${styles.itineraryBorderBottom} !md:mt-[-1px]`} />

          {/* Category Tabs */}
          <div className={styles.categoryTabsWrapper}>
            <button
              type="button"
              className={`mr-2 ${styles.categoryTab} ${activeCategory === "thrill-seekers" ? styles.categoryTabActive : ""}`}
              onClick={() => setActiveCategory("thrill-seekers")}
            >
              <span className={styles.categoryTabIcon}>
                <ThrillSeekerIcon />
              </span>
              <span className={styles.categoryTabText}>For Thrill Seekers</span>
            </button>

            <button
              type="button"
              className={`mr-2 ${styles.categoryTab} ${activeCategory === "family" ? styles.categoryTabActive : ""}`}
              onClick={() => setActiveCategory("family")}
            >
              <span className={styles.categoryTabIcon}>
                <FamilyIcon />
              </span>
              <span className={styles.categoryTabText}>For Family</span>
            </button>

            <button
              type="button"
              className={`${styles.categoryTab} ${activeCategory === "couples" ? styles.categoryTabActive : ""}`}
              onClick={() => setActiveCategory("couples")}
            >
              <span className={styles.categoryTabIcon}>
                <CouplesIcon />
              </span>
              <span className={styles.categoryTabText}>For Couples</span>
            </button>
          </div>

          <div className={styles.itineraryParentWrapper}>
            <div className={styles.durationTabsHeader}>
              <div className={styles.durationTabsWrapper}>
                {(["3-day", "5-day", "7-day"] as DurationType[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`${styles.durationTab} ${activeDuration === d ? styles.durationTabActive : ""}`}
                    onClick={() => setActiveDuration(d)}
                  >
                    {d} Itinerary
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.itineraryTitleRow}>
              <h2 className={styles.itineraryTitle}>
                {activeItinerary?.title}
              </h2>
              <div className={styles.itineraryActions}>
                <button
                  type="button"
                  className={styles.itineraryActionBtn}
                  onClick={handleDownload}
                >
                  <Image
                    src="/icons/download.svg"
                    alt="Download"
                    width={20}
                    height={20}
                    className={styles.itineraryActionIcon}
                  />
                  <span>Download Itinerary</span>
                </button>
                <button
                  type="button"
                  className={styles.itineraryActionBtn}
                  onClick={handleCall}
                >
                  <Image
                    src="/icons/headphone.svg"
                    alt="Talk to Experts"
                    width={20}
                    height={20}
                    className={styles.itineraryActionIcon}
                  />
                  <span>Talk to Experts</span>
                </button>
              </div>
            </div>

            <div className={`md:!flex !hidden ${styles.ctaButtonsRow} `}>
              <CTAButtonV2
                text="Book My Experience"
                variant="orange"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() =>
                  window.open(
                    "https://www.campspot.com/book/americas-outdoor-adventure-park",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              />
              <CTAButtonV2
                text="Get in Touch with us"
                variant="white"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() => (window.location.href = "/en/contact-us")}
              />
            </div>

            {activeItinerary?.days.map((day, index) => (
              <ItineraryDay key={index} day={day} isMobile={isMobile} />
            ))}
            <div className={`!flex md:!hidden !mb-2 ${styles.ctaButtonsRow} `}>
              <CTAButtonV2
                text="Book My Experience"
                variant="orange"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() =>
                  window.open(
                    "https://www.campspot.com/book/americas-outdoor-adventure-park",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              />
              <CTAButtonV2
                text="Get in Touch with us"
                variant="white"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() => (window.location.href = "/en/contact-us")}
              />
            </div>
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
