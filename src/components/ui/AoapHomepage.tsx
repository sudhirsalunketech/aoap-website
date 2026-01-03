"use client";

import MobileSidebar from "@/components/MobileSidebar";
import Sidebar from "@/components/Sidebar";
import AnnouncementBar from "@/components/ui/AnnouncementBar";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import CTAButton from "@/components/ui/CTAButton";
import DiscoverWaysToStay from "@/components/ui/DiscoverWaysToStay";
import EventsSection from "@/components/ui/EventsSection";
import ExpertAdviceSection from "@/components/ui/ExpertAdviceSection";
import FoodSection from "@/components/ui/FoodSection";
import Footer from "@/components/ui/Footer";
import GearheadExperience from "@/components/ui/GearheadExperience";
import InstagramGallery from "@/components/ui/InstagramGallery";
import InteractiveMapTour from "@/components/ui/InteractiveMapTour";
import MainNavBar from "@/components/ui/MainNavBar";
import MobileBookingWidget from "@/components/ui/MobileBookingWidget";
import NewsletterSection from "@/components/ui/NewsletterSection";
import ReviewsSection from "@/components/ui/ReviewsSection";
import StickyNavBar from "@/components/ui/StickyNavBar";
import GuestSelector from "@/components/common/GuestSelector";
import { useMobile } from "@/hooks/useMobile";
import { useRouter, Link } from "@/i18n/navigation";
import { format } from "date-fns";
import Image from "next/image";
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
} from "react";
import homepageStyles from "./styles/AoapHomepage.module.scss";
import Panorama2D from "../map/Panorama2D";
/**
 * AOAP – Wireframe – Homepage – Compressed
 * Exact HTML + Tailwind-only implementation (no shadcn components).
 * Mobile-first with sensible breakpoints. Replace gray blocks with images.
 */

