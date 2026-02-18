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
            {day.header}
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
            {!isMobile && <div className={styles.headerTxt}>{day.header}</div>}

            {/* From here down is your EXACT original layout code */}
            <div className={styles.dayDetailsWrapper}>
              <div
                className={styles.detailsText}
                style={{ gridColumn: "span 2" }}
              >
                <div className="w-full flex-1 flex flex-col rounded-xl overflow-hidden">
                  {(() => {
                    const visibleItems = day.descriptions
                      .map((desc, idx) => ({ desc, idx }))
                      .filter(
                        ({ idx }) =>
                          day.times[idx] && day.times[idx].trim() !== ""
                      );
                    return (
                      <>
                        {visibleItems.map(({ desc, idx }, vi) => {
                          const isFirst = vi === 0;
                          const isLast = vi === visibleItems.length - 1;
                          return (
                            <div
                              key={idx}
                              className="flex items-stretch w-full border-b border-gray-200 last:border-0 last:flex-1"
                            >
                              <div
                                className={`bg-[#FFF5EA] w-[130px] sm:w-[130px] md:w-[180px] min-w-[133px] sm:min-w-[130px] md:min-w-[180px] p-2 sm:p-6 flex flex-col justify-start items-start ${isFirst ? "rounded-tr-xl" : ""} ${isLast ? "rounded-br-xl" : ""}`}
                              >
                                <div className="flex flex-row items-center flex-nowrap gap-1 sm:gap-2 w-full rounded-xl">
                                  {/* CLOCK ICON FIX: Use !important via square brackets and flex-shrink-0 */}
                                  <span
                                    className="material-symbols-outlined text-[#E48109] !text-[12px] sm:!text-[16px] md:!text-[20px] flex-shrink-0 leading-none"
                                    style={{
                                      fontSize: isMobile ? "12px" : "20px",
                                    }} // Inline fallback to ensure it sticks
                                  >
                                    schedule
                                  </span>

                                  <span className="text-[12px] max-sm:text-xs font-semibold whitespace-normal text-[#333333] leading-normal">
                                    {formatTime(day.times[idx])}
                                  </span>
                                </div>
                              </div>
                              <div className="text-[12px] md:text-[14px] flex-1 py-6 px-8 flex flex-col gap-2 justify-start bg-white">
                                <p className="text-[#494745] font-poppins leading-relaxed">
                                  {desc.text}
                                </p>
                                {desc.list && (
                                  <ul
                                    className={`pl-5 mt-4 font-semibold text-[#494745] space-y-2 ${styles.decimalList}`}
                                  >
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
