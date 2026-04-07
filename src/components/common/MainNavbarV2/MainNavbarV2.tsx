"use client";

import FiltersPopup from "@/components/common/FiltersPopup";
import SignUpPopup from "@/components/common/SignUpPopup";
import { Settings2 } from "lucide-react";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { useMobile } from "@/hooks/useMobile";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";

import BookingAvailabilityWidget from "@/components/common/BookingAvailabilityWidget";
import CTAButton from "@/components/ui/CTAButton";
import Logo from "@/components/ui/Logo";
import NavMegaMenu from "@/components/ui/NavMegaMenu";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import AnnouncementBarV2 from "./AnnouncementBarV2";
import BookingWidgetV2 from "./BookingWidgetV2";
import styles from "./MainNavbarV2.module.scss";

import { useRouter } from "@/i18n/navigation";
import { logoutUser } from "@/lib/api/auth";
import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { showToast } from "@/lib/toast";
import {
  logout as logoutAction,
  selectIsAuthed,
  selectProfile,
} from "@/store/features/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

type BookingCTAConfig = {
  text: string;
  bgColor: string;
  hoverColor?: string;
  onClick?: () => void;
  showSmokeOnHover?: boolean;
};

type MainNavbarV2Props = {
  /** Custom CTA button configuration */
  bookingCTAConfig?: BookingCTAConfig;
  /** Callback when mobile menu button is clicked */
  onOpenMobileMenu?: () => void;
  /** When true, shows the Filters button next to the booking widget (for listings page) */
  showFiltersButton?: boolean;
  /** Whether this is the homepage (affects positioning) */
  isHomepage?: boolean;
  /**
   * When true (default), the sticky header shows nav links (light-background styling) and hides the booking widget.
   * When false, the sticky header shows the booking widget and hides nav links.
   * Pass false only from pages that need the booking widget on sticky (e.g. homepage).
   */
  stickyShowsNavLinks?: boolean;
  /**
   * When true, the navbar starts in sticky state (no scroll needed). Use for pages without a hero (e.g. stay detail).
   */
  stickyByDefault?: boolean;
  /**
   * When true, hides the booking widget entirely (both floating and mobile).
   * Defaults to false (widget is visible).
   */
  hideBookingWidget?: boolean;
  /**
   * When true, hides the CTA button (e.g. "Book My Experience").
   */
  hideCta?: boolean;
  /**
   * When true, hides the auth section (login/logout button).
   */
  hideAuth?: boolean;
  /**
   * When true, shows a "Back" button before the logo in the sticky header.
   * Clicking it navigates to the previous page (router.back()).
   * Only rendered inside the sticky white header (stickyShowsNavLinks mode).
   */
  showBackButton?: boolean;
  /**
   * When true, shows a "100% Secure Payments" badge in the sticky header.
   * Only rendered inside the sticky white header (stickyShowsNavLinks mode).
   */
  showSecureBadge?: boolean;
  /** Additional CSS classes */
  className?: string;
};

