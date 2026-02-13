import BookingAvailabilityWidget from "@/components/common/BookingAvailabilityWidget";
import FiltersPopup from "@/components/common/FiltersPopup";
import SignUpPopup from "@/components/common/SignUpPopup";
import FilterIcon from "@/components/icons/FilterIcon";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useMemo, useState } from "react";
import AnnouncementBar from "./AnnouncementBar";
import CTAButton from "./CTAButton";
import Logo from "./Logo";
import NavMegaMenu from "./NavMegaMenu";
import styles from "./styles/MainNavBar.module.scss";

type BookingCTAConfig = {
  text: string;
  bgColor: string;
  onClick?: () => void;
  smokeAnimation?: Record<string, unknown>;
  showSmokeOnHover?: boolean;
};

type MainNavBarProps = {
  isMobile: boolean;
  bookingCTAConfig: BookingCTAConfig;
  onOpenMobileMenu: () => void;
  isScrolledPastGearhead?: boolean;
  /** @deprecated Use showBookingWidget instead */
  bookingWidget?: React.ReactNode;
  /** When true, shows the integrated BookingAvailabilityWidget in the navbar */
  showBookingWidget?: boolean;
  /** When true, shows the Filters button next to the booking widget (for listings page) */
  showFiltersButton?: boolean;
  activeMenu?: string | null;
  onActiveMenuChange?: (menu: string | null) => void;
  isHomepage?: boolean;
  className?: string;
};

