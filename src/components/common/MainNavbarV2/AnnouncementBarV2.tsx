"use client";

import { LockKeyhole, Volume2 } from "lucide-react";
import React from "react";

import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
import styles from "./MainNavbarV2.module.scss";

type AnnouncementBarV2Props = {
  className?: string;
};

/**
 * AnnouncementBarV2 - A simple, non-sticky announcement bar
 * This component scrolls with the page content (not fixed/sticky).
 * It's hidden when the sticky header is active.
 */
export default function AnnouncementBarV2({
  className = "",
}: AnnouncementBarV2Props) {
  return (
    <div
      className={`w-full text-white rounded-bl-2xl rounded-br-2xl ${styles.announcementBar} ${className}`}
    >
      <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-4 h-9">
        <Volume2 className="w-4 h-4 shrink-0 text-white" aria-hidden />

        {/* All ATV Trails Open */}
        <span className={styles.announcementText}>All Trails Open</span>

        {/* Right arrow icon */}
        {/* <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" /> */}

        {/* Lazy River Open */}
        {/* <span className={styles.announcementText}>
          Lazy River Opening May 1st.
        </span> */}

        {/* Right arrow icon */}
        <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" />
        {/* Cabins 70% Booked */}
        <span className="inline-flex items-center gap-1">
          <LockKeyhole className="w-3 h-3 shrink-0 text-white" />
          <span className={styles.announcementText}>
            Summer Dates Filling Fast • Check Availability
          </span>
        </span>
      </div>
    </div>
  );
}
