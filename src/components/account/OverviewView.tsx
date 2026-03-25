"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";
import ClockIcon from "@/components/icons/ClockIcon";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { WHATS_INCLUDED_ITEMS } from "@/constants/booking";
import { Link } from "@/i18n/navigation";
import { Booking, getMyBookings } from "@/lib/api/bookings";
import {
  AUTH_TOKEN_KEY,
  SEND_UPDATE_REQUEST_PREFILL_KEY,
} from "@/lib/constants";
import {
  CONTACT_INFO,
  GMAIL_COMPOSE_URL,
  getEmailHref,
  getPhoneHref,
} from "@/lib/constants/contact";
import { showToast } from "@/lib/toast";
import { openUrlWithFallback } from "@/lib/utils";
import { selectProfile } from "@/store/features/authSlice";
import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import styles from "./styles/OverviewView.module.scss";
import EmptyState from "@/components/account/EmptyState";
import LoadingSpinner from "@/components/common/LoadingSpinner";

interface OverviewViewProps {
  onViewBookingDetails?: (bookingIdentifier: string) => void;
}

const SHOW_OVERVIEW_SIDEBAR = false;

const FALLBACK_BOOKING_IMAGE = "/images/2-seater-vehicle.png";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getResponseContainers = (payload: unknown): Record<string, unknown>[] => {
  if (!isRecord(payload)) return [];

  const root = payload;
  const data = isRecord(root.data) ? root.data : null;
  const nestedData = data && isRecord(data.data) ? data.data : null;

  return [root, data, nestedData].filter(Boolean) as Record<string, unknown>[];
};

const extractUpcomingBookings = (payload: unknown): Booking[] => {
  const containers = getResponseContainers(payload);

  for (const container of containers) {
    const upcoming = Array.isArray(container.upcoming)
      ? container.upcoming
      : null;
    if (upcoming) return upcoming as Booking[];
  }

  return [];
};

const extractFirstName = (payload: unknown): string => {
  const containers = getResponseContainers(payload);

  for (const container of containers) {
    const firstName =
      typeof container.firstName === "string" ? container.firstName.trim() : "";
    if (firstName) return firstName;

    const guest = isRecord(container.guest) ? container.guest : null;
    if (
      guest &&
      typeof guest.firstName === "string" &&
      guest.firstName.trim()
    ) {
      return guest.firstName.trim();
    }
  }

  return "";
};

type BookingItemWithImageUrls = Booking["items"][number] & {
  imageUrls?: string[];
};

const getItemImage = (item: Booking["items"][number]) => {
  const imageUrl = item.imageUrl?.trim();
  if (imageUrl) return imageUrl;

  const imageUrls = (item as BookingItemWithImageUrls).imageUrls;
  if (Array.isArray(imageUrls)) {
    const firstValidImage = imageUrls.find(
      (img) => typeof img === "string" && img.trim().length > 0
    );
    if (firstValidImage) return firstValidImage;
  }

  return "";
};

