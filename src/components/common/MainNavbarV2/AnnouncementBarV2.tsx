"use client";

import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
import React from "react";
import styles from "./MainNavbarV2.module.scss";

function MegaphoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={20}
      height={20}
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M3 10v4c0 .55.45 1 1 1h3l5 4V5L7 9H4c-.55 0-1 .45-1 1zm13.5 3c1.38 0 2.5-1.34 2.5-3s-1.12-3-2.5-3c-.17 0-.34.02-.5.05V17c.16-.03.33-.05.5-.05z"
      />
    </svg>
  );
}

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
        <MegaphoneIcon className="w-5 h-5 shrink-0 text-white" aria-hidden />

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
        <span className={styles.announcementText}>Cabins 70% Booked</span>
      </div>
    </div>
  );
}
