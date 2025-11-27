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
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import { useState } from "react";
import styles from "./page.module.scss";

export default function AccountPage() {
  const isMobile = useMobile();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [expandedBookings, setExpandedBookings] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("Overview");
  const [activeSubSection, setActiveSubSection] = useState<string | null>(null);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [showBookingDetails, setShowBookingDetails] = useState(false);

  const bookingCTAConfig = {
    text: isMobile ? "Book" : "Book My Experience",
    bgColor: "#F5A039",
  };

  const navItems = createNavItems(activeSection);

  const handleNavItemClick = (item: NavItem) => {
    // Reset booking details view when navigating
    if (showBookingDetails) {
      setShowBookingDetails(false);
    }
    
    if (item.subItems) {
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
      return <AccountHeader title="Active Bookings" />;
    }

    switch (activeSection) {
      case "Overview":
        return (
          <AccountHeader
            title="Hello, Adrian"
            subtitle="Your next adventure begins soon. Let's get everything ready!"
          />
        );
      case "Your Details":
        return (
          <AccountHeader
            title="Your Details"
            subtitle="Manage your personal information and account settings"
            actionButton={
              !isEditingDetails && (
                <button
                  onClick={() => setIsEditingDetails(true)}
                  className={styles.editButton}
                >
                  <svg className={styles.editButtonIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Details
                </button>
              )
            }
          />
        );
      case "Send Update Request":
        return <AccountHeader title="Send Update Request" />;
      case "Saved Guests":
        return <AccountHeader title="Saved Guests" />;
      case "My Testimonials":
        return <AccountHeader title="My Testimonials" />;
      case "Logout":
        return <AccountHeader title="Logout" />;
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
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .calendar-icon-orange svg g path {
          fill: #F5A039 !important;
        }
      `}} />
      <div 
        className={styles.page}
        style={{
          backgroundImage: "url('/images/account/main-background.jpg')",
        }}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={bookingCTAConfig}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={true}
          activeMenu={activeMenu}
          onActiveMenuChange={setActiveMenu}
        />
        
        <div className={styles.contentWrapper}>
          <AccountBreadcrumb />

          {/* Main Content */}
          <div className={styles.mainContent}>
            <h1 className={styles.pageTitle}>Your Account</h1>

            <div className={styles.layout}>
              <AccountSidebar
                navItems={navItems}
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
                  <div className={styles.contentArea}>
                    {renderContent()}
                  </div>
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
    </>
  );
}