const UserMenu: React.FC<{
  firstName?: string | null;
  triggerClassName: string;
  isAccountActive: boolean;
  onNavigateAccount: () => void;
  onLogout: () => void;
}> = ({
  firstName,
  triggerClassName,
  isAccountActive,
  onNavigateAccount,
  onLogout,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className={triggerClassName}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "20px" }}
          >
            person
          </span>
          <span className={styles.loginText}>
            {firstName ? `Hi, ${firstName}` : "My Account"}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-52 p-2 rounded-xl"
        align="center"
        sideOffset={12}
      >
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            onNavigateAccount();
          }}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
            isAccountActive
              ? "bg-[var(--light-orange-100)] text-[var(--brand-orange)]"
              : "text-[var(--dark-ink)] hover:bg-[var(--surface-bg-soft)]"
          }`}
        >
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: "18px",
              color: isAccountActive
                ? "var(--brand-orange)"
                : "var(--nav-icon-muted)",
            }}
          >
            person
          </span>
          My Account
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            onLogout();
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--dark-ink)] transition-colors hover:bg-[var(--surface-bg-soft)]"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "18px", color: "var(--nav-icon-muted)" }}
          >
            logout
          </span>
          Logout
        </button>
      </PopoverContent>
    </Popover>
  );
};

/**
 * MainNavbarV2 - "SuperMan" Navbar Component
 *
 * A self-contained navbar that handles ALL header-related logic:
 * - AnnouncementBar (hidden when sticky)
 * - Main navigation with mega menus
 * - Floating booking widget (visible when at top, scrolls with page)
 * - Sticky header behavior (triggers on scroll): controlled by stickyShowsNavLinks:
 *   - true (default): sticky header shows nav links (light-background styling), hides booking widget
 *   - false: sticky header shows compact booking widget, hides nav links (pass from homepage etc.)
 * IMPORTANT: Both sticky and non-sticky layouts are always rendered.
 * We use CSS visibility/opacity to toggle between them to avoid layout shifts.
 */
export default function MainNavbarV2({
  bookingCTAConfig,
  onOpenMobileMenu,
  showFiltersButton = false,
  isHomepage = true,
  stickyShowsNavLinks = true,
  stickyByDefault = false,
  hideBookingWidget = false,
  hideCta = false,
  hideAuth = false,
  showBackButton = false,
  showSecureBadge = false,
  className = "",
}: MainNavbarV2Props) {
  const isMobile = useMobile();
  const showLoginButton = useConfigFlag(CONFIG_KEYS.SHOW_LOGIN_BUTTON);
  const pathname = usePathname();
  const isAccountActive = pathname.includes("/account");

  // Auth state — defer to avoid hydration mismatch (server has no auth, client may)
  const isAuthed = useAppSelector(selectIsAuthed);
  const profile = useAppSelector(selectProfile);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [authMounted, setAuthMounted] = useState(false);
  useEffect(() => setAuthMounted(true), []);

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const isAuthEnabledForViewport = showLoginButton || isMobile;

  const handleLogout = async () => {
    setShowLogoutConfirm(false);
    try {
      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      if (token) await logoutUser(token);
    } catch {
      /* continue cleanup regardless */
    }
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(GUEST_ID_KEY);
    dispatch(logoutAction());
    showToast.warning("Logged out", "You've been signed out successfully.");
    router.push("/");
  };

  // Simple scroll-based sticky detection; stickyByDefault pages start sticky
  const [isSticky, setIsSticky] = useState(stickyByDefault);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // Ref to prevent scroll loop
  const lastScrollY = useRef(0);

  // Default CTA config
  const ctaConfig = useMemo(
    () =>
      bookingCTAConfig ?? {
        text: isMobile ? "Book" : "Book My Experience",
        bgColor: "var(--brand-orange)",
        hoverColor: "var(--brand-black)",
        onClick: () => {
          if (typeof window !== "undefined") {
            window.open(
              "https://www.campspot.com/book/americas-outdoor-adventure-park",
              "_blank",
              "noopener,noreferrer"
            );
          }
        },
      },
    [bookingCTAConfig, isMobile]
  );

  // Simple scroll detection - just scroll a little and become sticky
  // While a mega menu dropdown is open, we keep sticky true so the header doesn't switch
  // to non-sticky (which would show the floating booking widget and shift the header down)
  useEffect(() => {
    if (typeof window === "undefined" || isMobile) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Only update if scroll position changed significantly (prevents micro-updates)
      if (Math.abs(currentScrollY - lastScrollY.current) < 5) return;
      lastScrollY.current = currentScrollY;

      // Trigger sticky after scrolling just 100px
      const scrollThreshold = 100;
      const shouldBeSticky = currentScrollY > scrollThreshold;

      // Only update state if it actually changed
      setIsSticky((prev) => {
        if (prev !== shouldBeSticky) {
          // stickyByDefault pages: always stay sticky (never go non-sticky on scroll to top)
          if (stickyByDefault && !shouldBeSticky) return prev;
          // Don't transition to non-sticky while a dropdown is open (avoids showing
          // floating booking widget and header position jump when opening a nav menu)
          if (prev && !shouldBeSticky && activeMenu) return prev;
          return shouldBeSticky;
        }
        return prev;
      });
    };

    // Use passive listener for performance
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Check initial position after a small delay (skip when stickyByDefault so we don't override to non-sticky)
    const timeoutId = setTimeout(() => {
      if (!stickyByDefault) handleScroll();
    }, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, [isMobile, activeMenu, stickyByDefault]);

  const isDropdownActive = Boolean(activeMenu);

  // Navigation items
  const navItems = useMemo(
    () => [
      {
        label: "Stays",
        activeRoutePrefixes: ["accommodations"],
        feature: {
          heading: "Discover Ways to\nStay at AOAP",
          ctaLabel: "View all Stay Options",
          image: "/images/dropdown-section-images/stay/main-img.webp",
          ctaHref: "/accommodations",
        },
        cards: [
          {
            title: "Luxury One Bedroom",
            image: "/images/stays/luxury-one-bedroom.webp",
            href: "/accommodations/luxury-one-bedrooms",
          },
          {
            title: "Pond Cabin",
            image: "/images/dropdown-section-images/stay/modern-cabins.webp",
            href: "/accommodations/pond-cabin",
          },
          {
            title: "Family Cabins",
            image: "/images/stays/family-cabin-1.webp",
            href: "/accommodations/family-cabins",
          },
          {
            title: "Trackside Cabins",
            image: "/images/dropdown-section-images/stay/dry-cabin.webp",
            href: "/accommodations/trackside-cabin",
          },
          {
            title: "Standard One Bedrooms",
            image: "/images/dropdown-section-images/stay/duplex-cabin.webp",
            href: "/accommodations/standard-one-bedrooms",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/map" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "The All-Inclusive Experience",
        activeRoutePrefixes: ["amenities", "itineraries"],
        feature: {
          heading: "Adventure awaits at\nAOAP!",
          ctaLabel: "View all Activities",
          video: `${process.env.NEXT_PUBLIC_S3_BASE_URL}/adventure-video-square.mp4`,
          poster: "/images/adventure-video-square-poster.webp",
          ctaHref: "/amenities",
        },
        cards: [
          {
            title: "All Inclusive Adventures",
            image: "/images/itineraries/itinerary-2.webp",
            href: "/amenities#all-inclusive-adventures",
          },
          {
            title: "All Inclusive Amenities",
            image: "/images/blog-details-images/swimming-pool.webp",
            href: "/amenities#all-inclusive-amenities",
          },
          {
            title: "Food & Dining",
            image: "/images/activities/food-and-dining.webp",
            href: "/lodge-restaurant-and-bar",
          },
          {
            title: "Example Itineraries",
            image: "/images/activities/example-itineraries.webp",
            href: "/itineraries",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/map" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      // {
      //   label: "Food & Dining",
      //   href: "/lodge-restaurant-and-bar",
      //   activeRoutePrefixes: ["lodge-restaurant-and-bar"],
      // },
      // Temporary: "Corporate Events" direct link replaces "Group Bookings" dropdown
      // To restore original dropdown, see: src/lib/constants/disabled-features.ts
      {
        label: "Corporate Events",
        href: "/group-booking",
        activeRoutePrefixes: ["group-booking"],
        cards: [],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/map" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Premium Experiences",
        activeRoutePrefixes: ["fishing-experience"],
        feature: {
          heading: "Premium Experiences\nat AOAP",
          ctaLabel: "View Premium Experiences",
          video: `${process.env.NEXT_PUBLIC_S3_BASE_URL}/offers-video.mp4`,
          poster: "/images/offers-video-poster.webp",
        },
        cards: [
          {
            title: "Best of Fishing",
            image: "/images/offers/offers-navbar.webp",
            href: "/fishing-experience",
          },
          {
            title: "Coming soon",
            image: "/images/offers/shooting.webp",
            // href: "/premium-experiences#trackside",
          },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/map" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "More",
        activeRoutePrefixes: [
          "about-us",
          "contact-us",
          "hours-of-operation",
          "invest-in-aoap-survey",
          "career-page",
          "terms-and-conditions",
          "privacy-policy",
          "rules-and-policies",
          "map",
          "faqs",
        ],
        cards: [
          {
            title: "About us",
            image: "/images/dropdown-section-images/more/about-us.webp",
            href: "/about-us",
          },
          {
            title: "Contact us",
            image: "/images/dropdown-section-images/more/contact-us.webp",
            href: "/contact-us",
          },
          {
            title: "Hours of Operation",
            image:
              "/images/dropdown-section-images/more/newsroom-&-announcement.webp",
            href: "/hours-of-operation",
          },
        ],
        simpleList: [
          // { label: "Invest with us", href: "/invest-in-aoap-survey" },
          { label: "Careers", href: "/career-page" },
          { label: "Terms & Conditions", href: "/terms-and-conditions" },
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Rules & Policy", href: "/rules-and-policies" },
        ],
        linksColumn: [
          { label: "FAQs", href: "/faqs" },
          { label: "Maps and Directions", href: "/map" },
        ],
        contact: {
          question: "Need to contact us but don't know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
    ],
    []
  );

  // ========================================
  // MOBILE LAYOUT
  // ========================================
  if (isMobile) {
    return (
      <div className={`w-full ${className}`}>
        {/* Mobile Header */}
        <header className="fixed inset-x-0 top-0 z-[100] text-white">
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

              <div className="flex items-center gap-3 ml-auto mr-3">
                <a
                  href="tel:+18886604620"
                  className="text-white"
                  aria-label="Call AOAP"
                >
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.88 19.88 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.72 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.35 1.7.6 2.6.72A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </a>
                {authMounted && !hideAuth && isAuthEnabledForViewport && (
                  <>
                    {isAuthed ? (
                      <Link
                        href="/account"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-orange)]"
                        aria-label="My account"
                      >
                        <Image
                          src="/images/svg/person.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="h-5 w-5"
                          unoptimized
                        />
                      </Link>
                    ) : (
                      <SignUpPopup>
                        <button
                          type="button"
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-orange)]"
                          aria-label="Sign in or create account"
                        >
                          <Image
                            src="/images/svg/person.svg"
                            alt=""
                            width={20}
                            height={20}
                            className="h-5 w-5"
                            unoptimized
                          />
                        </button>
                      </SignUpPopup>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Booking Widget - wrapper adds space from top/left/right; inner bar is the white pill */}
        {!hideBookingWidget && (
          <div className="fixed top-20 left-0 right-0 z-[90] pt-3 px-4">
            <div className="flex w-full items-center gap-2">
              <div
                className={`flex flex-1 min-w-0 ${styles.mobileBookingBar} ${
                  showFiltersButton
                    ? `min-h-[48px] items-stretch ${styles.mobileBookingBarWithFilter}`
                    : "items-center"
                }`}
              >
                <BookingAvailabilityWidget
                  isMobile={true}
                  navMobileBarLayout={Boolean(showFiltersButton)}
                />
              </div>
              {showFiltersButton && (
                <FiltersPopup>
                  <button
                    type="button"
                    className={styles.mobileFilterCircleButton}
                    aria-label="Filters"
                  >
                    <Settings2
                      aria-hidden
                      className="shrink-0 text-brand-black"
                      size={20}
                      strokeWidth={1.5}
                    />
                  </button>
                </FiltersPopup>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ========================================
  // DESKTOP LAYOUT
  // Both sticky and non-sticky are always rendered
  // We use CSS to show/hide them to prevent layout shifts
  // ========================================
  return (
    <div className={`w-full ${className}`}>
      {/* ========================================
          FIXED ANNOUNCEMENT BAR (at very top, scrolls away)
          ======================================== */}
      <div
        className={`announcement-bar-wrapper top-0 left-0 right-0  transition-opacity duration-300 ${
          isSticky ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${isDropdownActive ? styles.headerPositionFixed : "absolute z-[50]"}`}
      >
        <AnnouncementBarV2 />
      </div>

      {/* ========================================
          TRANSPARENT HEADER (below announcement bar, scrolls away)
          Visible when NOT sticky
          ======================================== */}
      <div
        className={`fixed top-9 left-0 right-0 z-[70] transition-opacity duration-300 ${
          isSticky ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <header className={`${styles.header}`}>
          <div
            className={`transition-colors duration-200 ${
              isDropdownActive
                ? `shadow-md text-[var(--dark-ink)] ${styles.headerBg}`
                : "bg-transparent text-white"
            } relative`}
          >
            {/* Use consistent layout - no width/padding changes on dropdown */}
            <div className="w-full mx-auto max-w-full pr-8 flex h-20 items-center justify-between gap-15 pl-8em">
              {/* Logo */}
              <Logo
                variant={isDropdownActive ? "dark" : "light"}
                width={115}
                height={60}
                className={`flex items-center gap-9 shrink-0 ${styles.logoContainer}`}
              />
              <span className="sr-only">AOAP Home</span>

              {/* Navigation */}
              <nav className="hidden items-center gap-[40px] md:flex flex-1">
                {navItems.map((item) => {
                  const itemAny = item as {
                    href?: string;
                    label: string;
                    activeRoutePrefixes?: string[];
                    [key: string]: unknown;
                  };
                  if (itemAny.href) {
                    const isLinkActive =
                      itemAny.activeRoutePrefixes?.some((prefix) =>
                        pathname.includes(prefix)
                      ) ?? false;
                    return (
                      <Link
                        key={item.label}
                        href={itemAny.href}
                        className={`flex items-center transition-colors text-nav-label ${
                          isDropdownActive
                            ? isLinkActive
                              ? "!text-[var(--brand-orange)]"
                              : "!text-[var(--dark-ink)] hover:!text-[var(--brand-orange)]"
                            : isLinkActive
                              ? "!text-[var(--brand-orange)]"
                              : "text-white hover:!text-[var(--brand-orange)]"
                        } ${styles.menuButton}`}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <NavMegaMenu
                      key={item.label}
                      label={item.label}
                      feature={item.feature}
                      cards={item.cards}
                      simpleList={item.simpleList}
                      linksColumn={item.linksColumn}
                      contact={item.contact}
                      activeRoutePrefixes={item.activeRoutePrefixes}
                      isLight={isDropdownActive}
                      isHomepage={isHomepage}
                      onOpenChange={(open, label) =>
                        setActiveMenu(open ? label : null)
                      }
                    />
                  );
                })}
              </nav>
            </div>

            {/* Right side: Login/CTA */}
            <div className="absolute right-[20px] top-1/2 -translate-y-1/2 flex items-center gap-4 shrink-0">
              {authMounted &&
                !hideAuth &&
                isAuthEnabledForViewport &&
                !isAuthed && (
                  <SignUpPopup>
                    <button
                      className={`flex items-center gap-2 ${
                        isDropdownActive
                          ? "text-[var(--dark-ink)]"
                          : "text-white"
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
              {authMounted &&
                !hideAuth &&
                isAuthEnabledForViewport &&
                isAuthed && (
                  <UserMenu
                    firstName={profile?.firstName}
                    triggerClassName={`flex items-center gap-2 ${
                      isDropdownActive ? "text-[var(--dark-ink)]" : "text-white"
                    } ${styles.loginButton}`}
                    isAccountActive={isAccountActive}
                    onNavigateAccount={() => router.push("/account")}
                    onLogout={() => setShowLogoutConfirm(true)}
                  />
                )}

              {!hideCta && (
                <CTAButton
                  text={ctaConfig.text}
                  bgColor={ctaConfig.bgColor}
                  hoverColor={ctaConfig.hoverColor}
                  isMobile={false}
                  onClick={ctaConfig.onClick}
                  showSmokeOnHover={ctaConfig.showSmokeOnHover}
                />
              )}
            </div>
          </div>
        </header>
      </div>

      {/* ========================================
          FLOATING BOOKING WIDGET (below header, scrolls away)
          Visible when NOT sticky
          ======================================== */}
      {!hideBookingWidget && (
        <div
          className={`fixed top-[100px] left-0 right-0 z-[60] flex justify-center transition-opacity duration-300 ${
            isSticky ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className={`shadow-2xl ${styles.floatingWidgetContainer}`}>
            <Suspense>
              <BookingWidgetV2 compact={false} />
            </Suspense>
          </div>
        </div>
      )}

      {/* ========================================
          STICKY HEADER (fixed at top when scrolled)
          Visible when IS sticky
          Mode: stickyShowsNavLinks ? nav links (light bg) : booking widget only
          ======================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-[50] transition-all duration-300 ${
          isSticky
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        } ${styles.header}`}
      >
        <div
          className={`shadow-md text-[var(--dark-ink)] ${styles.headerBg} relative`}
        >
          <div
            className={`w-full mx-auto max-w-full px-8 flex h-20 items-center relative ${
              stickyShowsNavLinks
                ? `justify-between gap-15 pr-8 ${showBackButton ? "" : "pl-8em"}`
                : "justify-center"
            }`}
          >
            {/* Back button: only in sticky+nav mode when prop is set */}
            {showBackButton && stickyShowsNavLinks && (
              <button
                type="button"
                onClick={() => router.back()}
                aria-label="Go back"
                className="flex items-center gap-2 shrink-0 mr-4 cursor-pointer"
              >
                <Image
                  src="/icons/arrow-back-dark.svg"
                  alt="Go back"
                  width={14}
                  height={14}
                  unoptimized
                />
                <span className="text-sm font-medium text-[var(--dark-ink)]">
                  Back
                </span>
              </button>
            )}

            {/* Logo: in flow when sticky+nav (match transparent header alignment), absolute when sticky+widget */}
            <Logo
              variant="dark"
              width={115}
              height={60}
              className={`flex items-center gap-9 shrink-0 ${styles.logoContainerLight} ${
                stickyShowsNavLinks ? "" : "absolute left-[8em]"
              }`}
            />
            <span className="sr-only">AOAP Home</span>

            {stickyShowsNavLinks ? (
              /* Sticky with nav links: left-aligned like transparent header (not centered) */
              <nav className="hidden items-center gap-[40px] md:flex flex-1 justify-start">
                {navItems.map((item) => {
                  const itemAny = item as {
                    href?: string;
                    label: string;
                    activeRoutePrefixes?: string[];
                    [key: string]: unknown;
                  };
                  if (itemAny.href) {
                    const isLinkActive =
                      itemAny.activeRoutePrefixes?.some((prefix) =>
                        pathname.includes(prefix)
                      ) ?? false;
                    return (
                      <Link
                        key={item.label}
                        href={itemAny.href}
                        className={`flex items-center transition-colors text-nav-label ${
                          isLinkActive
                            ? "!text-[var(--brand-orange)]"
                            : "!text-[var(--dark-ink)] hover:!text-[var(--brand-orange)]"
                        } ${styles.menuButton}`}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <NavMegaMenu
                      key={item.label}
                      label={item.label}
                      feature={item.feature}
                      cards={item.cards}
                      simpleList={item.simpleList}
                      linksColumn={item.linksColumn}
                      contact={item.contact}
                      activeRoutePrefixes={item.activeRoutePrefixes}
                      isLight={true}
                      isHomepage={isHomepage}
                      dropdownTopClass="top-20"
                      onOpenChange={(open, label) =>
                        setActiveMenu(open ? label : null)
                      }
                    />
                  );
                })}
              </nav>
            ) : (
              /* Sticky with booking widget (default) */
              <div className="flex items-center justify-center flex-1 gap-4">
                <div className={styles.compactWidgetContainer}>
                  <Suspense>
                    <BookingWidgetV2 compact={true} />
                  </Suspense>
                </div>
                {/* Filters button - right next to the booking widget */}
                {showFiltersButton && (
                  <Suspense>
                    <FiltersPopup>
                      <button
                        type="button"
                        className="filter-button w-fit shrink-0"
                      >
                        <Settings2
                          aria-hidden
                          className="shrink-0 text-brand-black"
                          size={16}
                          strokeWidth={1.5}
                        />
                        <span className="filter-text">Filters</span>
                      </button>
                    </FiltersPopup>
                  </Suspense>
                )}
              </div>
            )}

            {/* Right side: Login/CTA - absolute right */}
            <div className="absolute right-[20px] flex items-center gap-4 shrink-0">
              {authMounted && !hideAuth && showLoginButton && !isAuthed && (
                <SignUpPopup>
                  <button
                    className={`flex items-center gap-2 text-[var(--dark-ink)] ${styles.loginButton}`}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "20px" }}
                    >
                      person
                    </span>
                    <span className={styles.loginText}>LOGIN</span>
                  </button>
                </SignUpPopup>
              )}
              {authMounted && !hideAuth && showLoginButton && isAuthed && (
                <UserMenu
                  firstName={profile?.firstName}
                  triggerClassName={`flex items-center gap-2 text-[var(--dark-ink)] ${styles.loginButton}`}
                  isAccountActive={isAccountActive}
                  onNavigateAccount={() => router.push("/account")}
                  onLogout={() => setShowLogoutConfirm(true)}
                />
              )}

              {showSecureBadge && stickyShowsNavLinks && (
                <div className="flex items-center gap-2 shrink-0 mr-[8rem]">
                  <Image
                    src="/images/svg/insurance.svg"
                    alt="Secured"
                    width={20}
                    height={20}
                    unoptimized
                  />
                  <span className="text-xs leading-tight text-[var(--dark-ink)]">
                    100% Secure
                    <br />
                    Payments
                  </span>
                </div>
              )}

              {!hideCta && (
                <CTAButton
                  text={ctaConfig.text}
                  bgColor={ctaConfig.bgColor}
                  hoverColor={ctaConfig.hoverColor}
                  isMobile={false}
                  onClick={ctaConfig.onClick}
                  showSmokeOnHover={ctaConfig.showSmokeOnHover}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content from going under fixed elements */}
      <div className={stickyByDefault ? "h-[70px]" : "h-[180px]"} />

      {/* Logout confirmation dialog */}
      <Dialog open={showLogoutConfirm} onOpenChange={setShowLogoutConfirm}>
        <DialogContent className="max-w-sm rounded-2xl text-center">
          <div className="flex flex-col items-center gap-4 py-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--light-orange-100)]">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "28px", color: "var(--brand-orange)" }}
              >
                logout
              </span>
            </div>
            <DialogTitle className="text-lg font-semibold text-[var(--dark-ink)]">
              Log Out
            </DialogTitle>
            <DialogDescription className="text-sm text-[var(--nav-icon-muted)]">
              Are you sure you want to log out?
            </DialogDescription>
            <div className="flex w-full gap-3 mt-2">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 rounded-lg border border-[var(--divider-gray)] py-2.5 text-sm font-medium text-[var(--dark-ink)] transition-colors hover:bg-[var(--surface-bg-soft)]"
              >
                No
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className={`flex-1 rounded-lg bg-[var(--brand-orange)] py-2.5 text-sm font-medium transition-colors hover:bg-[var(--brand-orange-hover)] ${styles.logoutConfirmYesButton}`}
              >
                Yes, Log Out
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
