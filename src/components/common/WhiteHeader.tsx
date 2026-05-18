"use client";

import CalendarWidget from "@/components/common/CalendarWidget";
import FiltersPopup from "@/components/common/FiltersPopup";
import GuestSelector from "@/components/common/GuestSelector";
import SignUpPopup from "@/components/common/SignUpPopup";
import ArrowDropDown from "@/components/icons/ArrowDropDown";
import CalendarIcon from "@/components/icons/CalendarIcon";
import ChevronDown from "@/components/icons/ChevronDown";
import PersonIcon from "@/components/icons/PersonIcon";
import TelephoneIcon from "@/components/icons/TelephoneIcon";
import UserGroupIcon from "@/components/icons/UserGroupIcon";
import { DateRange } from "@/components/ui/BookingCalendar";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Logo from "@/components/ui/Logo";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { Link, useRouter } from "@/i18n/navigation";
import { cn, pluralize } from "@/lib/utils";
import { format as formatDate, parseISO } from "date-fns";
import { Settings2 } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type WhiteHeaderProps = {
  checkIn?: string | null;
  checkOut?: string | null;
  guestCount?: number;
  nights?: number;
  dateRange?: DateRange;
  adults?: number;
  childrenCount?: number;
  pets?: number;
  onDateRangeChange?: (dateRange: DateRange | undefined) => void;
  onAdultsChange?: (count: number) => void;
  onChildrenChange?: (count: number) => void;
  onPetsChange?: (count: number) => void;
  showNavigationSearch?: boolean;
};