const formatBookingDateTime = (dateString?: string) => {
  if (!dateString) return "N/A";

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const getDaysToGoLabel = (checkInDate?: string) => {
  if (!checkInDate) return "";

  const checkIn = new Date(checkInDate);
  if (Number.isNaN(checkIn.getTime())) return "";

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  checkIn.setHours(0, 0, 0, 0);

  if (checkIn.getTime() <= today.getTime()) return "Today";

  let yearsToGo = checkIn.getFullYear() - today.getFullYear();
  let monthsToGo = checkIn.getMonth() - today.getMonth();
  let daysToGo = checkIn.getDate() - today.getDate();

  if (daysToGo < 0) {
    monthsToGo -= 1;
    daysToGo += new Date(
      checkIn.getFullYear(),
      checkIn.getMonth(),
      0
    ).getDate();
  }

  if (monthsToGo < 0) {
    yearsToGo -= 1;
    monthsToGo += 12;
  }

  const parts: string[] = [];
  if (yearsToGo > 0) {
    parts.push(`${yearsToGo} Year${yearsToGo > 1 ? "s" : ""}`);
  }
  if (monthsToGo > 0) {
    parts.push(`${monthsToGo} Month${monthsToGo > 1 ? "s" : ""}`);
  }
  if (daysToGo > 0) {
    parts.push(`${daysToGo} Day${daysToGo > 1 ? "s" : ""}`);
  }

  if (!parts.length) return "Today";
  return `${parts.join(" ")} To Go`;
};

export default function OverviewView({
  onViewBookingDetails,
}: OverviewViewProps) {
  const profile = useAppSelector(selectProfile);
  const [firstNameFromBookings, setFirstNameFromBookings] = useState("");
  const [upcomingBooking, setUpcomingBooking] = useState<Booking | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const hasToken = () =>
      typeof window !== "undefined" &&
      Boolean(localStorage.getItem(AUTH_TOKEN_KEY));

    if (hasToken()) {
      setIsAuthReady(true);
      return;
    }

    const intervalId = window.setInterval(() => {
      if (hasToken()) {
        setIsAuthReady(true);
        window.clearInterval(intervalId);
      }
    }, 400);

    const timeoutId = window.setTimeout(() => {
      window.clearInterval(intervalId);
      setIsAuthReady(true);
    }, 12000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const fetchUpcoming = async () => {
      try {
        const response = await getMyBookings();
        const activeBookings = extractUpcomingBookings(response);

        const upcoming = activeBookings.sort(
          (a, b) =>
            new Date(a.checkInDate).getTime() -
            new Date(b.checkInDate).getTime()
        );

        setUpcomingBooking(upcoming[0] ?? null);

        const bookingLevelFirstName = extractFirstName(response);

        if (bookingLevelFirstName) {
          setFirstNameFromBookings(bookingLevelFirstName);
        }
      } catch (error) {
        console.error("Failed to fetch upcoming booking:", error);
      }
    };

    fetchUpcoming();
  }, [isAuthReady, profile?.guestId]);

  const greetingName = profile?.firstName || firstNameFromBookings || "Guest";

  const bookingImages = useMemo(() => {
    const apiImages =
      upcomingBooking?.items
        ?.map((item) => getItemImage(item))
        .filter((image): image is string => Boolean(image)) || [];

    if (apiImages.length >= 3) return apiImages.slice(0, 3);
    if (apiImages.length >= 1) return [apiImages[0]];
    return [FALLBACK_BOOKING_IMAGE];
  }, [upcomingBooking]);

  const shouldUseThreeImageLayout = bookingImages.length >= 3;

  const bookingTitle = useMemo(() => {
    if (!upcomingBooking) return "No upcoming booking found";

    const titles =
      upcomingBooking.items?.map((item) => item.title).filter(Boolean) || [];

    if (!titles.length) return `Booking #${upcomingBooking.bookingId}`;
    return titles.join(", ");
  }, [upcomingBooking]);

  const bookingDurationText = upcomingBooking
    ? `${upcomingBooking.nights} NIGHT${upcomingBooking.nights > 1 ? "S" : ""} ${
        upcomingBooking.days
      } DAY${upcomingBooking.days > 1 ? "S" : ""}`
    : "No upcoming booking";
  const sendUpdateRequestHref = "/account/send-update-request";
  const handleSendUpdateRequestClick = () => {
    if (typeof window === "undefined" || !upcomingBooking) return;

    const bookingCode =
      upcomingBooking.bookingCode?.trim() || String(upcomingBooking.bookingId);

    try {
      window.sessionStorage.setItem(
        SEND_UPDATE_REQUEST_PREFILL_KEY,
        JSON.stringify({
          openRequestModal: true,
          bookingCode,
        })
      );
    } catch {
      // Ignore storage failures and continue navigation.
    }
  };

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    openUrlWithFallback(getEmailHref(), {
      onSuccess: () => {
        showToast.success("Success!", "Email app opened!");
      },
      onFallback: () => {
        window.open(GMAIL_COMPOSE_URL, "_blank", "noopener,noreferrer");
        showToast.success(
          "Opening Email",
          "Gmail has been opened in your browser."
        );
      },
    });
  };
  // ⛔ STOP rendering until auth is ready
  if (!isAuthReady) return <LoadingSpinner />;
  // ✅ EMPTY STATE FULL SCREEN (NO OTHER UI)
  if (!upcomingBooking && isAuthReady) {
    return (
      <EmptyState
        imageSrc="/images/account/Booking.gif"
        title="You haven’t planned your trip yet."
        subtitle="Once you make a booking, it will appear here in your account."
        ctaText="Book Now"
        onClick={() => (window.location.href = "/")}
      />
    );
  }
  return (
    <div className={styles.container}>
      {/* Greeting Section */}
      <div className={styles.greetingSection}>
        <h2 className={`${styles.greetingTitle}`}>👋 Hello, {greetingName}</h2>
        <p className={styles.greetingSubtitle}>
          Your next adventure begins soon. Let&apos;s get everything ready!
        </p>
      </div>

      {/* Your Next Adventure Card */}
      <div
        className={`${styles.adventureCard} ${
          !SHOW_OVERVIEW_SIDEBAR ? styles.adventureCardFull : ""
        }`}
      >
        <div className={styles.cardHeader}>
          <h3 className="text-base md:text-lg">Your Next Adventure</h3>
          {upcomingBooking && (
            <span className={`${styles.badge} text-xs`}>
              <ClockIcon width={16} height={16} />
              {getDaysToGoLabel(upcomingBooking.checkInDate)}
            </span>
          )}
        </div>

        <div className={styles.cardContent}>
          {/* Image Collage */}
          <div className={styles.imageCollage}>
            <div className={styles.imageGrid}>
              {shouldUseThreeImageLayout ? (
                <>
                  <div
                    className={`${styles.imageItem} ${styles.imageItemFull}`}
                  >
                    <Image
                      src={bookingImages[0]}
                      alt="Cabins"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className={styles.imageItem}>
                    <Image
                      src={bookingImages[1]}
                      alt="Blue Cabin"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className={styles.imageItem}>
                    <Image
                      src={bookingImages[2]}
                      alt="Polaris RZR"
                      fill
                      className="object-cover"
                    />
                  </div>
                </>
              ) : (
                <div className={`${styles.imageItem} ${styles.imageItemSolo}`}>
                  <Image
                    src={bookingImages[0]}
                    alt="Upcoming booking"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
            <div className="absolute bottom-0 left-0 z-10 hidden md:block">
              <div className="text-white font-semibold bg-brand-orange rounded-tr-[1.25rem] px-1 py-3 text-xs">
                <p className="m-0 leading-none text-center">ALL</p>
                <p className="m-0 leading-none text-center">INCLUSIVE</p>
              </div>
            </div>
          </div>

          <div className={styles.contentSection}>
            <h4 className={styles.title}>{bookingTitle}</h4>
            <p className={styles.subtitle}>
              <CalendarDaysIcon width={8} height={8} />
              {bookingDurationText}
            </p>
            <div className={styles.checkInOut}>
              <div className={styles.checkInOutItem}>
                <span className={styles.checkInOutLabel}>CHECK IN</span>
                <span className={styles.checkInOutValue}>
                  {formatBookingDateTime(upcomingBooking?.checkInDate)}
                </span>
              </div>
              <div className={styles.checkInOutItem}>
                <span className={styles.checkInOutLabel}>CHECK OUT</span>
                <span className={styles.checkInOutValue}>
                  {formatBookingDateTime(upcomingBooking?.checkOutDate)}
                </span>
              </div>
            </div>

            {/* What's Included */}
            <div className={styles.includedSection}>
              <p className={styles.includedTitle}>What&apos;s included?</p>
              <div className={styles.includedTags}>
                {WHATS_INCLUDED_ITEMS.map((item, index) => (
                  <span key={index} className={styles.includedTag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <CTAButtonV2
              text="View Booking Details"
              variant="white"
              iconSrc="/images/svg/arrow-forward-white.svg"
              className={styles.viewBookingBtn}
              iconWrapperClassName={styles.viewBookingIconWrapper}
              onClick={() => {
                if (onViewBookingDetails && upcomingBooking) {
                  onViewBookingDetails(String(upcomingBooking.bookingId));
                }
              }}
            />
          </div>
        </div>
      </div>

      {SHOW_OVERVIEW_SIDEBAR && (
        <div className={styles.sidebar}>
          <div className={styles.sidebarCard}>
            <h3 className={styles.sidebarTitle}>Your Pending Items</h3>
            <ul className={styles.list}>
              <li className={styles.listItem}>
                <span className={styles.listNumber}>1.</span>
                <span className={styles.listText}>Make Final Payment</span>
                <svg
                  className={styles.listArrow}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M12 5l7 7-7 7"
                  />
                </svg>
              </li>
              <li className={styles.listItem}>
                <span className={styles.listNumber}>2.</span>
                <span className={styles.listText}>
                  Download and Sign Waiver
                </span>
                <svg
                  className={styles.listArrow}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M12 5l7 7-7 7"
                  />
                </svg>
              </li>
            </ul>
            <CTAButtonV2
              text="Pay Balance Due"
              variant="orange"
              iconSrc="/images/svg/arrow-forward-white.svg"
              iconWrapperClassName={styles.payBalanceIconWrapper}
              className={styles.payBalanceBtn}
            />
          </div>

          <div className={styles.sidebarCard}>
            <h3 className={styles.sidebarTitle}>Your Next Steps</h3>
            <ul className={styles.list}>
              <li className={styles.listItem}>
                <span className={styles.listNumber}>1.</span>
                <span className={styles.listText}>Update Guest Info</span>
                <svg
                  className={styles.listArrow}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M12 5l7 7-7 7"
                  />
                </svg>
              </li>
              <li className={styles.listItem}>
                <span className={styles.listNumber}>2.</span>
                <span className={styles.listText}>
                  Download Booking Receipt
                </span>
                <svg
                  className={styles.listArrow}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M12 5l7 7-7 7"
                  />
                </svg>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Help Center */}
      <div className={styles.helpCenter}>
        <h3 className={styles.helpCenterTitle}>Help Center</h3>
        <div className={styles.helpCenterGrid}>
          <a href={getPhoneHref()} className={styles.helpLink}>
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className={styles.helpLinkText}>
              Call us @{CONTACT_INFO.phone.display}
            </span>
          </a>
          <a
            href={getEmailHref()}
            className={styles.helpLink}
            onClick={handleEmailClick}
          >
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className={styles.helpLinkText}>Write to us</span>
          </a>
          <Link
            href={sendUpdateRequestHref}
            className={styles.helpLink}
            onClick={handleSendUpdateRequestClick}
          >
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span className={styles.helpLinkText}>Send an Update Request</span>
          </Link>
          <a
            href={`https://wa.me/${CONTACT_INFO.phone.tel.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.helpLink}
          >
            <WhatsAppIcon
              className={`${styles.helpLinkIcon} ${styles.iconGreen}`}
            />
            <span className={styles.helpLinkText}>
              Chat with us on WhatsApp
            </span>
          </a>
          <Link href="/faqs" className={styles.helpLink}>
            <svg
              className={`${styles.helpLinkIcon} ${styles.iconOrange}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className={styles.helpLinkText}>FAQs</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
