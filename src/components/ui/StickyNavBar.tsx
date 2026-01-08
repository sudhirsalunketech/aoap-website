"use client";

import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import CTAButton from "@/components/ui/CTAButton";
import MainNavBar from "@/components/ui/MainNavBar";
import { useRouter } from "@/i18n/navigation";
import { format } from "date-fns";
import Image from "next/image";
import React from "react";
import styles from "./styles/StickyNavBar.module.scss";
import AddGuests from "./AddGuests";

type StickyNavBarProps = {
  isMobile: boolean;
  isScrolledPastGearhead: boolean;
  bookingCTAConfig: {
    text: string;
    bgColor: string;
    onClick?: () => void;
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
          bookingWidget={
            <div
              className={`shadow-lg flex items-center gap-4 px-4 ${styles.bookingWidget}`}
            >
              {/* Left block: nights + date range */}
              <BookingCalendar
                isMobile={isMobile}
                onDateRangeChange={onDateRangeChange}
              />

              {/* Divider */}
              <div className="h-10 w-px bg-gray-300 flex-shrink-0" />

              {/* Guests */}

              <AddGuests />

              {/* CTA */}
              <div className="ml-auto flex-shrink-0">
                <CTAButton
                  text="Check Availbility"
                  bgColor="#494745"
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
                  className={`${isMobile ? styles.ctaButtonMobile : styles.ctaButton}`}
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
            </div>
          }
        />
      </div>
    );
  }

  return null;
}
