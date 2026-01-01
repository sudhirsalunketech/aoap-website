import Image from "next/image";
import { useMemo, useState } from "react";
import CTAButton from "./CTAButton";
import Logo from "./Logo";
import NavMegaMenu from "./NavMegaMenu";
import styles from "./styles/MainNavBar.module.scss";

type BookingCTAConfig = {
  text: string;
  bgColor: string;
};

type MainNavBarProps = {
  isMobile: boolean;
  bookingCTAConfig: BookingCTAConfig;
  onOpenMobileMenu: () => void;
  isScrolledPastGearhead?: boolean;
  bookingWidget?: React.ReactNode;
  activeMenu?: string | null;
  onActiveMenuChange?: (menu: string | null) => void;
  isHomepage?: boolean;
};

export default function MainNavBar({
  isMobile,
  bookingCTAConfig,
  onOpenMobileMenu,
  isScrolledPastGearhead = false,
  bookingWidget,
  activeMenu: externalActiveMenu,
  onActiveMenuChange,
  isHomepage = false,
}: MainNavBarProps) {
  const [internalActiveMenu, setInternalActiveMenu] = useState<string | null>(
    null
  );
  const activeMenu =
    externalActiveMenu !== undefined ? externalActiveMenu : internalActiveMenu;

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
          heading: "Discover Ways to Stay /n at AOAP",
          ctaLabel: "View all Stay Options",
          image: "/images/dropdown-section-images/stay/main-img.png",
          ctaHref: "/listings",
        },
        cards: [
          {
            title: "Duplex Cabins",
            image: "/images/dropdown-section-images/stay/duplex-cabin.png",
            href: "/listings?type=duplex",
          },
          {
            title: "Dry Cabins",
            image: "/images/dropdown-section-images/stay/dry-cabin.png",
            href: "/listings?type=dry",
          },
          {
            title: "Modern Cabins",
            image: "/images/dropdown-section-images/stay/modern-cabins.png",
            href: "/listings?type=modern",
          },
          {
            title: "Bunkhouse Cabin",
            image: "/images/dropdown-section-images/stay/bunk-house-cabin.png",
            href: "/listings?type=bunkhouse",
          },
          {
            title: "RV Site",
            image: "/images/dropdown-section-images/stay/rv-site.png",
            href: "/listings?type=rv",
          },
          {
            title: "Camping",
            image: "/images/dropdown-section-images/stay/camping.png",
            href: "/listings?type=camping",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/contact-us#maps" },
          { label: "Report a Concern", href: "/contact-us#concern" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Amenities",
        feature: {
          heading: "Explore all the\nAmenities",
          ctaLabel: "View all Amenities",
          image: "/images/dropdown-section-images/amenities-pool.png",
          ctaHref: "/amenities",
        },
        amenitiesList: [
          {
            label: "Resort Pool",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=pool",
          },
          {
            label: "Exclusive Cabanas",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=cabanas",
          },
          {
            label: "Cigar and VIP Lounge",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=lounge",
          },
          {
            label: "Playground",
            highlighted: true,
            href: "/amenities/amenities-details?amenity=playground",
          },
          {
            label: "Trail Accessible Creeks & Springs",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=trails",
          },
          {
            label: "ATV / UTV Trails",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=atv-trails",
          },
          {
            label: "All Level Race Tracks",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=race-tracks",
          },
          {
            label: "Drag Strip",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=drag-strip",
          },
          {
            label: "Custom RC Track",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=rc-track",
          },
          {
            label: "ATV/UTV Washbay",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=washbay",
          },
          {
            label: "Public Bathhouse",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=bathhouse",
          },
          {
            label: "Lodge Restaurant & Bar",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=restaurant",
          },
          {
            label: "Food Truck Court",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=food-truck",
          },
          {
            label: "Pavilion Venue and Gardens",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=pavilion",
          },
          {
            label: "General Store and Coffee Shop",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=store",
          },
          {
            label: "Pool Side Bar",
            highlighted: false,
            href: "/amenities/amenities-details?amenity=poolside-bar",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/contact-us#maps" },
          { label: "Report a Concern", href: "/contact-us#concern" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Adventure",
        feature: {
          heading: "Adventure awaits at AOAP",
          ctaLabel: "View all Adventures",
          video: "/images/dropdown-section-images/adventure/hero-section.mp4",
          ctaHref: "/amenities",
        },
        cards: [
          {
            title: "All Inclusive Activities",
            image:
              "/images/dropdown-section-images/adventure/all-inclusive-activities.png",
            href: "/amenities",
          },
          {
            title: "Food! All you can eat Meals!",
            image: "/images/dropdown-section-images/adventure/food.png",
            href: "/amenities",
          },
          {
            title: "Example Itineraries",
            image:
              "/images/dropdown-section-images/adventure/example-Itineraries.png",
            href: "/amenities",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/contact-us#maps" },
          { label: "Report a Concern", href: "/contact-us#concern" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Group Bookings",
        cards: [
          {
            title: "Corporate Events",
            image:
              "/images/dropdown-section-images/group-bookings/corporate-events.png",
            href: "/contact-us",
          },
          {
            title: "Weddings",
            image:
              "/images/dropdown-section-images/group-bookings/weddings.png",
            href: "/contact-us",
          },
          {
            title: "Business Retreats",
            image:
              "/images/dropdown-section-images/group-bookings/business-retreats.png",
            href: "/contact-us",
          },
          {
            title: "Family Retreats",
            image:
              "/images/dropdown-section-images/group-bookings/family-retreats.png",
            href: "/contact-us",
          },
          {
            title: "Event Venues",
            image:
              "/images/dropdown-section-images/group-bookings/event-venues.png",
            href: "/contact-us",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/contact-us#maps" },
          { label: "Report a Concern", href: "/contact-us#concern" },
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
            title: "About Us",
            image: "/images/dropdown-section-images/more/about-us.png",
            href: "/about-us",
          },
          {
            title: "Contact Us",
            image: "/images/dropdown-section-images/more/contact-us.png",
            href: "/contact-us",
          },

          {
            title: "AOAP Blogs",
            image:
              "/images/dropdown-section-images/more/newsroom-&-announcement.png",
            href: "/blog-page",
          },
        ],
        simpleList: [
          { label: "Hours of Operation", href: "/about-us#hours" },
          { label: "Invest with us", href: "/invest-with-us" },
          { label: "Blogs", href: "/blog-page" },
          { label: "Careers", href: "/about-us#careers" },
          { label: "Terms & Conditions", href: "/terms-and-condition" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/contact-us#maps" },
          { label: "Report a Concern", href: "/contact-us#concern" },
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
      <header className="absolute inset-x-0 z-[60] text-white">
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

              <a href="#" className="flex items-center gap-3">
                <Logo variant="light" width={100} height={50} />
                <span className="sr-only">AOAP Home</span>
              </a>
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
    <header
      className={`z-[60] ${isDropdownActive ? "fixed top-9 left-0 right-0 w-full" : isScrolledPastGearhead ? "relative" : "relative"} ${isHomepage && !isLightNav ? "mt-9" : ""} ${styles.header}`}
    >
      <div
        className={`transition-colors duration-200 ${
          isLightNav
            ? "bg-white shadow-md text-[#1F1F1F]"
            : "bg-transparent text-white"
        }`}
      >
        <div
          className={`${isDropdownActive ? "w-full mx-auto max-w-full px-8" : "mx-auto max-w-[1200px]"} flex h-20 items-center justify-between gap-15 ${isDropdownActive ? "pl-8 pr-8" : "pl-0 pr-7 sm:pl-0 sm:pr-6 lg:pl-0 lg:pr-8 lg:ml-[10px]"}`}
        >
          {/* moved right by ml-8; removed negative margins */}
          <a
            href="#"
            className={`flex items-center top-[10px] gap-9 ml-8 shrink-0 ${isLightNav ? styles.logoContainerLight : styles.logoContainer}`}
          >
            <Logo
              variant={isLightNav ? "dark" : "light"}
              width={115}
              height={60}
            />
            <span className="sr-only">AOAP Home</span>
          </a>

          {/* bookingWidget now sits right of logo (also nudged by ml-4) */}
          {bookingWidget && (
            <div
              className={`hidden md:flex items-center ml-12 ${styles.bookingWidgetContainer}`}
            >
              {bookingWidget}
            </div>
          )}

          {/* Navigation - hidden when booking widget is shown */}
          {!bookingWidget && (
            <nav className="hidden items-center gap-[40px] md:flex flex-1">
              {navItems.map((item) => (
                <NavMegaMenu
                  key={item.label}
                  label={item.label}
                  feature={item.feature}
                  cards={item.cards}
                  amenitiesList={item.amenitiesList}
                  simpleList={item.simpleList}
                  linksColumn={item.linksColumn}
                  contact={item.contact}
                  isLight={isLightNav}
                  onOpenChange={(open, label) =>
                    setActiveMenu(open ? label : null)
                  }
                />
              ))}
            </nav>
          )}

          {/* Right side: Booking Widget (when scrolled past) or Login/CTA/EN */}
          <div
            className={`flex items-center gap-4 shrink-0 ${bookingWidget ? "ml-auto mr-8" : ""}`}
          >
            {/* NOTE: render login/CTA only when bookingWidget is NOT present */}
            {!bookingWidget ? (
              <>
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

                <CTAButton
                  text={bookingCTAConfig.text}
                  bgColor={bookingCTAConfig.bgColor}
                  isMobile={false}
                />

                <button
                  className={`flex items-center gap-1 ${
                    isLightNav ? "text-[#1F1F1F]" : "text-white"
                  } ${styles.languageButton}`}
                >
                  <span>EN</span>
                  <svg
                    className="h-3 w-3"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
