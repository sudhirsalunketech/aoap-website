import type { ItineraryDayData } from "@/types/itinerary";
import React from "react";

import ItineraryDayContent from "@/components/itineraries/ItineraryDayContent";
import { renderItineraryDayHeader } from "@/components/itineraries/itineraryDayUtils";
import styles from "./itineraries.module.scss";

interface ItineraryDayProps {
  day: ItineraryDayData;
  isMobile: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

const ItineraryDay = ({
  day,
  isMobile,
  isOpen,
  onToggle,
}: ItineraryDayProps) => {
  const toggleAccordion = () => {
    if (isMobile) onToggle();
  };

  return (
    <div className={styles.itineraryContainer}>
      {isMobile && (
        <div
          className={`${styles.mobileAccordionHeader} ${isOpen ? styles.mobileAccordionHeaderOpen : styles.mobileAccordionHeaderClosed}`}
          onClick={toggleAccordion}
        >
          <div className={styles.mobileDayBadge}>
            Day {""}
            {day.num}
          </div>
          <div className={styles.mobileTitleBox}>
            <div style={{ flex: 1 }}>
              {renderItineraryDayHeader(day, styles.checkoutNote)}
            </div>
            <span
              className={`material-symbols-outlined ${styles.chevron} ${isOpen ? styles.rotated : ""}`}
            >
              expand_more
            </span>
          </div>
        </div>
      )}

      {!isMobile && (
        <div className={styles.dayContainer}>
          Day{""} {day.num}
        </div>
      )}

      {(!isMobile || isOpen) && <ItineraryDayContent day={day} />}
    </div>
  );
};

export default ItineraryDay;
