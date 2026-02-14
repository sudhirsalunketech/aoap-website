"use client";

import CalendarIcon from "@/components/icons/CalendarIcon";
import ContactIcon from "@/components/icons/ContactIcon";
import FAQsIcon from "@/components/icons/FAQsIcon";
import MapsIcon from "@/components/icons/MapsIcon";
import WaiverIcon from "@/components/icons/WaiverIcon";
import WeatherIcon from "@/components/icons/WeatherIcon";
import Image from "next/image";
import React from "react";
import styles from "./Sidebar.module.scss";
import Link from "next/link";
import { WAIVER_URL } from "@/lib/constants/common";

type SidebarProps = {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

export default function Sidebar({ className, style, children }: SidebarProps) {
  const navItemClass =
    "flex flex-col items-center justify-center cursor-pointer w-[43px] h-[45px] hover:bg-[#694B3A] hover:rounded-sm transition-colors";

  // Get current date and format it
  const getFormattedDate = () => {
    const now = new Date();
    const months = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];
    const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    const month = months[now.getMonth()];
    const day = now.getDate();
    const dayOfWeek = daysOfWeek[now.getDay()];

    // Get ordinal suffix
    const getOrdinalSuffix = (num: number) => {
      const j = num % 10;
      const k = num % 100;
      if (j === 1 && k !== 11) return "st";
      if (j === 2 && k !== 12) return "nd";
      if (j === 3 && k !== 13) return "rd";
      return "th";
    };

    return {
      month,
      day,
      ordinal: getOrdinalSuffix(day),
      dayOfWeek,
    };
  };

  const { month, day, ordinal, dayOfWeek } = getFormattedDate();

  return (
    <aside
      className={`sticky top-0 flex flex-col items-center pt-4 ${styles.sidebar} ${className}`}
      style={style}
    >
      {/* Date and Day */}
      <div className="text-center text-white mt-3">
        <div className="text-sidebar-date text-sidebar">
          <div className="font-semibold">
            {month} {day}
            <sup className="ml-[1px]">{ordinal}</sup>
          </div>
          <div className="text-uppercase">{dayOfWeek}</div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-sidebar"></div>

      {/* Weather Information */}
      {/* <div className="text-center text-white">
        <div className="text-sidebar">82°F</div>
        <div className="text-sidebar">Partial</div>
        <div className="text-sidebar">Clouds</div>
        <div className="mt-0">
          <WeatherIcon className={`mx-auto ${styles.icon}`} />
        </div>
      </div> */}

      {/* Divider */}
      {/* <div className="divider-sidebar"></div> */}

      {/* Main Navigation Items */}
      <div className="flex text-[8px] flex-col items-center gap-5">
        {/* <Link href="#" className={navItemClass}>
          <CalendarIcon />
          <span className="text-white">EVENTS &apos;25</span>
        </Link> */}

        <Link
          href={WAIVER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={navItemClass}
        >
          <WaiverIcon />
          <span className="text-white">WAIVER</span>
        </Link>

        <Link href="/en/maps-and-directions" className={navItemClass}>
          <MapsIcon className={styles.icon} />
          <span className="text-white">MAPS</span>
        </Link>

        <Link href="/en/contact-us" className={navItemClass}>
          <ContactIcon className={styles.icon} />
          <span className="text-white">CONTACT</span>
        </Link>

        <Link href="/en/faqs" className={navItemClass}>
          <FAQsIcon className={styles.icon} />
          <span className="text-white">FAQS</span>
        </Link>
      </div>

      {/* Divider */}
      <div className="divider-sidebar"></div>

      {/* Social Media Links */}
      <div className="flex flex-col items-center">
        {/* Facebook */}
        <Link
          href="https://www.facebook.com/aoapark/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center cursor-pointer w-[42px] h-[42px] rounded-sm hover:bg-[#694B3A] transition-colors"
        >
          <Image
            src="/icons/sidebar-facebook.svg"
            alt="Facebook"
            width={10}
            height={10}
            className="w-[8px] h-[6px]"
          />
        </Link>

        {/* Instagram */}
        <Link
          href="https://www.instagram.com/americasoutdooradventurepark/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center cursor-pointer w-[42px] h-[42px] rounded-sm hover:bg-[#694B3A] transition-colors"
        >
          <Image
            src="/icons/sidebar-instagram.svg"
            alt="Instagram"
            width={15}
            height={10}
            className="w-[13px] h-[5px]"
          />
        </Link>

        {/* X */}
        {/* <Link
          href="https://x.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer"
        >
          <Image
            src="/icons/sidebar-x.svg"
            alt="Twitter"
            width={10}
            height={10}
            className="w-[12px] h-[12px]"
          />
        </Link> */}
        <Link
          href="https://www.tiktok.com/@aoaptiktok"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center cursor-pointer w-[42px] h-[42px] rounded-sm hover:bg-[#694B3A] transition-colors"
        >
          <Image
            src="/icons/tik-tok.svg"
            alt="TikTok"
            width={10}
            height={10}
            className="w-[15px] h-[15px]"
          />
        </Link>
        <Link
          href="https://www.youtube.com/channel/UCyAVBQovExQg6ygS6r03MUA"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center cursor-pointer w-[42px] h-[42px] rounded-sm hover:bg-[#694B3A] transition-colors"
        >
          <Image
            src="/icons/sidebar-youtube.svg"
            alt="Youtube"
            width={10}
            height={10}
            className="w-[15px] h-[15px]"
          />
        </Link>
        {/* Accessibility */}
        {/* <div className="cursor-pointer rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
          <Image
            src="/images/accessibility.svg"
            alt="Accessibility"
            width={40}
            height={40}
            className={styles.accessibilityIcon}
          />
        </div> */}
      </div>

      {children}
    </aside>
  );
}
