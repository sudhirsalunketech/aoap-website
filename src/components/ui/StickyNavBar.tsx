"use client";

import { DateRange } from "@/components/ui/BookingCalendar";
import MainNavBar from "@/components/ui/MainNavBar";
import React from "react";

type StickyNavBarProps = {
  isMobile: boolean;
  isScrolledPastGearhead: boolean;
  bookingCTAConfig: {
    text: string;
    bgColor: string;
    onClick?: () => void;
  };
  /** @deprecated No longer used - BookingAvailabilityWidget is integrated in MainNavBar */
  dateRange?: DateRange | undefined;
  /** @deprecated No longer used - BookingAvailabilityWidget is integrated in MainNavBar */
  onDateRangeChange?: (range: DateRange | undefined) => void;
  onOpenMobileMenu: () => void;
  activeMenu?: string | null;
  onActiveMenuChange?: (menu: string | null) => void;
};

export default function StickyNavBar({
  isMobile,
  isScrolledPastGearhead,
  bookingCTAConfig,
  onOpenMobileMenu,
  activeMenu,
  onActiveMenuChange,
}: StickyNavBarProps) {
  if (!isMobile && isScrolledPastGearhead) {
    const isDropdownActive = Boolean(activeMenu);
    return (
      <div
        className={`fixed top-0 ${isDropdownActive ? "left-0 right-0 w-full" : "left-[68px] right-0"} z-50`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={bookingCTAConfig}
          onOpenMobileMenu={onOpenMobileMenu}
          isScrolledPastGearhead={isScrolledPastGearhead}
          activeMenu={activeMenu}
          onActiveMenuChange={onActiveMenuChange}
          showBookingWidget={true}
        />
      </div>
    );
  }

  return null;
}