export default function WhiteHeader({
  checkIn,
  checkOut,
  nights = 3,
  dateRange,
  adults: adultsProp,
  childrenCount: childrenProp,
  pets: petsProp,
  onDateRangeChange,
  onAdultsChange,
  onChildrenChange,
  onPetsChange,
  showNavigationSearch = true,
}: WhiteHeaderProps) {
  const searchParams = useSearchParams();
  const showLoginButton = useConfigFlag(CONFIG_KEYS.SHOW_LOGIN_BUTTON);

  // Read adults, children, pets from URL query parameters
  const router = useRouter();
  const adultsFromUrl = searchParams.get("adults");
  const childrenFromUrl = searchParams.get("children");
  const petsFromUrl = searchParams.get("pets");

  // Initialize from URL if available, otherwise use prop or default
  const initialAdults = adultsFromUrl
    ? parseInt(adultsFromUrl, 10) || (adultsProp ?? 2)
    : (adultsProp ?? 2);
  const initialChildren = childrenFromUrl
    ? parseInt(childrenFromUrl, 10) || (childrenProp ?? 0)
    : (childrenProp ?? 0);
  const initialPets = petsFromUrl
    ? parseInt(petsFromUrl, 10) || (petsProp ?? 0)
    : (petsProp ?? 0);

  const [isBookingSearchExpanded, setIsBookingSearchExpanded] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [pets, setPets] = useState(initialPets);
  const headerInitialHeightRef = useRef<number>(0);
  const calendarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lastUrlParamsRef = useRef<string>("");

  // Sync with URL parameters or props (without calling callbacks to prevent infinite loops)
  useEffect(() => {
    const urlAdults = searchParams.get("adults");
    const urlChildren = searchParams.get("children");
    const urlPets = searchParams.get("pets");

    // Create a stable string representation of URL params
    const currentUrlParams = `${urlAdults || ""}-${urlChildren || ""}-${urlPets || ""}`;

    // Skip if URL params haven't changed
    if (currentUrlParams === lastUrlParamsRef.current) {
      return;
    }

    lastUrlParamsRef.current = currentUrlParams;

    // Only update if URL value is different from current state
    // Don't call callbacks here to prevent infinite loops
    if (urlAdults) {
      const adultsCount = parseInt(urlAdults, 10);
      if (!isNaN(adultsCount) && adultsCount >= 0 && adultsCount !== adults) {
        setAdults(adultsCount);
      }
    } else if (adultsProp !== undefined && adultsProp !== adults) {
      setAdults(adultsProp);
    }

    if (urlChildren) {
      const childrenCount = parseInt(urlChildren, 10);
      if (
        !isNaN(childrenCount) &&
        childrenCount >= 0 &&
        childrenCount !== children
      ) {
        setChildren(childrenCount);
      }
    } else if (childrenProp !== undefined && childrenProp !== children) {
      setChildren(childrenProp);
    }

    if (urlPets) {
      const petsCount = parseInt(urlPets, 10);
      if (!isNaN(petsCount) && petsCount >= 0 && petsCount !== pets) {
        setPets(petsCount);
      }
    } else if (petsProp !== undefined && petsProp !== pets) {
      setPets(petsProp);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString(), adultsProp, childrenProp, petsProp]);

  useEffect(() => {
    if (childrenProp !== undefined) setChildren(childrenProp);
  }, [childrenProp]);

  useEffect(() => {
    if (petsProp !== undefined) setPets(petsProp);
  }, [petsProp]);

  const handleAdultsChange = (count: number) => {
    setAdults(count);
    onAdultsChange?.(count);
  };

  const handleChildrenChange = (count: number) => {
    setChildren(count);
    onChildrenChange?.(count);
  };

  const handlePetsChange = (count: number) => {
    setPets(count);
    onPetsChange?.(count);
  };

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
      formattedCheckIn = formatDate(parseISO(checkIn), "EEE, MMM d");
      formattedCheckOut = formatDate(parseISO(checkOut), "EEE, MMM d");
    } catch {
      // Keep defaults if parsing fails
    }
  }

  // Format date range for display
  const formatDateRange = () => {
    if (dateRange?.from && dateRange?.to) {
      const fromFormatted = formatDate(dateRange.from, "EEE, MMM d");
      const toFormatted = formatDate(dateRange.to, "EEE, MMM d");
      return `${fromFormatted} - ${toFormatted}`;
    }
    return "Any Week";
  };

  const calculateNights = () => {
    if (dateRange?.from && dateRange?.to) {
      const diffTime = Math.abs(
        dateRange.to.getTime() - dateRange.from.getTime()
      );
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return nights;
  };

  const displayNights = calculateNights();
  const displayDateRange = formatDateRange();

  // Calculate total guest count
  const totalGuests = adults + children;

  // Format guest text for display
  const getGuestText = () => {
    if (isBookingSearchExpanded) {
      return "Add Guests";
    }
    if (totalGuests === 1) {
      return "1 Guest";
    }
    return `${totalGuests} Guests`;
  };

  const handleBookingSearchClick = () => {
    if (!isBookingSearchExpanded) {
      setIsBookingSearchExpanded(true);
    }
  };

  const handleDateDivClick = () => {
    setIsCalendarOpen(!isCalendarOpen);
    handleBookingSearchClick();
  };

  // Close calendar when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setIsCalendarOpen(false);
      }
    }

    if (isCalendarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCalendarOpen]);

  // Close booking search when clicking outside header
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsBookingSearchExpanded(false);
      }
    }

    if (isBookingSearchExpanded) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isBookingSearchExpanded]);

  return (
    <header
      ref={headerRef}
      className="white-header header-layout w-full"
      style={{ zIndex: 50, position: "relative" }}
    >
      {showNavigationSearch ? (
        <div className="flex items-start gap-6 justify-between w-full">
          <div
            className={cn(
              "flex items-start transition-all duration-700 ease-in-out",
              isBookingSearchExpanded && "ml-[100px]"
            )}
          >
            <Link href="/" aria-label="Go to homepage" className="ml-22">
              <Logo variant="dark" width={115} height={60} className="mr-16" />
            </Link>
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
                  isBookingSearchExpanded ? "translate-y-0 " : "-translate-y-2"
                )}
              >
                <div
                  className={cn(
                    "booking-search-bar py-2 flex w-fit px-2 relative",
                    isBookingSearchExpanded
                      ? "rounded-[4rem] h-[4rem] py-2"
                      : "rounded-[3rem] h-[3rem] py-1"
                  )}
                  style={{ zIndex: 10000 }}
                >
                  <div
                    className={cn(
                      "rounded-[2.5rem] flex items-center gap-2 pt-1 pb-0.5 px-6 mr-4 cursor-pointer",
                      isBookingSearchExpanded &&
                        "booking-search-active-section",
                      isBookingSearchExpanded ? "items-start" : "items-center"
                    )}
                    onClick={handleDateDivClick}
                  >
                    <div>
                      <CalendarIcon dark width={22} height={22} />
                    </div>
                    <div className="flex flex-col">
                      {isBookingSearchExpanded && (
                        <span className="booking-search-days-count">
                          {pluralize({
                            length: displayNights,
                            singular: "Night",
                            plural: "Nights",
                            showCount: true,
                          })}
                        </span>
                      )}
                      <span className="booking-search-date">
                        {displayDateRange}
                      </span>
                    </div>
                    <div className="w-[30px]"></div>
                  </div>
                  {isCalendarOpen && (
                    <div
                      ref={calendarRef}
                      className="absolute top-full left-0 mt-2 z-[9999]"
                      style={{ zIndex: 9999 }}
                    >
                      <CalendarWidget
                        dateRange={dateRange}
                        onDateRangeChange={(newDateRange) => {
                          onDateRangeChange?.(newDateRange);
                          if (newDateRange?.from && newDateRange?.to) {
                            setIsCalendarOpen(false);
                            setIsBookingSearchExpanded(false);
                          }
                        }}
                      />
                    </div>
                  )}
                  {!isBookingSearchExpanded && (
                    <div className="h-8 w-px bg-gray-300 mx-2"></div>
                  )}
                  <GuestSelector
                    adults={adults}
                    childrenCount={children}
                    pets={pets}
                    onAdultsChange={handleAdultsChange}
                    onChildrenChange={handleChildrenChange}
                    onPetsChange={handlePetsChange}
                  >
                    <div
                      className={cn(
                        "rounded-[2.5rem] flex items-center gap-2 pt-1 pb-0.5 px-6 mr-4 cursor-pointer",
                        isBookingSearchExpanded &&
                          "booking-search-active-section",
                        isBookingSearchExpanded ? "items-start" : "items-center"
                      )}
                      onClick={handleBookingSearchClick}
                    >
                      <div>
                        <UserGroupIcon dark width={22} height={22} />
                      </div>
                      <div className="flex flex-col">
                        {isBookingSearchExpanded && (
                          <span className="booking-search-days-count">
                            No. of Guests
                          </span>
                        )}
                        <span className="booking-search-date">
                          {getGuestText()}
                        </span>
                      </div>
                      <div className="w-[80px]"></div>
                    </div>
                  </GuestSelector>
                  <div
                    className={`flex items-start gap-2 pb-0.5 ${isBookingSearchExpanded ? "pt-1" : "pt-[0.125rem]"}`}
                  >
                    <div
                      style={
                        isBookingSearchExpanded ? { marginTop: "0.1rem" } : {}
                      }
                    >
                      <Image
                        src="/images/search-checkavailability.png"
                        alt="Check Availability"
                        width={30}
                        height={30}
                      />
                    </div>
                  </div>
                </div>
                <FiltersPopup>
                  <button type="button" className="filter-button w-fit">
                    <Settings2
                      aria-hidden
                      className="shrink-0 text-brand-black"
                      size={16}
                      strokeWidth={1.5}
                    />
                    <span className="filter-text">Filters</span>
                  </button>
                </FiltersPopup>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 mt-3">
            <TelephoneIcon width={12} height={12} />
            {/* Login - conditionally rendered based on SHOW_LOGIN_BUTTON config */}
            {showLoginButton && (
              <SignUpPopup>
                <div className="flex items-center gap-2 cursor-pointer">
                  <PersonIcon width={14} height={14} />
                  <span className="header-action-text">Login</span>
                </div>
              </SignUpPopup>
            )}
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
      ) : (
        <div className="flex items-center justify-between w-full">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="flex items-center gap-2"
          >
            <Image
              src="/icons/arrow-back-dark.svg"
              alt="Go back"
              width={14}
              height={14}
              className="cursor-pointer"
              unoptimized
            />
            <span className="">Back</span>
          </button>
          <Link href="/" aria-label="Go to homepage">
            <Logo variant="dark" width={115} height={60} className="ml-8" />
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Image
                src="/images/svg/insurance.svg"
                alt="Secured"
                width={20}
                height={20}
                className=""
                unoptimized
              />
              <span className="">
                100% Secure
                <br />
                Payments
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
