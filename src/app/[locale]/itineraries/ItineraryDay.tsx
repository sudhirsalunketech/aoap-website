"use client";

import { useEffect, useRef } from "react";

import ItineraryDayContent from "@/components/itineraries/ItineraryDayContent";
import ItineraryDayHeader from "@/components/itineraries/ItineraryDayHeader";

import { cn } from "@/lib/utils";

import type { ItineraryDayData } from "@/types/itinerary";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(isOpen);

  useEffect(() => {
    if (!isMobile) return;

    if (isOpen && !wasOpenRef.current) {
      requestAnimationFrame(() => {
        containerRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }

    wasOpenRef.current = isOpen;
  }, [isMobile, isOpen]);

  const toggleAccordion = () => {
    if (isMobile) onToggle();
  };

  return (
    <div ref={containerRef} className={styles.itineraryContainer}>
      {isMobile && (
        <div
          className={cn(
            styles.mobileAccordionHeader,
            isOpen
              ? styles.mobileAccordionHeaderOpen
              : styles.mobileAccordionHeaderClosed
          )}
          onClick={toggleAccordion}
        >
          <div className={styles.mobileDayBadge}>
            Day {""}
            {day.num}
          </div>
          <div className={styles.mobileTitleBox}>
            <div className="flex-1">
              <ItineraryDayHeader
                day={day}
                checkoutNoteClassName={styles.checkoutNote}
              />
            </div>
            <span
              className={cn(
                "material-symbols-outlined",
                styles.chevron,
                isOpen && styles.rotated
              )}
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
