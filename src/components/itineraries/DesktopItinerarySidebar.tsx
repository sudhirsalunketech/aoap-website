"use client";

import { useEffect, useState } from "react";

import styles from "@/app/[locale]/itineraries/itineraries.module.scss";
import ItineraryDayContent from "@/components/itineraries/ItineraryDayContent";

import { cn } from "@/lib/utils";

import type { ItineraryDayData } from "@/types/itinerary";

interface DesktopItinerarySidebarProps {
  days: ItineraryDayData[];
}

export default function DesktopItinerarySidebar({
  days,
}: DesktopItinerarySidebarProps) {
  const [activeDayIndex, setActiveDayIndex] = useState(0);

  useEffect(() => {
    setActiveDayIndex(0);
  }, [days]);

  const activeDay = days[activeDayIndex] ?? days[0];

  if (!activeDay) return null;

  return (
    <div className={styles.desktopItineraryLayout}>
      <nav className={styles.desktopDaySidebar} aria-label="Itinerary days">
        {days.map((day, index) => (
          <button
            key={`${day.num}-${index}`}
            type="button"
            className={cn(
              styles.sidebarDayBadge,
              activeDayIndex === index && styles.sidebarDayBadgeActive
            )}
            onClick={() => setActiveDayIndex(index)}
            aria-current={activeDayIndex === index ? "true" : undefined}
          >
            Day{""} {day.num}
          </button>
        ))}
      </nav>

      <div className={styles.desktopDayPanel}>
        <ItineraryDayContent day={activeDay} />
      </div>
    </div>
  );
}