export default function MainNavBar({
  isMobile,
  bookingCTAConfig,
  onOpenMobileMenu,
  isScrolledPastGearhead = false,
  bookingWidget,
  showBookingWidget = false,
  showFiltersButton = false,
  activeMenu: externalActiveMenu,
  onActiveMenuChange,
  isHomepage = false,
  className = "",
}: MainNavBarProps) {
  const [internalActiveMenu, setInternalActiveMenu] = useState<string | null>(
    null
  );
  const activeMenu =
    externalActiveMenu !== undefined ? externalActiveMenu : internalActiveMenu;
  const locale = useLocale(); // eslint-disable-line @typescript-eslint/no-unused-vars
  const showLoginButton = useConfigFlag(CONFIG_KEYS.SHOW_LOGIN_BUTTON);

  const setActiveMenu = (menu: string | null) => {
    if (onActiveMenuChange) {
      onActiveMenuChange(menu);
    } else {
      setInternalActiveMenu(menu);
    }
  };

  const navItems = useMemo(
    () => [
      {
        label: "Stays",
        feature: {
          heading: "Discover Ways to\nStay at AOAP",
          ctaLabel: "View all Stay Options",
          image: "/images/dropdown-section-images/stay/main-img.png",
          ctaHref: "/en/stays",
        },
        cards: [
          {
            title: "Luxury One Bedroom",
            image: "/images/stays/luxury-one-bedroom.png",
            href: "/stays/luxury-one-bedrooms",
          },

          {
            title: "Pond Cabin",
            image: "/images/dropdown-section-images/stay/modern-cabins.png",
            href: "/stays/pond-cabin",
          },
          {
            title: "Family Cabins",
            image: "/images/dropdown-section-images/stay/bunk-house-cabin.png",
            href: "/stays/family-cabins",
          },
          {
            title: "Trackside Cabins",
            image: "/images/dropdown-section-images/stay/dry-cabin.png",
            href: "/stays/trackside-cabin",
          },
          {
            title: "Standard One Bedrooms",
            image: "/images/dropdown-section-images/stay/duplex-cabin.png",
            href: "/stays/standard-one-bedrooms",
          },
          // {
          //   title: "RV Site",
          //   image: "/images/dropdown-section-images/stay/rv-site.png",
          //   // href: "/placeholder?type=rv",
          // },
          // {
          //   title: "Camping",
          //   image: "/images/dropdown-section-images/stay/camping.png",
          //   // href: "/placeholder?type=camping",
          // },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          {
            label: "Maps and Directions",
            href: "/maps-and-directions",
          },
          // { label: "Report a Concern", href: "/contact-us#concern" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "The All-Inclusive Experience",
        feature: {
          heading: "Adventure awaits at\nAOAP!",
          ctaLabel: "View all Activities",
          video: `${process.env.NEXT_PUBLIC_S3_BASE_URL}/adventure-video-square.mp4`,
          ctaHref: "/en/all-inclusive-experience",
        },
        cards: [
          {
            title: "All Inclusive Adventures",
            image: "/images/itineraries/itinerary-2.png",
            href: "/all-inclusive-experience#all-inclusive-adventures",
          },
          {
            title: "All Inclusive Amenities",
            image: "/images/blog-details-images/swimming-pool.png",
            href: "/all-inclusive-experience#all-inclusive-amenities",
          },
          {
            title: "Food & Dining",
            image: "/images/activities/food-and-dining.png",
            href: "/foods-and-dining",
          },
          {
            title: "Example Itineraries",
            image: "/images/activities/example-itineraries.png",
            href: "/itineraries",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          {
            label: "Maps and Directions",
            href: "/maps-and-directions",
          },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Food & Dining",
        href: "/foods-and-dining",
      },
      // {
      //   label: "Adventure",
      //   feature: {
      //     heading: "Adventure awaits at AOAP",
      //     ctaLabel: "View all Adventures",
      //     video: "/images/dropdown-section-images/adventure/hero-section.mp4",
      //     ctaHref: `/${locale}/amenities`,
      //   },
      //   cards: [
      //     {
      //       title: "All Inclusive Activities",
      //       image:
      //         "/images/dropdown-section-images/adventure/all-inclusive-activities.png",
      //       href: "/amenities",
      //     },
      //     {
      //       title: "Food! All you can eat Meals!",
      //       image: "/images/dropdown-section-images/adventure/food.png",
      //       href: "/amenities",
      //     },
      //     {
      //       title: "Example Itineraries",
      //       image:
      //         "/images/dropdown-section-images/adventure/example-Itineraries.png",
      //       href: "/amenities",
      //     },
      //   ],
      //   linksColumn: [
      //     { label: "FAQs", href: "/faqs" },
      //     {
      //       label: "Maps and Directions",
      //       href: "/maps-and-directions",
      //     },
      //     { label: "Report a Concern", href: "/contact-us#concern" },
      //   ],
      //   contact: {
      //     question: "Need to contact us but don't know who to call?",
      //     phone: "+1 (888) 660-4620",
      //   },
      // },
      // {
      //   label: "Amenities",
      //   feature: {
      //     heading: "Explore all the\nAmenities",
      //     ctaLabel: "View all Amenities",
      //     image: "/images/dropdown-section-images/amenities-pool.png",
      //     ctaHref: `/${locale}/amenities`,
      //   },
      //   amenitiesList: [
      //     {
      //       label: "Resort Pool",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=pool",
      //     },
      //     {
      //       label: "Exclusive Cabanas",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=cabanas",
      //     },
      //     {
      //       label: "Cigar and VIP Lounge",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=lounge",
      //     },
      //     {
      //       label: "Playground",
      //       highlighted: true,
      //       href: "/amenities/amenities-details?amenity=playground",
      //     },
      //     {
      //       label: "Trail Accessible Creeks & Springs",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=trails",
      //     },
      //     {
      //       label: "ATV / UTV Trails",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=atv-trails",
      //     },
      //     {
      //       label: "All Level Race Tracks",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=race-tracks",
      //     },
      //     {
      //       label: "Drag Strip",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=drag-strip",
      //     },
      //     {
      //       label: "Custom RC Track",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=rc-track",
      //     },
      //     {
      //       label: "ATV/UTV Washbay",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=washbay",
      //     },
      //     {
      //       label: "Public Bathhouse",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=bathhouse",
      //     },
      //     {
      //       label: "Lodge Restaurant & Bar",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=restaurant",
      //     },
      //     {
      //       label: "Food Truck Court",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=food-truck",
      //     },
      //     {
      //       label: "Pavilion Venue and Gardens",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=pavilion",
      //     },
      //     {
      //       label: "General Store and Coffee Shop",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=store",
      //     },
      //     {
      //       label: "Pool Side Bar",
      //       highlighted: false,
      //       href: "/amenities/amenities-details?amenity=poolside-bar",
      //     },
      //   ],
      //   linksColumn: [
      //     { label: "FAQs", href: "/faqs" },
      //     {
      //       label: "Maps and Directions",
      //       href: "/maps-and-directions",
      //     },
      //     { label: "Report a Concern", href: "/contact-us#concern" },
      //   ],
      //   contact: {
      //     question: "Need to contact us but don't know who to call?",
      //     phone: "+1 (888) 660-4620",
      //   },
      // },
      // TODO: Restore original Group Bookings dropdown when other landing pages (bachelor parties, etc.) are ready
      // {
      //   label: "Group Bookings",
      //   cards: [
      //     {
      //       title: "Corporate Events",
      //       image: "/images/dropdown-section-images/group-bookings/corporate-events.png",
      //       href: "/group-booking",
      //     },
      //     {
      //       title: "Business Retreats",
      //       image: "/images/dropdown-section-images/group-bookings/business-retreats.png",
      //       href: "/contact-us",
      //     },
      //     {
      //       title: "Friends & Family\nGatherings",
      //       image: "/images/dropdown-section-images/group-bookings/family-retreats.png",
      //       href: "/contact-us",
      //     },
      //     {
      //       title: "Bro and Couple Groups",
      //       image: "/images/dropdown-section-images/group-bookings/bro-group.png",
      //       href: "/contact-us",
      //     },
      //     {
      //       title: "Batchelor Parties",
      //       image: "/images/dropdown-section-images/group-bookings/bachelor-party.png",
      //       href: "/contact-us",
      //     },
      //   ],
      //   linksColumn: [
      //     { label: "FAQs", href: "/faqs" },
      //     { label: "Maps and Directions", href: "/maps-and-directions" },
      //   ],
      //   contact: {
      //     question: "Need to contact us but don't know who to call?",
      //     phone: "+1 (888) 660-4620",
      //   },
      // },
      {
        label: "Corporate Events",
        href: "/group-booking",
        cards: [],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          {
            label: "Maps and Directions",
            href: "/maps-and-directions",
          },
          // { label: "Report a Concern", href: "/contact-us#concern" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "More",
        cards: [
          {
            title: "About us",
            image: "/images/dropdown-section-images/more/about-us.png",
            href: "/about-us",
          },
          {
            title: "Contact us",
            image: "/images/dropdown-section-images/more/contact-us.png",
            href: "/contact-us",
          },

          {
            title: "Hours of Operation",
            image:
              "/images/dropdown-section-images/more/newsroom-&-announcement.png",
            href: "/hours-of-operation",
          },
        ],
        simpleList: [
          { label: "Invest with us", href: "/invest-with-us" },
          { label: "Careers", href: "/career-page" },
          {
            label: "Terms & Conditions",
            href: "/terms-and-conditions",
          },
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Rules & Policy", href: "/rules-and-policies" },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          {
            label: "Maps and Directions",
            href: "/maps-and-directions",
          },
          // { label: "Report a Concern", href: "#" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
    ],
    []
  );

  const isLightNav =
    !isMobile && (Boolean(activeMenu) || isScrolledPastGearhead);
  const isDropdownActive = Boolean(activeMenu);

  if (isMobile) {
    return (
      <header className={`absolute inset-x-0 z-[60] text-white ${className}`}>
        <div className="bg-black/35 backdrop-blur-sm">
          <div
            className={`mx-auto flex h-20 max-w-[1300px] items-center ${styles.mobileContainer}`}
          >
            <div
              className={`flex items-center gap-3 ${styles.mobileLogoContainer}`}
            >
              <button
                onClick={onOpenMobileMenu}
                className="text-white"
                aria-label="Open menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <Logo
                variant="light"
                width={100}
                height={50}
                className="flex items-center gap-3"
              />
              <span className="sr-only">AOAP Home</span>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <a
                href="tel:+18886604620"
                className="text-white"
                aria-label="Call AOAP"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.88 19.88 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.72 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.35 1.7.6 2.6.72A2 2 0 0 1 22 16.92Z" />
                </svg>
              </a>
              <SignUpPopup>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5A039]"
                  aria-label="User account"
                >
                  <Image
                    src="/images/svg/person.svg"
                    alt="Login icon"
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    unoptimized
                  />
                </button>
              </SignUpPopup>
            </div>
          </div>
        </div>
      </header>
    );
  }

  // When StickyNavBar wraps this component (isScrolledPastGearhead=true), it handles positioning
  // So we only position ourselves when dropdown is active (and not wrapped) or when not scrolled
  // When dropdown is active: full width
  // When scrolled but not dropdown: StickyNavBar wrapper handles it, so we don't position
  // When not scrolled: relative positioning

  return (
    <>
      {/* Announcement Bar - hidden when sticky header is active */}
      {!isScrolledPastGearhead && (
        <AnnouncementBar isMobile={isMobile} activeMenu={activeMenu} />
      )}
      <header
        className={`z-[70] ${
          isScrolledPastGearhead
            ? "relative"
            : isDropdownActive
              ? "fixed top-9 left-0 right-0 w-full"
              : "relative"
        } ${!isScrolledPastGearhead && !isDropdownActive ? "mt-9" : ""} ${styles.header} ${isScrolledPastGearhead ? styles.stickySlideDown : ""} ${className}`}
      >
        <div
          className={`transition-colors duration-200 ${
            isLightNav
              ? `shadow-md text-[#1F1F1F] ${styles.bgStickyHeader}`
              : "bg-transparent text-white"
          } relative`}
        >
          <div
            className={`${isDropdownActive || (showBookingWidget && isScrolledPastGearhead) ? "w-full mx-auto max-w-full px-8" : "mx-auto max-w-[1200px]"} flex h-20 items-center ${(showBookingWidget && isScrolledPastGearhead) || bookingWidget ? "justify-center relative" : "justify-between"} gap-15 ${isDropdownActive ? "pl-8 pr-8" : "pl-0 pr-7 sm:pl-0 sm:pr-6 lg:pl-0 lg:pr-0 lg:ml-[7px]"}`}
          >
            {/* moved right by ml-8; removed negative margins */}
            <Logo
              variant={isLightNav ? "dark" : "light"}
              width={115}
              height={60}
              className={`flex items-center top-[10px] gap-9 ${(showBookingWidget && isScrolledPastGearhead) || bookingWidget ? "absolute left-0" : "ml-8"} shrink-0 ${isLightNav ? styles.logoContainerLight : styles.logoContainer}`}
            />
            <span className="sr-only">AOAP Home</span>

            {/* Integrated BookingAvailabilityWidget - centered (only in sticky mode) */}
            {showBookingWidget && isScrolledPastGearhead && !isMobile && (
              <>
                {/* Centered booking widget - compact version for sticky header */}
                <div
                  className={`hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 ${styles.bookingWidgetContainer}`}
                >
                  <div className={styles.bookingWidgetInner}>
                    <BookingAvailabilityWidget
                      isMobile={false}
                      compact={true}
                    />
                  </div>
                </div>
                {/* Filters button - positioned after the centered widget */}
                {showFiltersButton && (
                  <div className="absolute right-[200px] flex items-center">
                    <FiltersPopup>
                      <button type="button" className="filter-button w-fit">
                        <FilterIcon />
                        <span className="filter-text">Filters</span>
                      </button>
                    </FiltersPopup>
                  </div>
                )}
              </>
            )}

            {/* Legacy: bookingWidget prop (deprecated) */}
            {!showBookingWidget && bookingWidget && (
              <div
                className={`hidden md:flex items-center justify-center ${styles.bookingWidgetContainer}`}
              >
                {bookingWidget}
              </div>
            )}

            {/* Navigation - hidden only when compact booking widget is shown in sticky header */}
            {(!showBookingWidget || !isScrolledPastGearhead) &&
              !bookingWidget && (
                <nav className="hidden items-center gap-[40px] md:flex flex-1">
                  {navItems.map((item) => {
                    const itemAny = item as {
                      href?: string;
                      label: string;
                      [key: string]: unknown;
                    };
                    if (itemAny.href) {
                      // Simple link (no dropdown)
                      return (
                        <Link
                          key={item.label}
                          href={itemAny.href}
                          className={`flex items-center transition-colors text-nav-label ${
                            isLightNav
                              ? "!text-[#1F1F1F] hover:!text-[var(--brand-orange)]"
                              : "text-white hover:!text-[var(--brand-orange)]"
                          } ${styles.menuButton}`}
                        >
                          {item.label}
                        </Link>
                      );
                    }
                    // Dropdown menu
                    return (
                      <NavMegaMenu
                        key={item.label}
                        label={item.label}
                        feature={item.feature}
                        cards={item.cards}
                        amenitiesList={
                          (
                            item as {
                              amenitiesList?: Array<{
                                label: string;
                                highlighted?: boolean;
                                href?: string;
                              }>;
                            }
                          ).amenitiesList as
                            | Array<{
                                label: string;
                                highlighted?: boolean;
                                href?: string;
                              }>
                            | undefined
                        }
                        simpleList={item.simpleList}
                        linksColumn={item.linksColumn}
                        contact={item.contact}
                        isLight={isLightNav}
                        isHomepage={isHomepage}
                        onOpenChange={(open, label) =>
                          setActiveMenu(open ? label : null)
                        }
                      />
                    );
                  })}
                </nav>
              )}
          </div>

          {/* Right side: Login/CTA/EN - Positioned absolutely to the right of the screen */}
          {(!showBookingWidget || !isScrolledPastGearhead) &&
            !bookingWidget && (
              <div className="absolute right-[20px] top-1/2 -translate-y-1/2 flex items-center gap-4 shrink-0">
                {showLoginButton && (
                  <SignUpPopup>
                    <button
                      className={`flex items-center gap-2 ${
                        isLightNav ? "text-[#1F1F1F]" : "text-white"
                      } ${styles.loginButton}`}
                    >
                      <Image
                        src="/images/svg/person.svg"
                        alt="Login icon"
                        width={20}
                        height={20}
                        className="h-5 w-5"
                        unoptimized
                      />
                      <span className={styles.loginText}>LOGIN</span>
                    </button>
                  </SignUpPopup>
                )}

                <CTAButton
                  text={bookingCTAConfig.text}
                  bgColor={bookingCTAConfig.bgColor}
                  isMobile={false}
                  onClick={bookingCTAConfig.onClick}
                  smokeAnimation={bookingCTAConfig.smokeAnimation}
                  showSmokeOnHover={bookingCTAConfig.showSmokeOnHover}
                />

                {/* <button
              className={`flex items-center gap-1 ${
                isLightNav ? "text-[#1F1F1F]" : "text-white"
              } ${styles.languageButton}`}
            >
              <span>EN</span>
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </button> */}
              </div>
            )}
        </div>
      </header>

      {/* NOTE: Floating booking widget is now rendered by HeroHeader/HeroHeadderSection
         so it scrolls with the hero content. MainNavBar only handles the compact sticky widget. */}
    </>
  );
}
