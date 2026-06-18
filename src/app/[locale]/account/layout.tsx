"use client";

import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import AccountHeader from "@/components/account/AccountHeader";
import AccountSidebar from "@/components/account/AccountSidebar";
import LogoutView from "@/components/account/LogoutView";
import { createNavItems } from "@/components/account/navItems";
import BackButton from "@/components/common/BackButton";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";

import { LABEL_TO_ROUTE } from "@/constants/account";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { setTokenFromCallback } from "@/store/features/authSlice";
import { useAppDispatch } from "@/store/hooks";

import type { NavItem } from "@/types/account";

import styles from "./page.module.scss";

type AccountPathKey =
  | "overview"
  | "profile"
  | "active-bookings"
  | "past-bookings"
  | "send-update-request"
  | "saved-guests"
  | "testimonials"
  | "booking-details";

function getAccountPathKey(pathname: string): AccountPathKey {
  const normalizedPath = pathname.replace(/\/$/, "");
  if (normalizedPath.includes("/account/booking-details")) {
    return "booking-details";
  }
  const match = normalizedPath.match(/\/account(?:\/([^/]+))?$/);
  const segment = match?.[1];

  switch (segment) {
    case "profile":
      return "profile";
    case "active-bookings":
      return "active-bookings";
    case "past-bookings":
      return "past-bookings";
    case "send-update-request":
      return "send-update-request";
    case "saved-guests":
      return "saved-guests";
    case "testimonials":
      return "testimonials";
    case "booking-details":
      return "booking-details";
    default:
      return "overview";
  }
}

function getHeaderTitle(
  pathKey: AccountPathKey,
  t: ReturnType<typeof useTranslations>
) {
  switch (pathKey) {
    case "overview":
      return "Overview";
    case "profile":
      return t("yourDetails");
    case "active-bookings":
      return t("activeBookings");
    case "past-bookings":
      return "Past Bookings";
    case "send-update-request":
      return t("sendUpdateRequest");
    case "saved-guests":
      return t("savedGuests");
    case "testimonials":
      return t("myTestimonials");
    case "booking-details":
    default:
      return null;
  }
}

function getBreadcrumbLabel(
  pathKey: AccountPathKey,
  t: ReturnType<typeof useTranslations>
) {
  switch (pathKey) {
    case "profile":
      return t("yourDetails");
    case "active-bookings":
      return t("activeBookings");
    case "past-bookings":
      return "Past Bookings";
    case "send-update-request":
      return t("sendUpdateRequest");
    case "saved-guests":
      return t("savedGuests");
    case "testimonials":
      return t("myTestimonials");
    case "booking-details":
      return "Booking Details";
    case "overview":
    default:
      return null;
  }
}

