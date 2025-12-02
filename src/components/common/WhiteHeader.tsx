"use client";

import ArrowDropDown from "@/components/icons/ArrowDropDown";
import CalendarIcon from "@/components/icons/CalendarIcon";
import ChevronDown from "@/components/icons/ChevronDown";
import FilterIcon from "@/components/icons/FilterIcon";
import PersonIcon from "@/components/icons/PersonIcon";
import TelephoneIcon from "@/components/icons/TelephoneIcon";
import UserGroupIcon from "@/components/icons/UserGroupIcon";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LocaleSwitcher from "@/components/ui/LocaleSwitcher";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type WhiteHeaderProps = {
  checkIn?: string | null;
  checkOut?: string | null;
  guestCount?: number;
  nights?: number;
};

export default function WhiteHeader({
  checkIn,
  checkOut,
  guestCount = 16,
  nights = 3,
}: WhiteHeaderProps) {
  const [isSticky, setIsSticky] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [isBookingSearchExpanded, setIsBookingSearchExpanded] = useState(false);
  const headerInitialHeightRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const header = document.querySelector(".white-header") as HTMLElement;

      if (header) {
        // Capture the header height when at the top
        if (scrollY <= 10) {
          headerInitialHeightRef.current = header.offsetHeight;
          setIsSticky(false);
          return;
        }

        // If we haven't captured the height yet, do it now
        if (headerInitialHeightRef.current === 0) {
          headerInitialHeightRef.current = header.offsetHeight;
        }

        const headerRect = header.getBoundingClientRect();
        const headerHeight = headerInitialHeightRef.current;

        // Make header sticky when scrolled down past the header's initial height
        if (scrollY > headerHeight && headerRect.top <= 0) {
          setIsSticky(true);
        } else if (scrollY <= headerHeight) {
          setIsSticky(false);
        }
      }
    };

    // Check initial scroll position on mount
    requestAnimationFrame(() => {
      handleScroll();
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Format dates for display
  let formattedCheckIn = "Fri, Nov 7";
  let formattedCheckOut = "Tue, Nov 10";

  if (checkIn && checkOut) {
    try {
      formattedCheckIn = format(parseISO(checkIn), "EEE, MMM d");
      formattedCheckOut = format(parseISO(checkOut), "EEE, MMM d");
    } catch (e) {
      // Keep defaults if parsing fails
    }
  }

  const dateRangeText = `${formattedCheckIn} - ${formattedCheckOut}`;

  const handleBookingSearchClick = () => {
    if (!isBookingSearchExpanded) {
      setIsBookingSearchExpanded(true);
      setShowNav(true);
    }
  };

  return (
    <header className="white-header header-layout w-full">
      <div className="flex items-start gap-6 justify-between w-full">
        <div className="flex items-start">
          <Logo variant="dark" width={115} height={53} className="mr-16" />
          <div className="flex flex-col mt-3">
            <nav
              className={cn(
                "flex items-center gap-10 transition-all duration-700 ease-in-out",
                isBookingSearchExpanded
                  ? "opacity-100 translate-y-0 visible max-h-[100px] mb-6"
                  : "opacity-0 -translate-y-4 pointer-events-none invisible max-h-0 overflow-hidden mb-0 h-0"
              )}
            >
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Stays
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Amenities
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Adventure
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Group Bookings
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                More
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
            </nav>
            <div
              className={cn(
                "flex items-center justify-center gap-4 ml-8 transition-all duration-700 ease-in-out",
                isBookingSearchExpanded ? "translate-y-0" : "-translate-y-2"
              )}
            >
              <div className="booking-search-bar py-2 flex w-fit px-2">
                <div
                  className="rounded-[2.5rem] flex items-start gap-2 pt-1 pb-0.5 px-6 mr-4 booking-search-active-section cursor-pointer"
                  onClick={handleBookingSearchClick}
                >
                  <div>
                    <CalendarIcon dark width={22} height={22} />
                  </div>
                  <div className="flex flex-col">
                    <span className="booking-search-days-count">3 Nights</span>
                    <span className="booking-search-date">Any Week</span>
                  </div>
                  <div className="w-[80px]"></div>
                </div>
                <div
                  className="rounded-[2.5rem] flex items-start gap-2 pt-1 pb-0.5 px-6 mr-4 booking-search-active-section cursor-pointer"
                  onClick={handleBookingSearchClick}
                >
                  <div>
                    <UserGroupIcon dark width={22} height={22} />
                  </div>
                  <div className="flex flex-col">
                    <span className="booking-search-days-count">
                      No. of Guests
                    </span>
                    <span className="booking-search-date">Add Guests</span>
                  </div>
                  <div className="w-[80px]"></div>
                </div>
                <div className="flex items-start gap-2 pt-1 pb-0.5">
                  <div style={{ marginTop: "0.1rem" }}>
                    <Image
                      src="/images/search-checkavailability.png"
                      alt="Check Availability"
                      width={30}
                      height={30}
                    />
                  </div>
                </div>
              </div>
              <div className="filter-button w-fit">
                <FilterIcon />
                <span className="filter-text">Filters</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-3">
          <TelephoneIcon width={12} height={12} />
          <div className="flex items-center gap-2">
            <PersonIcon width={14} height={14} />
            <span className="header-action-text">Login</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <span className="flex items-center gap-2">
                <span className="header-action-text">EN</span>{" "}
                <ChevronDown width={14} height={14} />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Language</DropdownMenuLabel>
              <DropdownMenuCheckboxItem
                checked={true}
                onCheckedChange={() => {}}
              >
                English
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={false}
                onCheckedChange={() => {}}
              >
                Spanish
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
