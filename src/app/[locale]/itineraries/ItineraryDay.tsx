import Image from "next/image";
import React, { useState } from "react";
import styles from "./itineraries.module.scss";

interface Description {
  text: string;
  list?: string[];
}

interface DayData {
  num: string;
  header: string;
  times: string[];
  descriptions: Description[];
  images: string[];
  checkoutNote?: string;
}

interface ItineraryDayProps {
  day: DayData;
  isMobile: boolean;
}

/** Normalise a time string: space before AM/PM, uppercase, spaces around dashes */
const formatTime = (time: string): string => {
  let t = time;
  // Insert space before am/pm (case-insensitive) and uppercase it
  t = t.replace(/(\d)\s*(am|pm)/gi, (_, d, ap) => `${d} ${ap.toUpperCase()}`);
  // Remove duplicate AM/PM e.g. "9:00 PM PM" → "9:00 PM"
  t = t.replace(/(AM|PM)\s+(AM|PM)/gi, "$1");
  // Ensure exactly one space around en-dash (–)
  t = t.replace(/\s*\u2013\s*/g, " \u2013 ");
  // Ensure exactly one space around hyphen (-) between digits
  t = t.replace(/(\d)\s*-\s*(\d)/g, "$1 - $2");
  return t;
};

const ItineraryDay = ({ day, isMobile }: ItineraryDayProps) => {
  // Toggle state
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    if (isMobile) setIsOpen(!isOpen);
  };

  // Parse header to separate checkout time with text-lg styling
  const renderHeader = (header: string) => {
    // Use checkoutNote field if available, otherwise parse from header
    const checkoutText = day.checkoutNote;
    const isCheckoutDay =
      header === "CHECKOUT DAY" || header.match(/^CHECKOUT DAY/);

    if (isCheckoutDay && checkoutText) {
      return (
        <div className="flex flex-col">
          <span>{header}</span>
          <span className={styles.checkoutNote}>({checkoutText})</span>
        </div>
      );
    }

    // Fallback: parse from header for backward compatibility
    const checkoutMatch = header.match(/^(CHECKOUT DAY)\s*\((.+)\)$/);
    if (checkoutMatch) {
      const [, mainText, checkoutTextFromHeader] = checkoutMatch;
      return (
        <div className="flex flex-col">
          <span>{mainText}</span>
          <span className={styles.checkoutNote}>
            ({checkoutTextFromHeader})
          </span>
        </div>
      );
    }
    return header;
  };

  return (
    <div className={styles.itineraryContainer}>
      {/* 1. MOBILE ONLY ACCORDION HEADER */}
      {isMobile && (
        <div className={styles.mobileAccordionHeader} onClick={toggleAccordion}>
          <div className={styles.mobileDayBadge}>
            Day {""}
            {day.num}
          </div>
          <div className={styles.mobileTitleBox}>
            <div style={{ flex: 1 }}>{renderHeader(day.header)}</div>
            <span
              className={`material-symbols-outlined ${styles.chevron} ${isOpen ? styles.rotated : ""}`}
            >
              expand_more
            </span>
          </div>
        </div>
      )}

      {/* 2. MAIN CONTENT (Wrapped in isOpen logic) */}
      {(!isMobile || isOpen) && (
        <>
          {/* Desktop-only static elements */}
          {!isMobile && (
            <div className={styles.dayContainer}>
              Day{""} {day.num}
            </div>
          )}

          <div className={styles.itineraryDetails}>
            {!isMobile && (
              <div className={styles.headerTxt}>{renderHeader(day.header)}</div>
            )}

            <div className={styles.dayDetailsWrapper}>
              <div className={styles.detailsText}>
                <div className={styles.itineraryRowsContainer}>
                  {(() => {
                    const visibleItems = day.descriptions
                      .map((desc, idx) => ({ desc, idx }))
                      .filter(
                        ({ idx }) =>
                          day.times[idx] && day.times[idx].trim() !== ""
                      );
                    return (
                      <>
                        {visibleItems.map(({ desc, idx }) => (
                          <div key={idx} className={styles.itineraryRowItem}>
                            <div className={styles.timeColumnCell}>
                              <div className={styles.timeIconRow}>
                                <span
                                  className={`material-symbols-outlined ${styles.clockIcon}`}
                                >
                                  schedule
                                </span>
                                <span className={styles.timeLabel}>
                                  {formatTime(day.times[idx])}
                                </span>
                              </div>
                            </div>
                            <div className={styles.descriptionCell}>
                              <p className={styles.descriptionText}>
                                {desc.text}
                              </p>
                              {desc.list && (
                                <ul className={styles.decimalList}>
                                  {desc.list.map(
                                    (activity: string, i: number) => (
                                      <li key={i}>{activity}</li>
                                    )
                                  )}
                                </ul>
                              )}
                            </div>
                          </div>
                        ))}
                      </>
                    );
                  })()}
                </div>
              </div>

              <div className={styles.activityImageWrapper}>
                {day.images.map((imgSrc, i) => (
                  <Image
                    key={i}
                    src={imgSrc}
                    alt="Activity"
                    width={140}
                    height={140}
                    className="object-cover"
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ItineraryDay;