export default function AccountLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const t = useTranslations("Account");
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [expandedBookings, setExpandedBookings] = useState<boolean>(true);
  const [showLogoutView, setShowLogoutView] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const pathKey = getAccountPathKey(pathname);

  const activeSection = useMemo(() => {
    if (showLogoutView) {
      return "Logout";
    }
    if (pathKey === "active-bookings" || pathKey === "past-bookings") {
      return "Bookings";
    }
    if (pathKey === "profile") {
      return "Your Details";
    }
    if (pathKey === "send-update-request") {
      return "Send Update Request";
    }
    if (pathKey === "saved-guests") {
      return "Saved Guests";
    }
    if (pathKey === "testimonials") {
      return "My Testimonials";
    }
    return "Overview";
  }, [pathKey, showLogoutView]);

  const activeSubSection =
    pathKey === "active-bookings"
      ? "Active Bookings"
      : pathKey === "past-bookings"
        ? "Past Bookings"
        : null;

  const navItems = createNavItems(activeSection);
  const headerTitle = showLogoutView ? t("logout") : getHeaderTitle(pathKey, t);
  const breadcrumbLabel = showLogoutView
    ? t("logout")
    : getBreadcrumbLabel(pathKey, t);

  useEffect(() => {
    if (pathKey === "active-bookings" || pathKey === "past-bookings") {
      setExpandedBookings(true);
    }
  }, [pathKey]);

  useEffect(() => {
    setShowLogoutView(false);
  }, [pathname]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get("token");

    if (!token) {
      return;
    }

    localStorage.setItem("token", token);
    dispatch(setTokenFromCallback(token));
    url.searchParams.delete("token");
    window.history.replaceState({}, "", url.toString());
  }, [dispatch]);

  const handleNavItemClick = (item: NavItem) => {
    if (item.label === "Bookings") {
      setShowLogoutView(false);
      setExpandedBookings((prev) => !prev);
      return;
    }

    if (item.label === "Logout") {
      setShowLogoutView(true);
      return;
    }

    setShowLogoutView(false);
    const route = LABEL_TO_ROUTE[item.label];
    if (route) {
      router.push(route);
    }
  };

  const handleSubItemClick = (subItem: string) => {
    setShowLogoutView(false);
    setExpandedBookings(true);
    if (subItem === "Active Bookings") {
      router.push("/account/active-bookings");
      return;
    }
    if (subItem === "Past Bookings") {
      router.push("/account/past-bookings");
    }
  };

  const contentClassName = showLogoutView
    ? styles.mainContentArea
    : pathKey === "booking-details"
      ? null
      : pathKey === "active-bookings" || pathKey === "past-bookings"
        ? styles.mainContentAreaActiveBookings
        : pathKey === "profile" || pathKey === "overview"
          ? styles.mainContentAreaYourDetails
          : styles.mainContentArea;

  return (
    <div
      className={styles.page}
      style={{ backgroundImage: "url('/images/account/main-background.jpg')" }}
    >
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <MainNavbarV2
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        stickyByDefault={true}
        hideCta={true}
        hideBookingWidget={true}
      />

      <div className={styles.contentWrapper}>
        <div className={cn(styles.backNav, "pl-22")}>
          <BackButton onClick={() => router.back()} />
          <span className={styles.backDivider}>|</span>
          <div className={styles.backTrail}>
            <Link href="/" className={styles.trailLink}>
              Home
            </Link>
            <ChevronRight
              aria-hidden="true"
              className={styles.trailSeparator}
              strokeWidth={2.2}
            />
            {breadcrumbLabel ? (
              <>
                <Link href="/account" className={styles.trailLink}>
                  My Account
                </Link>
                <ChevronRight
                  aria-hidden="true"
                  className={styles.trailSeparator}
                  strokeWidth={2.2}
                />
                <span className={styles.currentTrail}>{breadcrumbLabel}</span>
              </>
            ) : (
              <span className={styles.currentTrail}>My Account</span>
            )}
          </div>
        </div>

        <div
          className={`${styles.mainContent} mx-auto mt-18 md:mt-[80px] md:mt-0`}
        >
          <h1 className={styles.pageTitle}>{t("pageTitle")}</h1>

          <div className={styles.layout}>
            <div className={styles.sidebarDesktop}>
              <AccountSidebar
                navItems={navItems}
                expandedBookings={expandedBookings}
                activeSubSection={activeSubSection}
                onItemClick={handleNavItemClick}
                onSubItemClick={handleSubItemClick}
              />
            </div>

            <div className={styles.mainColumn}>
              <div className={styles.mobileBackNav}>
                <BackButton onClick={() => router.back()} />
              </div>
              {headerTitle ? <AccountHeader title={headerTitle} /> : null}
              {contentClassName ? (
                <main className={contentClassName}>
                  {showLogoutView ? <LogoutView /> : children}
                </main>
              ) : (
                <div className={styles.contentArea}>{children}</div>
              )}
            </div>
          </div>
        </div>
        <ScenicFooterBlock />
      </div>
    </div>
  );
}
