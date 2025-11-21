"use client";

import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import CTAButton from "@/components/ui/CTAButton";
import MainNavBar from "@/components/ui/MainNavBar";
import { useRouter } from "@/i18n/navigation";
import { format } from "date-fns";
import Image from "next/image";
import React from "react";
import styles from "./styles/StickyNavBar.module.scss";

type StickyNavBarProps = {
  isMobile: boolean;
  isScrolledPastGearhead: boolean;
  bookingCTAConfig: {
    text: string;
    bgColor: string;
  };
  dateRange: DateRange | undefined;
  onDateRangeChange: (range: DateRange | undefined) => void;
  onOpenMobileMenu: () => void;
  activeMenu?: string | null;
  onActiveMenuChange?: (menu: string | null) => void;
};

export default function StickyNavBar({
  isMobile,
  isScrolledPastGearhead,
  bookingCTAConfig,
  dateRange,
  onDateRangeChange,
  onOpenMobileMenu,
  activeMenu,
  onActiveMenuChange,
}: StickyNavBarProps) {
  const router = useRouter();

  if (!isMobile && isScrolledPastGearhead) {
    const isDropdownActive = Boolean(activeMenu);
    return (
      <div className={`fixed top-0 ${isDropdownActive ? "left-0 right-0 w-full" : "left-[68px] right-0"} z-50`}>
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={bookingCTAConfig}
          onOpenMobileMenu={onOpenMobileMenu}
          isScrolledPastGearhead={isScrolledPastGearhead}
          activeMenu={activeMenu}
          onActiveMenuChange={onActiveMenuChange}
          bookingWidget={
            <div
              className={`shadow-lg flex items-center justify-between ${styles.bookingWidget}`}
            >
              {/* Left block: nights + date range */}
              <BookingCalendar
                isMobile={isMobile}
                onDateRangeChange={onDateRangeChange}
              />

              {/* Divider */}
              <div className="h-10 w-px bg-gray-300 ml-4" />

              {/* Guests */}
              <div className={`flex items-center gap-3 px-6 py-3 flex-1`}>
                <svg
                  className={`w-4 h-4 text-gray-800 shrink-0`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-4 7c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4Z"
                  />
                </svg>
                <div className={`flex flex-col`}>
                  <span
                    className={`uppercase tracking-wide text-gray-700 ${styles.guestsLabel}`}
                  >
                    No. of Guests
                  </span>
                  <span
                    className={`text-gray-500 ${styles.guestsValue}`}
                  >
                    Add Guests
                  </span>
                </div>
              </div>

              {/* CTA */}
              <CTAButton
                text="Check Availbility"
                bgColor="#2D2C2A"
                textColor="#FFFFFF"
                isMobile={isMobile}
                icon={
                  <Image
                    src="/images/svg/book-your-section-image/arrow_forward.svg"
                    alt="Arrow forward"
                    width={12}
                    height={12}
                    className="w-3 h-3 booking-arrow-animation"
                  />
                }
                iconBackgroundColor="transparent"
                iconWrapperClassName={`border border-white/40 booking-icon-wrapper transition-all duration-300 ${isMobile ? "w-4 h-4" : "w-6 h-6"}`}
                className={`${isMobile ? "mr-2" : "mr-2"} ${isMobile ? styles.ctaButtonMobile : styles.ctaButton}`}
                onClick={() => {
                  if (dateRange?.from && dateRange?.to) {
                    const startDate = format(dateRange.from, "yyyy-MM-dd");
                    const endDate = format(dateRange.to, "yyyy-MM-dd");
                    router.push(
                      `/listings?checkIn=${startDate}&checkOut=${endDate}`
                    );
                  }
                }}
              />
            </div>
          }
        />
      </div>
    );
  }

  return null;
}

