import Image from "next/image";
import { useMemo, useState } from "react";
import CTAButton from "./CTAButton";
import Logo from "./Logo";
import NavMegaMenu from "./NavMegaMenu";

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
  const [internalActiveMenu, setInternalActiveMenu] = useState<string | null>(null);
  const activeMenu = externalActiveMenu !== undefined ? externalActiveMenu : internalActiveMenu;
  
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
          heading: "Discover Ways to Stay at AOAP",
          ctaLabel: "View all Stay Options",
          image: "/Images/dropdown-section-images/Stay/main-img.png",
        },
        cards: [
          {
            title: "Duplex Cabins",
            image:
              "/Images/dropdown-section-images/Stay/duplex-cabin.png",
          },
          {
            title: "Dry Cabins",
            image:
              "/Images/dropdown-section-images/Stay/dry-cabin.png",
          },
          {
            title: "Modern Cabins",
            image:
              "/Images/dropdown-section-images/Stay/modern-cabins.png",
          },
          {
            title: "Bunkhouse Cabin",
            image:
              "/Images/dropdown-section-images/Stay/bunk-house-cabin.png",
          },
          {
            title: "RV Site",
            image:
              "/Images/dropdown-section-images/Stay/rv-site.png",
          },
          {
            title: "Camping",
            image:
              "/Images/dropdown-section-images/Stay/camping.png",
          },
        ],
        linksColumn: [
          { label: "FAQs" },
          { label: "Maps and Directions" },
          { label: "Report a Concern" },
          { label: "Reservation Policies" },
        ],
        contact: {
          question: "Need to contact us but don’t know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Amenities",
        feature: {
          heading: "Discover All Amenities at AOAP",
          ctaLabel: "View all Amenities",
          image: "/Images/dropdown-section-images/amenities-pool.png",
        },
        amenitiesList: [
          { label: "Resort Pool", highlighted: false },
          { label: "Exclusive Cabanas", highlighted: false },
          { label: "Cigar and VIP Lounge", highlighted: false },
          { label: "Playground", highlighted: true },
          { label: "Trail Accessible Creeks & Springs", highlighted: false },
          { label: "ATV / UTV Trails", highlighted: false },
          { label: "All Level Race Tracks", highlighted: false },
          { label: "Drag Strip", highlighted: false },
          { label: "Custom RC Track", highlighted: false },
          { label: "ATV/UTV Washbay", highlighted: false },
          { label: "Public Bathhouse", highlighted: false },
          { label: "Lodge Restaurant & Bar", highlighted: false },
          { label: "Food Truck Court", highlighted: false },
          { label: "Pavilion Venue and Gardens", highlighted: false },
          { label: "General Store and Coffee Shop", highlighted: false },
          { label: "Pool Side Bar", highlighted: false },
        ],
        linksColumn: [
          { label: "FAQs" },
          { label: "All Amenities" },
          { label: "Dining Experiences" },
          { label: "Spa Menu" },
          { label: "Guest Services" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Adventure",
        feature: {
          heading: "Discover All Adventures at AOAP",
          description:
            "Thrilling trails, guided tours, and exciting activities for every adventure seeker.",
          ctaLabel: "View all Adventures",
          video: "/Images/dropdown-section-images/Adventure/hero-section.mp4",
        },
        cards: [
          {
            title: "All Inclusive Activities",
            image:
              "/Images/dropdown-section-images/Adventure/all-inclusive-activities.png",
          },
          {
            title: "Food! All you can eat Meals!",
            image:
              "/Images/dropdown-section-images/Adventure/food.png",
          },
          {
            title: "Example Itineraries",
            image:
              "/Images/dropdown-section-images/Adventure/example-Itineraries.png",
          },
        ],
        linksColumn: [
          { label: "FAQs" },
          { label: "Adventure Overview" },
          { label: "Group Activities" },
          { label: "Safety Briefing" },
          { label: "Waiver & Policies" },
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
              "/Images/dropdown-section-images/Group Bookings/corporate-events.png",
          },
          {
            title: "Weddings",
            image:
              "/Images/dropdown-section-images/Group Bookings/weddings.png",
          },
          {
            title: "Business Retreats",
            image:
              "/Images/dropdown-section-images/Group Bookings/business-retreats.png",
          },
          {
            title: "Family Retreats",
            image:
              "/Images/dropdown-section-images/Group Bookings/family-retreats.png",
          },
          {
            title: "Event Venues",
            image:
              "/Images/dropdown-section-images/Group Bookings/event-venues.png",
          },
        ],
        linksColumn: [
          { label: "FAQs" },
          { label: "Group Packages" },
          { label: "Event Planning" },
          { label: "Catering Options" },
          { label: "Book a Tour" },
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
            image:
              "/Images/dropdown-section-images/More/about-us.png",
          },
          {
            title: "Contact Us",
            image:
              "/Images/dropdown-section-images/More/contact-us.png",
          },
          {
            title: "Upcoming Events",
            image:
              "/Images/dropdown-section-images/More/Event.png",
          },
          {
            title: "Newsroom & Announcement",
            image:
              "/Images/dropdown-section-images/More/newsroom-&-announcement.png",
          },
        ],
        simpleList: [
          { label: "Hours of Operation" },
          { label: "Invest with us" },
          { label: "Blogs" },
          { label: "Careers" },
          { label: "Terms & Conditions" },
          { label: "Privacy Policy" },
        ],
        linksColumn: [
          { label: "FAQs" },
          { label: "About AOAP" },
          { label: "Careers" },
          { label: "Press & Media" },
          { label: "Contact Us" },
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
      <header className="absolute inset-x-0 top-3 z-[60] text-white">
        <div className="bg-black/35 backdrop-blur-sm">
          <div
            className="mx-auto flex h-20 max-w-[1300px] items-center"
            style={{ paddingLeft: "0px", paddingRight: "8px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginLeft: "12px" }}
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
    <header className={`z-[60] ${isDropdownActive ? "fixed top-9 left-0 right-0 w-full" : isScrolledPastGearhead ? "relative" : "relative"} ${isHomepage && !isLightNav ? "mt-6" : ""}`} style={{ overflowX: "visible" }}>
      <div
        className={`transition-colors duration-200 ${
          isLightNav
            ? "bg-white shadow-md text-[#1F1F1F]"
            : "bg-transparent text-white"
        }`}
      >
        <div className={`${isDropdownActive ? "w-full mx-auto max-w-full px-8" : "mx-auto max-w-[1200px]"} flex h-20 items-center justify-between gap-15 ${isDropdownActive ? "pl-8 pr-8" : "pl-0 pr-7 sm:pl-0 sm:pr-6 lg:pl-0 lg:pr-8 lg:ml-[10px]"}`}>
          {/* moved right by ml-8; removed negative margins */}
          <a href="#" className="flex items-center gap-9 ml-8 shrink-0">
            <Logo
              variant={isLightNav ? "dark" : "light"}
              width={100}
              height={50}
            />
            <span className="sr-only">AOAP Home</span>
          </a>

          {/* bookingWidget now sits right of logo (also nudged by ml-4) */}
          {bookingWidget && (
            <div
              className="hidden md:flex items-center ml-12"
              style={{ transform: "translateX(75px)" }}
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
                  }`}
                  style={{
                    fontFamily: "Poppins",
                    fontSize: "11px",
                    lineHeight: "18px",
                  }}
                >
                  <Image
                    src="/images/svg/person.svg"
                    alt="Login icon"
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    unoptimized
                  />
                  <span style={{ fontWeight: 400 }}>LOGIN</span>
                </button>

                <CTAButton
                  text={bookingCTAConfig.text}
                  bgColor={bookingCTAConfig.bgColor}
                  isMobile={false}
                />

                <button
                  className={`flex items-center gap-1 ${
                    isLightNav ? "text-[#1F1F1F]" : "text-white"
                  }`}
                  style={{
                    fontFamily: "Poppins",
                    fontSize: "11px",
                    fontWeight: 400,
                    lineHeight: "18px",
                  }}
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
