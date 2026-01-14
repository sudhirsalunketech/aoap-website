"use client";

import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
import Image from "next/image";
import React from "react";
import styles from "./styles/AnnouncementBar.module.scss";

type AnnouncementBarProps = {
  isMobile: boolean;
  activeMenu?: string | null;
  isSticky?: boolean;
};

export default function AnnouncementBar({
  isMobile,
  activeMenu,
  isSticky = true,
}: AnnouncementBarProps) {
  if (isMobile) {
    return null;
  }

  const isDropdownActive = Boolean(activeMenu);

  const positionClasses = isSticky
    ? isDropdownActive
      ? "fixed top-0 left-0 right-0 w-full z-[60]"
      : "fixed top-0 left-0 right-0 w-full z-40"
    : "relative w-full z-40";

  return (
    <div
      className={`text-white ${styles.announcementBarContainer} ${positionClasses} rounded-bl-2xl rounded-br-2xl`}
    >
      <div
        className={`px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-4 h-9 ${styles.announcementBarInner}`}
      >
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
        {/* <span className="text-announcement">All ATV Trails Open</span> */}

        {/* Right arrow icon */}
        <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" />

        {/* Lazy River Open */}
        <span className="text-announcement">Lazy River Open</span>

        {/* Right arrow icon */}
        <ArrowCircleRight className="w-3 h-3 shrink-0 text-white" />

        {/* Cabins 70% Booked */}
        <span className="text-announcement">Cabins 70% Booked</span>
      </div>
    </div>
  );
}
