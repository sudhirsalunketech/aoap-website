"use client";

import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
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
import type { NavItem } from "@/types/accounts";
import YourDetailsView from "@/components/account/YourDetailsView";
import EditIcon from "@/components/icons/EditIcon";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import { useTranslations } from "next-intl";
import { useState } from "react";
import styles from "./page.module.scss";

// Brand orange color from SCSS variables - matches $brand-orange
const BRAND_ORANGE = "#f5a039";

export default function AccountPage() {
  const t = useTranslations("Account");
  const isMobile = useMobile();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [expandedBookings, setExpandedBookings] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("Overview");
  const [activeSubSection, setActiveSubSection] = useState<string | null>(null);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [showBookingDetails, setShowBookingDetails] = useState(false);

  const bookingCTAConfig = {
    text: isMobile ? t("book") : t("bookMyExperience"),
    bgColor: BRAND_ORANGE,
  };

  const NavItems = createNavItems(activeSection, activeSubSection);

  const handleNavItemClick = (item: NavItem) => {
    // Reset booking details view when navigating
    if (showBookingDetails) {
      setShowBookingDetails(false);
    }

    if (item.isSubItem) {
      // Handle sub-items (Active Bookings, Past Bookings) as regular sections
      setActiveSection("Bookings");
      setActiveSubSection(item.label);
    } else if (item.subItems) {
      setExpandedBookings(!expandedBookings);
      if (!expandedBookings && activeSubSection) {
        return;
      }
    } else {
      setActiveSection(item.label);
      setActiveSubSection(null);
    }
  };

  const handleSubItemClick = (subItem: string) => {
    // Reset booking details view when navigating
    if (showBookingDetails) {
      setShowBookingDetails(false);
    }

    setActiveSubSection(subItem);
    setActiveSection("Bookings");
    if (!expandedBookings) {
      setExpandedBookings(true);
    }
  };

  const renderHeader = () => {
    if (showBookingDetails) {
      return null; // Booking details has its own header
    }

    if (activeSubSection === "Active Bookings") {
      return <AccountHeader title={t("activeBookings")} />;
    }

    switch (activeSection) {
      case "Overview":
        return (
          <AccountHeader
            title={t("helloAdrian")}
            subtitle={t("nextAdventureSubtitle")}
          />
        );
      case "Your Details":
        return (
          <AccountHeader
            title={t("yourDetails")}
            subtitle={t("yourDetailsSubtitle")}
            actionButton={
              !isEditingDetails && (
                <button
                  onClick={() => setIsEditingDetails(true)}
                  className={styles.editButton}
                >
                  <EditIcon className={styles.editButtonIcon} />
                  {t("editDetails")}
                </button>
              )
            }
          />
        );
      case "Send Update Request":
        return <AccountHeader title={t("sendUpdateRequest")} />;
      case "Saved Guests":
        return <AccountHeader title={t("savedGuests")} />;
      case "My Testimonials":
        return <AccountHeader title={t("myTestimonials")} />;
      case "Logout":
        return <AccountHeader title={t("logout")} />;
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (showBookingDetails) {
      return <BookingDetailsView onBack={() => setShowBookingDetails(false)} />;
    }

    if (activeSubSection === "Active Bookings") {
      return <ActiveBookingsView />;
    }

    if (!activeSubSection && activeSection === "Overview") {
      return (
        <OverviewView
          onViewBookingDetails={() => {
            setShowBookingDetails(true);
          }}
        />
      );
    }

    if (!activeSubSection && activeSection === "Your Details") {
      return (
        <YourDetailsView
          isEditing={isEditingDetails}
          setIsEditing={setIsEditingDetails}
        />
      );
    }

    if (activeSection === "Send Update Request") {
      return <SendUpdateRequestView />;
    }

    if (activeSection === "Saved Guests") {
      return <SavedGuestsView />;
    }

    if (activeSection === "My Testimonials") {
      return <MyTestimonialsView />;
    }

    if (activeSection === "Logout") {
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
      <div
        className={`${styles.bookingCTAWrapper} ${isMobile ? styles.mobile : styles.desktop}`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={bookingCTAConfig}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={true}
          activeMenu={activeMenu}
          onActiveMenuChange={setActiveMenu}
        />
      </div>

      <div className={styles.contentWrapper}>
        <AccountBreadcrumb />

        {/* Main Content */}
        <div className={styles.mainContent}>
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
                <main className={styles.mainContentArea}>
                  {renderContent()}
                </main>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
