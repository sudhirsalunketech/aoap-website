"use client";

import AccountHeader from "@/components/account/AccountHeader";
import AccountSidebar from "@/components/account/AccountSidebar";
import ActiveBookingsView from "@/components/account/ActiveBookingsView";
import BookingDetailsView from "@/components/account/BookingDetailsView";
import LogoutView from "@/components/account/LogoutView";
import MyTestimonialsView from "@/components/account/MyTestimonialsView";
import { createNavItems } from "@/components/account/navItems";
import OverviewView from "@/components/account/OverviewView";
import SavedGuestsView from "@/components/account/SavedGuestsView";
import SendUpdateRequestView from "@/components/account/SendUpdateRequestView";
import YourDetailsView from "@/components/account/YourDetailsView";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { useMobile } from "@/hooks/useMobile";
import { Link } from "@/i18n/navigation";
import { setTokenFromCallback } from "@/store/features/authSlice";
import { useAppDispatch } from "@/store/hooks";
import type { NavItem } from "@/types/account";
import { AccountSection, BookingSubSection } from "@/types/accountSections";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import styles from "./page.module.scss";

// Brand orange color from SCSS variables - matches $brand-orange
const BRAND_ORANGE = "#f5a039";

function AccountPageContent() {
  const t = useTranslations("Account");
  const isMobile = useMobile();
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [expandedBookings, setExpandedBookings] = useState(true);
  const [activeSection, setActiveSection] = useState<AccountSection>(
    AccountSection.OVERVIEW
  );
  const [activeSubSection, setActiveSubSection] =
    useState<BookingSubSection | null>(null);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [showBookingDetails, setShowBookingDetails] = useState(false);

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      localStorage.setItem("token", token);
      dispatch(setTokenFromCallback(token));

      const url = new URL(window.location.href);
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.toString());
    }
  }, [searchParams, dispatch]);

  const bookingCTAConfig = {
    text: isMobile ? t("book") : t("bookMyExperience"),
    bgColor: BRAND_ORANGE,
  };

  const NavItems = createNavItems(activeSection);

  const handleNavItemClick = (item: NavItem) => {
    // Reset booking details view when navigating
    if (showBookingDetails) {
      setShowBookingDetails(false);
    }

    if (item.isSubItem) {
      // Handle sub-items (Active Bookings, Past Bookings) as regular sections
      setActiveSection(AccountSection.BOOKINGS);
      setActiveSubSection(item.label as BookingSubSection);
    } else if (item.subItems) {
      setExpandedBookings(!expandedBookings);
      if (!expandedBookings && activeSubSection) {
        return;
      }
    } else {
      setActiveSection(item.label as AccountSection);
      setActiveSubSection(null);
    }
  };

  const handleSubItemClick = (subItem: string) => {
    // Reset booking details view when navigating
    if (showBookingDetails) {
      setShowBookingDetails(false);
    }

    setActiveSubSection(subItem as BookingSubSection);
    setActiveSection(AccountSection.BOOKINGS);
    if (!expandedBookings) {
      setExpandedBookings(true);
    }
  };

  const renderHeader = () => {
    if (showBookingDetails) {
      return null; // Booking details has its own header
    }

    if (activeSubSection === BookingSubSection.ACTIVE_BOOKINGS) {
      return <AccountHeader title={t("activeBookings")} />;
    }

    if (activeSubSection === BookingSubSection.PAST_BOOKINGS) {
      return <AccountHeader title="Past Bookings" />;
    }

    switch (activeSection) {
      case AccountSection.OVERVIEW:
        return <AccountHeader title={"Overview"} />;
      case AccountSection.YOUR_DETAILS:
        return <AccountHeader title={t("yourDetails")} />;
      case AccountSection.SEND_UPDATE_REQUEST:
        return <AccountHeader title={t("sendUpdateRequest")} />;
      case AccountSection.SAVED_GUESTS:
        return <AccountHeader title={t("savedGuests")} />;
      case AccountSection.MY_TESTIMONIALS:
        return <AccountHeader title={t("myTestimonials")} />;
      case AccountSection.LOGOUT:
        return <AccountHeader title={t("logout")} />;
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (showBookingDetails) {
      return <BookingDetailsView onBack={() => setShowBookingDetails(false)} />;
    }

    if (activeSubSection === BookingSubSection.ACTIVE_BOOKINGS) {
      return <ActiveBookingsView type="active" />;
    }

    if (activeSubSection === BookingSubSection.PAST_BOOKINGS) {
      return <ActiveBookingsView type="past" />;
    }

    if (!activeSubSection && activeSection === AccountSection.OVERVIEW) {
      return (
        <OverviewView
          onViewBookingDetails={() => {
            setShowBookingDetails(true);
          }}
        />
      );
    }

    if (!activeSubSection && activeSection === AccountSection.YOUR_DETAILS) {
      return (
        <YourDetailsView
          isEditing={isEditingDetails}
          setIsEditing={setIsEditingDetails}
        />
      );
    }

    if (activeSection === AccountSection.SEND_UPDATE_REQUEST) {
      return <SendUpdateRequestView />;
    }

    if (activeSection === AccountSection.SAVED_GUESTS) {
      return <SavedGuestsView />;
    }

    if (activeSection === AccountSection.MY_TESTIMONIALS) {
      return <MyTestimonialsView />;
    }

    if (activeSection === AccountSection.LOGOUT) {
      return <LogoutView />;
    }

    return null;
  };

  return (
    <div
      className={styles.page}
      style={{
        backgroundImage: "url('/images/account/main-background.jpg')",
      }}
    >
      <MainNavbarV2 stickyByDefault={true} hideCta={true} />

      <div className={styles.contentWrapper}>
        <div className={styles.backNav}>
          <button
            type="button"
            onClick={() => router.back()}
            className={styles.backButton}
          >
            <Image
              src="/images/svg/arrow_back.svg"
              alt="Back"
              width={20}
              height={20}
              className={styles.backArrow}
            />
            <span>Back</span>
          </button>
          <span className={styles.backDivider}>|</span>
          <div className={styles.backTrail}>
            <Link href="/" className={styles.trailLink}>
              Home
            </Link>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={styles.trailSeparator}
            >
              <path
                d="M9 5L16 12L9 19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className={styles.currentTrail}>My Account</span>
          </div>
        </div>

        {/* Main Content */}
        <div className={`${styles.mainContent} mx-auto`}>
          <h1 className={styles.pageTitle}>{t("pageTitle")}</h1>

          <div className={styles.layout}>
            <AccountSidebar
              navItems={NavItems}
              expandedBookings={expandedBookings}
              activeSubSection={activeSubSection}
              onItemClick={handleNavItemClick}
              onSubItemClick={handleSubItemClick}
            />

            {/* Main Content Column */}
            <div className={styles.mainColumn}>
              {!showBookingDetails && renderHeader()}

              {/* Main Content Area */}
              {showBookingDetails ? (
                <div className={styles.contentArea}>{renderContent()}</div>
              ) : (
                <main
                  className={
                    activeSubSection === BookingSubSection.ACTIVE_BOOKINGS ||
                    activeSubSection === BookingSubSection.PAST_BOOKINGS
                      ? styles.mainContentAreaActiveBookings
                      : activeSection === AccountSection.YOUR_DETAILS
                        ? styles.mainContentAreaYourDetails
                        : styles.mainContentArea
                  }
                >
                  {renderContent()}
                </main>
              )}
            </div>
          </div>
        </div>
        <ScenicFooterBlock />
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AccountPageContent />
    </Suspense>
  );
}
