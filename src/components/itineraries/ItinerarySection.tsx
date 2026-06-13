"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import ItineraryDay from "@/app/[locale]/itineraries/ItineraryDay";
import { ITINERARY_DATA } from "@/app/[locale]/itineraries/itineraries.data";
import styles from "@/app/[locale]/itineraries/itineraries.module.scss";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import DesktopItinerarySidebar from "@/components/itineraries/DesktopItinerarySidebar";

import { useMobile } from "@/hooks/useMobile";
import { CAMPSPOT_URL, PHONE_NUMBER } from "@/lib/constants/common";
import { CATEGORY_TABS } from "@/lib/constants/itineraryCategoryTabs";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

import {
  ITINERARY_DURATIONS,
  ItineraryCategory,
  ItineraryDuration,
} from "@/types/itinerary";

interface ItinerarySectionProps {
  /** Use left sidebar day tabs with content panel on desktop (homepage layout) */
  desktopCollapsible?: boolean;
  /** Optional section heading shown above the green itinerary block */
  heading?: string;
  /** Optional subheading shown below the heading */
  subheading?: string;
  className?: string;
}

export default function ItinerarySection({
  desktopCollapsible = false,
  heading,
  subheading,
  className,
}: ItinerarySectionProps) {
  const isMobile = useMobile();
  const [activeCategory, setActiveCategory] = useState(
    ItineraryCategory.Family
  );
  const [activeDuration, setActiveDuration] = useState(
    ItineraryDuration.ThreeDay
  );
  const [openMobileDayIndex, setOpenMobileDayIndex] = useState(0);

  useEffect(() => {
    setOpenMobileDayIndex(0);
  }, [activeCategory, activeDuration]);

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

  const activeItinerary = useMemo(
    () => ITINERARY_DATA[activeCategory][activeDuration],
    [activeCategory, activeDuration]
  );

  const openBooking = () =>
    window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");

  return (
    <>
      {(heading || subheading) && (
        <div className={styles.homepageHeadingWrapper}>
          {heading && <h2 className={styles.homepageHeading}>{heading}</h2>}
          {subheading && (
            <p className={styles.homepageSubheading}>{subheading}</p>
          )}
        </div>
      )}

      <section
        className={cn(
          styles.itinerarySection,
          desktopCollapsible && styles.itinerarySectionHomepage,
          className
        )}
      >
        {!desktopCollapsible && (
          <>
            <div className={styles.itineraryWaves} />
            <div className={styles.itineraryBorderTop} />
            <div
              className={cn(styles.itineraryBorderBottom, "!md:mt-[-1px]")}
            />
          </>
        )}

        <div
          className={cn(
            styles.categoryTabsWrapper,
            desktopCollapsible && styles.categoryTabsWrapperHomepage
          )}
        >
          {CATEGORY_TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={cn(
                (!desktopCollapsible || isMobile) && "mr-2",
                styles.categoryTab,
                activeCategory === id && styles.categoryTabActive
              )}
              onClick={() => setActiveCategory(id)}
            >
              <span className={styles.categoryTabIcon}>
                <Icon />
              </span>
              <span className={styles.categoryTabText}>{label}</span>
            </button>
          ))}
        </div>

        <div
          className={cn(
            styles.itineraryParentWrapper,
            desktopCollapsible && styles.itineraryParentWrapperHomepage
          )}
        >
          <div className={styles.durationTabsHeader}>
            <div className={styles.durationTabsWrapper}>
              {ITINERARY_DURATIONS.map((duration) => (
                <button
                  key={duration}
                  type="button"
                  className={cn(
                    styles.durationTab,
                    activeDuration === duration && styles.durationTabActive
                  )}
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
                <span>Call Your Concierge</span>
              </button>
            </div>
          </div>

          <div className={cn("hidden md:!flex", styles.ctaButtonsRow)}>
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

          {desktopCollapsible && !isMobile ? (
            <DesktopItinerarySidebar
              key={`${activeCategory}-${activeDuration}`}
              days={activeItinerary.days}
            />
          ) : (
            activeItinerary.days.map((day, index) => (
              <ItineraryDay
                key={`${activeCategory}-${activeDuration}-${index}`}
                day={day}
                isMobile={isMobile}
                isOpen={!isMobile || openMobileDayIndex === index}
                onToggle={() =>
                  setOpenMobileDayIndex((prev) => (prev === index ? -1 : index))
                }
              />
            ))
          )}

          <div className={cn("mb-2 flex md:!hidden", styles.ctaButtonsRow)}>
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
    </>
  );
}
