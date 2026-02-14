"use client";

import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
import Image from "next/image";
import React from "react";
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
        {/* Megaphone Icon */}
        <Image
          src="/images/megaphone.gif"
          alt="Announcement"
          width={24}
          height={24}
          className="w-5 h-5 shrink-0"
          unoptimized
        />

        {/* All ATV Trails Open */}
        <span className={styles.announcementText}>All Trails Open</span>

        {/* Right arrow icon */}
        <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" />

        {/* Lazy River Open */}
        <span className={styles.announcementText}>
          Lazy River Opening May 1st.
        </span>

        {/* Right arrow icon */}
        <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" />

        {/* Cabins 70% Booked */}
        <span className={styles.announcementText}>Cabins 70% Booked</span>
      </div>
    </div>
  );
}
