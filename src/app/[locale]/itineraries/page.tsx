"use client";
import Image from "next/image";
import React, { Suspense, useEffect, useMemo, useState } from "react";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import ItineraryDay from "./ItineraryDay";
import { ITINERARY_DATA } from "./itineraries.data";
import styles from "./itineraries.module.scss";

import { useMobile } from "@/hooks/useMobile";
import { CAMPSPOT_URL, PHONE_NUMBER } from "@/lib/constants/common";
import { CATEGORY_TABS } from "@/lib/constants/itineraryCategoryTabs";
import { showToast } from "@/lib/toast";
import {
  ITINERARY_DURATIONS,
  ItineraryCategory,
  ItineraryDuration,
} from "@/types/itinerary";

function ItinerariesPageContent() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(
    ItineraryCategory.ThrillSeekers
  );
  const [activeDuration, setActiveDuration] = useState(
    ItineraryDuration.ThreeDay
  );

  const handleCall = () => {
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
      const categoryMap: Record<ItineraryCategory, string> = {
        [ItineraryCategory.ThrillSeekers]: "thrill-seekers",
        [ItineraryCategory.Family]: "family",
        [ItineraryCategory.Couples]: "couple",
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

  const activeItinerary = useMemo(
    () => ITINERARY_DATA[activeCategory][activeDuration],
    [activeCategory, activeDuration]
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow =
      isMobileMenuOpen && isMobile ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen, isMobile]);

  const openBooking = () =>
    window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");

  return (
    <div className={`${styles.itinerariesPage} ${styles.pagerWrapper}`}>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <main>
        <HeroHeaderSectionV2
          bgImage="/images/itineraries/itineraries-hero.webp"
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

        <section className={`${styles.itinerarySection} !mt-6`}>
          <div className={styles.itineraryWaves} />
          <div className={styles.itineraryBorderTop} />
          <div className={`${styles.itineraryBorderBottom} !md:mt-[-1px]`} />

          <div className={styles.categoryTabsWrapper}>
            {CATEGORY_TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={`mr-2 ${styles.categoryTab} ${activeCategory === id ? styles.categoryTabActive : ""}`}
                onClick={() => setActiveCategory(id)}
              >
                <span className={styles.categoryTabIcon}>
                  <Icon />
                </span>
                <span className={styles.categoryTabText}>{label}</span>
              </button>
            ))}
          </div>

          <div className={styles.itineraryParentWrapper}>
            <div className={styles.durationTabsHeader}>
              <div className={styles.durationTabsWrapper}>
                {ITINERARY_DURATIONS.map((duration) => (
                  <button
                    key={duration}
                    type="button"
                    className={`${styles.durationTab} ${activeDuration === duration ? styles.durationTabActive : ""}`}
                    onClick={() => setActiveDuration(duration)}
                  >
                    {duration} Itinerary
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.itineraryTitleRow}>
              <h2 className={styles.itineraryTitle}>{activeItinerary.title}</h2>
              <div className={styles.itineraryActions}>
                {/* <button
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
                </button> */}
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
                showAnimation={true}
                onClick={openBooking}
              />
              <CTAButtonV2
                text="Get in Touch with us"
                variant="white"
                showAnimation={true}
                onClick={() => (window.location.href = "/contact-us")}
              />
            </div>

            {activeItinerary.days.map((day, index) => (
              <ItineraryDay key={index} day={day} isMobile={isMobile} />
            ))}
            <div className={`!flex md:!hidden !mb-2 ${styles.ctaButtonsRow} `}>
              <CTAButtonV2
                text="Book My Experience"
                variant="orange"
                showAnimation={true}
                onClick={openBooking}
              />
              <CTAButtonV2
                text="Get in Touch with us"
                variant="white"
                showAnimation={true}
                onClick={() => (window.location.href = "/contact-us")}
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