export default function AoapHomepageCompressed() {
  const isMobile = useMobile();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [isScrolledPastGearhead, setIsScrolledPastGearhead] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const gearheadRef = useRef<HTMLDivElement>(null);
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  const bookingCTAConfig = useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
    }),
    [isMobile]
  );

  // Prevent body scroll when sidebar is open
  React.useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  // Scroll detection for GearheadExperience section
  useEffect(() => {
    // Ensure we're in the browser
    if (typeof window === "undefined" || isMobile) return;

    const handleScroll = () => {
      if (!gearheadRef.current) {
        return;
      }

      const rect = gearheadRef.current.getBoundingClientRect();
      // Check if we've scrolled past the GearheadExperience section
      // Trigger when the bottom of the section has passed the top of the viewport
      // This means we've scrolled past the entire section
      const hasScrolledPast = rect.bottom <= 0;
      setIsScrolledPastGearhead(hasScrolledPast);
    };

    // Also check on resize in case layout changes
    const handleResize = () => {
      handleScroll();
    };

    // Use throttling for better performance
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Set up listeners immediately
    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    // Check immediately if ref is available
    if (gearheadRef.current) {
      handleScroll();
    }

    // Check periodically until ref is available (max 5 seconds)
    let checkInterval: NodeJS.Timeout | null = null;
    let checkCount = 0;
    const maxChecks = 50; // 50 * 100ms = 5 seconds max

    checkInterval = setInterval(() => {
      checkCount++;
      if (gearheadRef.current) {
        handleScroll();
        if (checkInterval) {
          clearInterval(checkInterval);
          checkInterval = null;
        }
      } else if (checkCount >= maxChecks) {
        // Stop checking after max attempts
        if (checkInterval) {
          clearInterval(checkInterval);
          checkInterval = null;
        }
      }
    }, 100);

    // Also check after a delay to catch any edge cases
    const timeoutId = setTimeout(() => {
      handleScroll();
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (checkInterval) {
        clearInterval(checkInterval);
      }
      window.removeEventListener("scroll", throttledHandleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);

  // Prefetch listings route when date range is complete for faster navigation
  const prefetchUrl = useMemo(() => {
    if (dateRange?.from && dateRange?.to && adults + children + pets > 0) {
      const startDate = format(dateRange.from, "yyyy-MM-dd");
      const endDate = format(dateRange.to, "yyyy-MM-dd");
      return `/listings?checkIn=${startDate}&checkOut=${endDate}&adults=${adults}&children=${children}&pets=${pets}`;
    }
    return null;
  }, [dateRange, adults, children, pets]);

  return (
    <div className="flex min-h-dvh bg-transparent text-gray-900 font-syne w-full max-w-full relative">
      {/* Invisible Link for prefetching listings route when dates are selected */}
      {prefetchUrl && (
        <Link
          href={prefetchUrl}
          prefetch={true}
          className="sr-only"
          aria-hidden="true"
        >
          Prefetch listings
        </Link>
      )}
      {/* Top Announcement Bar - Full width, behind sidebar */}
      <AnnouncementBar isMobile={isMobile} activeMenu={activeMenu} />

      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Desktop Sidebar - hidden on mobile */}
      {!isMobile && (
        <div
          className={`flex flex-col ${homepageStyles.desktopSidebar} relative z-50`}
        >
          <Sidebar />
        </div>
      )}
      <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
        {/* Sticky Navbar with Booking Widget - shown when scrolled past GearheadExperience on desktop */}
        <StickyNavBar
          isMobile={isMobile}
          isScrolledPastGearhead={isScrolledPastGearhead}
          bookingCTAConfig={bookingCTAConfig}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          activeMenu={activeMenu}
          onActiveMenuChange={setActiveMenu}
        />

        {/* Booking Widget - centered below navbar - hidden on desktop when scrolled past GearheadExperience */}
        <section
          className={`sticky ${isMobile ? "top-18" : "top-25"} z-30 ${!isMobile && isScrolledPastGearhead ? "hidden" : ""}`}
        >
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
            {/* Mobile-only Booking Widget */}
            {isMobile && (
              <div className="mt-1">
                <MobileBookingWidget onDateRangeChange={setDateRange} />
              </div>
            )}

            {!isMobile && (
              <div
                className={`mt-1 shadow flex items-center justify-between mx-auto ${homepageStyles.bookingWidgetContainer} ${homepageStyles.bookingWidgetContainerDesktop}`}
              >
                {/* Left block: nights + date range */}
                <BookingCalendar
                  isMobile={isMobile}
                  onDateRangeChange={setDateRange}
                />

                {/* Divider - hidden on mobile */}
                {!isMobile && <div className="h-10 w-px bg-gray-300 ml-4" />}

                {/* Guests */}
                <GuestSelector
                  adults={adults}
                  childrenCount={children}
                  pets={pets}
                  onAdultsChange={setAdults}
                  onChildrenChange={setChildren}
                  onPetsChange={setPets}
                >
                  <div
                    className={`flex items-center ${isMobile ? "gap-1.5 px-1" : "gap-3 px-6 py-3"} ${isMobile ? "shrink-0" : "flex-1"} cursor-pointer`}
                  >
                    <svg
                      className={`${isMobile ? "w-3 h-3" : "w-4 h-4"} text-gray-800 shrink-0`}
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
                    <div
                      className={`flex ${isMobile ? "flex-col" : "flex-col"}`}
                    >
                      <span
                        className={`uppercase tracking-wide text-gray-700 ${isMobile ? "text-[8px]" : ""} ${!isMobile ? homepageStyles.guestsLabelDesktop : ""}`}
                      >
                        No. of Guests
                      </span>
                      <span
                        className={`text-gray-500 ${isMobile ? "text-[9px]" : ""} ${!isMobile ? homepageStyles.guestsValueDesktop : ""}`}
                      >
                        {adults + children + pets === 0
                          ? "Add Guests"
                          : adults + children + pets === 1
                            ? "1 Guest"
                            : `${adults + children + pets} Guests`}
                      </span>
                    </div>
                  </div>
                </GuestSelector>

                {/* CTA */}
                {!isMobile && (
                  <CTAButton
                    text="Check Availability"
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
                    className={`${isMobile ? "shrink-0" : "mr-2 my-2"} ${isMobile ? homepageStyles.ctaButtonMobile : homepageStyles.ctaButtonDesktop}`}
                    disabled={adults + children + pets === 0}
                    onClick={() => {
                      if (prefetchUrl && adults + children + pets > 0) {
                        // Use startTransition for non-blocking navigation
                        startTransition(() => {
                          router.push(prefetchUrl);
                        });
                      }
                    }}
                  />
                )}
              </div>
            )}
          </div>
        </section>
        {/* Hero Banner — video with navbar inside */}
        <section
          className={`relative h-screen min-h-[700px] w-full overflow-hidden ${
            isMobile ? "-mt-19" : "-mt-17"
          }`}
        >
          {/* Video background - Desktop & Tablet */}
          {!isMobile && (
            <video
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
              src="https://aoap-dev.s3.us-east-2.amazonaws.com/public/www/995e6976-2490-451c-99c3-69c1284c26b4.mp4"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          )}
          {/* Video background - Mobile */}
          {isMobile && (
            <video
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
              src="https://aoap-dev.s3.us-east-2.amazonaws.com/public/www/40eb61c8-334a-4d5e-9c7c-f51a713f81b5.mp4"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          )}

          {/* Navbar/Header over video */}
          <MainNavBar
            isMobile={isMobile}
            bookingCTAConfig={bookingCTAConfig}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            isScrolledPastGearhead={false}
            activeMenu={activeMenu}
            onActiveMenuChange={setActiveMenu}
            isHomepage={true}
          />

          {/* Copy, positioned over the video */}
          <div
            className={`absolute ${
              isMobile
                ? "left-1/2 top-1/2 w-[90%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 text-center"
<<<<<<< HEAD
                : "left-6 top-6 sm:left-10 sm:top-50 max-w-[520px]"
            } text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-sm"} opacity-90 font-syne`}
=======
                : "left-6 top-6  sm:left-10 sm:top-60 max-w-[520px]"
            } text-white z-10`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-lg"} opacity-90 resort-pool pb-2`}
>>>>>>> origin/feat/aoap-webportal-1.1
            >
              Adventure Awaits. All-Inclusive. All Fun.
            </p>
            <h1
<<<<<<< HEAD
              className={`mt-3 ${
                isMobile ? "text-3xl leading-tight" : "text-2xl sm:text-4xl"
              } font-semibold font-syne`}
            >
              Stay 2 Nights, Get <br />
              <span className="inline-block">the 3rd Night FREE</span>
            </h1>
            <p
              className={`mt-3 ${
                isMobile ? "text-sm" : "text-sm sm:text-base"
=======
              className={` ${
                isMobile ? "text-3xl leading-snug" : "text-2xl sm:text-4xl"
              } font-bold`}
            >
              Stay 2 Nights, <br />
              Get the{" "}
              <span className="relative inline-block px-1">
                <img
                  src="/icons/home-heading-bg.svg"
                  alt="heading-bg"
                  className="absolute inset-0 w-full h-full object-contain z-[-1]"
                />
                3
                <span className="text-[0.5em] align-super leading-none">
                  rd
                </span>{" "}
                Night FREE
              </span>
            </h1>
            <p
              className={`mt-3 mb-3${
                isMobile ? "text-sm" : "text-sm sm:text-sm"
>>>>>>> origin/feat/aoap-webportal-1.1
              } opacity-90 font-syne`}
            >
              {"Limited-time offer, don't miss your chance to book."}
            </p>
            <CTAButton
              text={isMobile ? "Book Now" : "Book Now"}
              bgColor="#ffffff"
              textColor="#1F1F1F"
              iconSrc="/images/svg/car.svg"
              iconBackgroundColor="#F5A039"
              leftIconSrc={
                isMobile
                  ? "/images/svg/book-your-section-image/arrow_forward.svg"
                  : null
              }
              leftIconBackgroundColor="#F5A039"
              isMobile={isMobile}
<<<<<<< HEAD
              className={`${isMobile ? "mt-4 px-5! py-1!" : ""} ${isMobile ? homepageStyles.heroCtaButtonMobile : ""}`}
=======
              className={`${isMobile ? "mt-4 px-5! py-1!" : "mt-3"} ${
                isMobile ? homepageStyles.heroCtaButtonMobile : ""
              }`}
>>>>>>> origin/feat/aoap-webportal-1.1
            />
          </div>

          {/* Jagged border at bottom of video section - overlaps without adding space */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 ${homepageStyles.jaggedBorderTop}`}
          />
        </section>

        {/* Gearhead Experience Section */}
        <div
          ref={gearheadRef}
          className="relative z-50 w-full overflow-visible"
        >
          <GearheadExperience />
          {/* Jagged border overlay at bottom - overlaps without adding space */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-40 ${homepageStyles.jaggedBorderBottom}`}
          />
        </div>

        {/* Discover Ways to Stay Section - Desktop Only */}
        {<DiscoverWaysToStay />}

        {/* Reviews Section - Desktop Only */}
        {<ReviewsSection />}

        {/* Interactive Map Tour Section */}
        {/* <InteractiveMapTour /> */}
        <Panorama2D />

        {/* Food Section */}
        <FoodSection />

        {/* Events Section */}
        <EventsSection />

        {/* Instagram Gallery Section */}
        <InstagramGallery />

        {/* Expert Advice Section */}
        <ExpertAdviceSection />

        {/* What's happening list */}
        {/* Top amenities */}

        {/* Newsletter Section */}
        <NewsletterSection />
        {/* Footer */}
        <Footer />
      </main>
      <style jsx global>{`
        @keyframes arrow-slide {
          0% {
            transform: translateX(0);
            opacity: 1;
          }
          50% {
            transform: translateX(30px);
            opacity: 0;
          }
          51% {
            transform: translateX(-30px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .group:hover .booking-icon-wrapper {
          background-color: #494745 !important;
          border-color: #494745 !important;
        }

        .group:hover .booking-arrow-animation {
          animation: arrow-slide 0.6s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
