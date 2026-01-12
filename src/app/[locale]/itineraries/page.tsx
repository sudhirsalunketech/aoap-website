"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";

import { useMobile } from "@/hooks/useMobile";

import AnnouncementBar from "@/components/ui/AnnouncementBar";
import MainNavBar from "@/components/ui/MainNavBar";
import MobileSidebar from "@/components/MobileSidebar";
import BookingAvailabilityWidget from "@/components/common/BookingAvailabilityWidget";

// Itinerary Icons
import ThrillSeekerIcon from "@/components/icons/itineraries/ThrillSeekerIcon";
import FamilyIcon from "@/components/icons/itineraries/FamilyIcon";
import CouplesIcon from "@/components/icons/itineraries/CouplesIcon";

// CTA Button
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import smokeAnimation from "../../../../public/icons/smoke.json";

import styles from "./itineraries.module.scss";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

// Category tab types
type CategoryType = "thrill-seekers" | "family" | "couples";
type DurationType = "3-day" | "5-day" | "7-day";

export default function ItinerariesPage() {
  const isMobile = useMobile();

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<CategoryType>("thrill-seekers");
  const [activeDuration, setActiveDuration] = useState<DurationType>("3-day");

  const bookingCTAConfig = useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
      onClick: () => {
        if (typeof window !== "undefined") {
          window.open(
            "https://www.campspot.com/book/americas-outdoor-adventure-park",
            "_blank",
            "noopener,noreferrer"
          );
        }
      },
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

  return (
    <div className={`${styles.itinerariesPage} ${styles.pagerWrapper}`}>
      {/* Top Announcement Bar - Full width */}
      <AnnouncementBar
        isMobile={isMobile}
        activeMenu={activeMenu}
        isSticky={false}
      />
      <main
        className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden overflow-y-hidden"
        style={{ marginTop: "-1em" }}
      >
        {/* Hero Banner — image with navbar inside */}
        <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
          {/* Hero Background Image */}
          <Image
            src="/images/itineraries/itineraries-hero.png"
            alt="Example Itineraries for Every Kind of Explorer"
            fill
            priority
            className={styles.heroImage}
          />

          {/* Dark Overlay */}
          <div className={styles.heroOverlay} />

          {/* Navbar/Header over image */}
          <MainNavBar
            isMobile={isMobile}
            bookingCTAConfig={bookingCTAConfig}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            isScrolledPastGearhead={false}
            activeMenu={activeMenu}
            onActiveMenuChange={setActiveMenu}
            isHomepage={false}
            className="mt-4"
          />

          {/* Booking Widget - positioned over hero */}
          {!isMobile && (
            <div
              className={`mt-1 shadow flex items-center justify-between mx-auto px-5 ${styles.bookingWidgetContainer} ${styles.bookingWidgetContainerDesktop}`}
            >
              <BookingAvailabilityWidget isMobile={isMobile} />
            </div>
          )}

          {/* Hero Title - centered in the middle of hero */}
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroTitleHighlight}>
                Example Itineraries
                <img
                  src="/images/svg/itineraries/orange-sketch-effect.svg"
                  alt=""
                  className={styles.heroSketchEffect}
                  aria-hidden="true"
                />
              </span>{" "}
              <span>for Every Kind of Explorer.</span>
            </h1>
          </div>

          {/* Grunge border at bottom of hero section */}
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 ${styles.grungeBorder}`}
          />
        </section>

        {/* Introduction Section */}
        <section className={styles.introSection}>
          <div className={styles.introContent}>
            <h2 className={styles.introTitle}>
              Your Adventure,{" "}
              <span className={styles.introTitleHighlight}>Planned.</span>
            </h2>
            <p className={styles.introDescription}>
              Not sure how to plan your stay? We&apos;ve mapped out sample
              itineraries to help you make the most of AOAP — whether
              you&apos;re chasing adrenaline, planning a romantic escape, or
              traveling with the whole crew. Choose your style, pick your trip
              length, and get ready for an all-inclusive experience built for
              unforgettable days (and even better nights).
            </p>
          </div>
        </section>

        {/* Itinerary Section - Green Background */}
        <section className={styles.itinerarySection}>
          {/* Wave pattern overlay */}
          <div className={styles.itineraryWaves} />

          {/* Top border */}
          <div className={styles.itineraryBorderTop} />

          {/* Bottom border (rotated) */}
          <div className={styles.itineraryBorderBottom} />

          {/* Category Tabs */}
          <div className={styles.categoryTabsWrapper}>
            {/* For Thrill Seekers Tab */}
            <button
              type="button"
              className={`mr-2 ${styles.categoryTab} ${
                activeCategory === "thrill-seekers"
                  ? styles.categoryTabActive
                  : ""
              }`}
              onClick={() => setActiveCategory("thrill-seekers")}
            >
              <span className={styles.categoryTabIcon}>
                <ThrillSeekerIcon />
              </span>
              <span className={styles.categoryTabText}>For Thrill Seekers</span>
            </button>

            {/* For Family Tab */}
            <button
              type="button"
              className={`mr-2 ${styles.categoryTab} ${
                activeCategory === "family" ? styles.categoryTabActive : ""
              }`}
              onClick={() => setActiveCategory("family")}
            >
              <span className={styles.categoryTabIcon}>
                <FamilyIcon />
              </span>
              <span className={styles.categoryTabText}>For Family</span>
            </button>

            {/* For Couples Tab */}
            <button
              type="button"
              className={`${styles.categoryTab} ${
                activeCategory === "couples" ? styles.categoryTabActive : ""
              }`}
              onClick={() => setActiveCategory("couples")}
            >
              <span className={styles.categoryTabIcon}>
                <CouplesIcon />
              </span>
              <span className={styles.categoryTabText}>For Couples</span>
            </button>
          </div>

          {/* Content Card */}
          <div className={styles.itineraryParentWrapper}>
            {/* Duration Tabs Header */}
            <div className={styles.durationTabsHeader}>
              <div className={styles.durationTabsWrapper}>
                <button
                  type="button"
                  className={`${styles.durationTab} ${
                    activeDuration === "3-day" ? styles.durationTabActive : ""
                  }`}
                  onClick={() => setActiveDuration("3-day")}
                >
                  3-Day Itinerary
                </button>
                <button
                  type="button"
                  className={`${styles.durationTab} ${
                    activeDuration === "5-day" ? styles.durationTabActive : ""
                  }`}
                  onClick={() => setActiveDuration("5-day")}
                >
                  5-Day Itinerary
                </button>
                <button
                  type="button"
                  className={`${styles.durationTab} ${
                    activeDuration === "7-day" ? styles.durationTabActive : ""
                  }`}
                  onClick={() => setActiveDuration("7-day")}
                >
                  7-Day Itinerary
                </button>
              </div>
            </div>

            {/* Itinerary Title Row */}
            <div className={styles.itineraryTitleRow}>
              <h2 className={styles.itineraryTitle}>
                3-Day Thrill Seekers Retreat
              </h2>
              <div className={styles.itineraryActions}>
                <button type="button" className={styles.itineraryActionBtn}>
                  <img
                    src="/icons/whatsapp.svg"
                    alt="WhatsApp"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Send Itinerary</span>
                </button>
                <button type="button" className={styles.itineraryActionBtn}>
                  <img
                    src="/icons/download.svg"
                    alt="Download"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Download Itinerary</span>
                </button>
                <button type="button" className={styles.itineraryActionBtn}>
                  <img
                    src="/icons/email.svg"
                    alt="Email"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Email Itinerary</span>
                </button>
                <button type="button" className={styles.itineraryActionBtn}>
                  <img
                    src="/icons/headphone.svg"
                    alt="Talk to Experts"
                    className={styles.itineraryActionIcon}
                  />
                  <span>Talk to Experts</span>
                </button>
              </div>
            </div>

            {/* CTA Buttons Row */}
            <div className={styles.ctaButtonsRow}>
              <CTAButtonV2
                text="Book My Experience"
                variant="orange"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.open(
                      "https://www.campspot.com/book/americas-outdoor-adventure-park",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
              />
              <CTAButtonV2
                text="Get in Touch with us"
                variant="white"
                hoverAnimation={smokeAnimation}
                showAnimation={true}
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.href = "/contact-us";
                  }
                }}
              />
            </div>

            {/* Itinerary Content */}
            <div className={styles.itineraryContainer}>
              <div className={styles.dayContainer}>Day 1</div>
              <div className={styles.itineraryDetails}>
                <div className={styles.headerTxt}>Arrival & Kickoff</div>
                <div className={styles.dayDetailsWrapper}>
                  <div className={styles.timeWrapper}>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>8:00–10:00 AM</span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>
                        11:00 AM – 2:00 PM{" "}
                      </span>
                      <hr
                        className={`${styles.divider} ${styles.dividerMaxHeight} `}
                      />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>2:00 – 4:00 PM </span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>6:00 – 9:00 PM</span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>7:00 – 10:00 PM</span>
                    </div>
                  </div>
                  <div className={`${styles.detailsText}`}>
                    <p className={`${styles.infoText} ${styles.sidePadding} `}>
                      Breakfast & grab-and-go lunch
                    </p>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Choose 2, unless Racing Clinic, Shooting Range, or
                      Dirtbike clinic. <br /> As those will fill the entire
                      activity block.
                    </p>
                    <ul
                      className={`${styles.activityList} ${styles.commonList} ${styles.sidePadding}`}
                    >
                      <li>Racing Clinic</li>
                      <li>Shooting range</li>
                      <li>Dirt bike Clinic</li>
                      <li>Archery</li>
                      <li>Axe Throwing </li>
                      <li>Geocaching</li>
                      <li>Nature hike</li>
                      <li>Bushcraft</li>
                      <li>Mountain biking </li>
                    </ul>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Enjoy Park Amenities
                    </p>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Dinner
                    </p>
                    <hr className={styles.divider} />

                    <p className={`${styles.infoText} ${styles.paddingTop}`}>
                      <ul
                        className={`${styles.commonList} ${styles.sidePadding}`}
                      >
                        <li>Bow Fishing Night Adventure</li>
                        <li>Gigging</li>
                        <li>Guided night ride </li>
                        <li>Bonfire</li>
                      </ul>
                    </p>
                  </div>
                  <div className={`${styles.activityImageWrapper}`}>
                    <img
                      src="/images/itineraries/itinerary-1.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-2.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-2.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-4.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-1.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-5.png"
                      alt="Activity"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2 nd Day Itinerary Content */}
            <div className={styles.itineraryContainer}>
              <div className={styles.dayContainer}>Day 2</div>
              <div className={styles.itineraryDetails}>
                <div className={styles.headerTxt}>Arrival & Kickoff</div>
                <div className={styles.dayDetailsWrapper}>
                  <div className={styles.timeWrapper}>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>8:00–10:00 AM</span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>
                        11:00 AM – 2:00 PM{" "}
                      </span>
                      <hr
                        className={`${styles.divider} ${styles.dividerMaxHeight} `}
                      />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>2:00 – 4:00 PM </span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>6:00 – 9:00 PM</span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>7:00 – 10:00 PM</span>
                    </div>
                  </div>
                  <div className={`${styles.detailsText}`}>
                    <p className={`${styles.infoText} ${styles.sidePadding} `}>
                      Breakfast & grab-and-go lunch
                    </p>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Choose 2, unless Racing Clinic, Shooting Range, or
                      Dirtbike clinic. <br /> As those will fill the entire
                      activity block.
                    </p>
                    <ul
                      className={`${styles.activityList} ${styles.commonList} ${styles.sidePadding}`}
                    >
                      <li>Racing Clinic</li>
                      <li>Shooting range</li>
                      <li>Dirt bike Clinic</li>
                      <li>Archery</li>
                      <li>Axe Throwing </li>
                      <li>Geocaching</li>
                      <li>Nature hike</li>
                      <li>Bushcraft</li>
                      <li>Mountain biking </li>
                    </ul>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Enjoy Park Amenities
                    </p>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Dinner
                    </p>
                    <hr className={styles.divider} />

                    <p className={`${styles.infoText} ${styles.paddingTop}`}>
                      <ul
                        className={`${styles.commonList} ${styles.sidePadding}`}
                      >
                        <li>Bow Fishing Night Adventure</li>
                        <li>Gigging</li>
                        <li>Guided night ride </li>
                        <li>Bonfire</li>
                      </ul>
                    </p>
                  </div>
                  <div className={`${styles.activityImageWrapper}`}>
                    <img
                      src="/images/itineraries/itinerary-1.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-2.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-2.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-4.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-1.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-5.png"
                      alt="Activity"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3 nd Day Itinerary Content */}
            <div className={styles.itineraryContainer}>
              <div className={styles.dayContainer}>Day 3</div>
              <div className={styles.itineraryDetails}>
                <div className={styles.headerTxt}>Arrival & Kickoff</div>
                <div className={styles.dayDetailsWrapper}>
                  <div className={styles.timeWrapper}>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>8:00–10:00 AM</span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>
                        11:00 AM – 2:00 PM{" "}
                      </span>
                      <hr
                        className={`${styles.divider} ${styles.dividerMaxHeight} `}
                      />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>2:00 – 4:00 PM </span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>6:00 – 9:00 PM</span>
                      <hr className={styles.divider} />
                    </div>
                    <div className={styles.timeContainer}>
                      <span
                        className={`${styles.timeIcon} material-symbols-outlined`}
                      >
                        schedule
                      </span>
                      <span className={styles.timeText}>7:00 – 10:00 PM</span>
                    </div>
                  </div>
                  <div className={`${styles.detailsText}`}>
                    <p className={`${styles.infoText} ${styles.sidePadding} `}>
                      Breakfast & grab-and-go lunch
                    </p>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Choose 2, unless Racing Clinic, Shooting Range, or
                      Dirtbike clinic. <br /> As those will fill the entire
                      activity block.
                    </p>
                    <ul
                      className={`${styles.activityList} ${styles.commonList} ${styles.sidePadding}`}
                    >
                      <li>Racing Clinic</li>
                      <li>Shooting range</li>
                      <li>Dirt bike Clinic</li>
                      <li>Archery</li>
                      <li>Axe Throwing </li>
                      <li>Geocaching</li>
                      <li>Nature hike</li>
                      <li>Bushcraft</li>
                      <li>Mountain biking </li>
                    </ul>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Enjoy Park Amenities
                    </p>
                    <hr className={styles.divider} />

                    <p
                      className={`${styles.infoText} ${styles.sidePadding} ${styles.paddingTop}`}
                    >
                      Dinner
                    </p>
                    <hr className={styles.divider} />

                    <p className={`${styles.infoText} ${styles.paddingTop}`}>
                      <ul
                        className={`${styles.commonList} ${styles.sidePadding}`}
                      >
                        <li>Bow Fishing Night Adventure</li>
                        <li>Gigging</li>
                        <li>Guided night ride </li>
                        <li>Bonfire</li>
                      </ul>
                    </p>
                  </div>
                  <div className={`${styles.activityImageWrapper}`}>
                    <img
                      src="/images/itineraries/itinerary-1.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-2.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-2.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-4.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-1.png"
                      alt="Activity"
                    />
                    <img
                      src="/images/itineraries/itinerary-5.png"
                      alt="Activity"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ScenicFooterBlock />
      </main>
    </div>
  );
}
