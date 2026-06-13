import Image from "next/image";

import styles from "@/app/[locale]/itineraries/itineraries.module.scss";
import ItineraryDayHeader from "@/components/itineraries/ItineraryDayHeader";

import { cn, formatItineraryTime } from "@/lib/utils";

import type { ItineraryDayData } from "@/types/itinerary";

interface ItineraryDayContentProps {
  day: ItineraryDayData;
  showHeader?: boolean;
}

export default function ItineraryDayContent({
  day,
  showHeader = true,
}: ItineraryDayContentProps) {
  const visibleItems = day.descriptions
    .map((desc, idx) => ({ desc, idx }))
    .filter(({ idx }) => day.times[idx] && day.times[idx].trim() !== "");

  return (
    <div className={styles.itineraryDetails}>
      {showHeader && (
        <div className={styles.headerTxt}>
          <ItineraryDayHeader
            day={day}
            checkoutNoteClassName={styles.checkoutNote}
          />
        </div>
      )}

      <div className={styles.dayDetailsWrapper}>
        <div className={styles.detailsText}>
          <div className={styles.itineraryRowsContainer}>
            {visibleItems.map(({ desc, idx }) => (
              <div key={idx} className={styles.itineraryRowItem}>
                <div className={styles.timeColumnCell}>
                  <div className={styles.timeIconRow}>
                    <span
                      className={cn(
                        "material-symbols-outlined",
                        styles.clockIcon
                      )}
                    >
                      schedule
                    </span>
                    <span className={styles.timeLabel}>
                      {formatItineraryTime(day.times[idx])}
                    </span>
                  </div>
                </div>
                <div className={styles.descriptionCell}>
                  <p className={styles.descriptionText}>{desc.text}</p>
                  {desc.list && (
                    <ul className={styles.decimalList}>
                      {desc.list.map((activity: string, i: number) => (
                        <li key={i}>{activity}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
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
  );
}
