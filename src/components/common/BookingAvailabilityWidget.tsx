import { Link, useRouter } from "@/i18n/navigation";
import { format } from "date-fns";
import Image from "next/image";
import { startTransition, useMemo, useState } from "react";

import styles from "./styles/BookingAvailabilityWidget.module.scss";
import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import MobileBookingDateSection from "@/components/ui/MobileBookingPopup/MobileBookingDateSection";
import MobileBookingGuestSection from "@/components/ui/MobileBookingPopup/MobileBookingGuestSection";
import MobileBookingPopup from "@/components/ui/MobileBookingPopup";
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { CONFIG_KEYS } from "@/constants/configKeys";

type Props = {
  isMobile: boolean;
  /** When true, shows a compact circular search button instead of the full CTA button */
  compact?: boolean;
  /**
   * Navbar mobile (listings + filter): compact pill date | guests, full date string, no icons.
   * Omit on mobile when the filter control is hidden — use default booking bar UI.
   */
  navMobileBarLayout?: boolean;
};

export default function BookingAvailabilityWidget({
  isMobile,
  compact = false,
  navMobileBarLayout = false,
}: Props) {
  const router = useRouter();
  const enableBookingEngine = useConfigFlag(CONFIG_KEYS.ENABLE_BOOKING_ENGINE);

  const [dateRange, setDateRange] = useState<DateRange>();
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);
  const [isMobilePopupOpen, setIsMobilePopupOpen] = useState(false);

  // Prefetch URL for internal booking engine
  const prefetchUrl = useMemo(() => {
    if (!dateRange?.from || !dateRange?.to) return null;
    if (adults + children + pets === 0) return null;

    return `/listings?checkIn=${format(
      dateRange.from,
      "yyyy-MM-dd"
    )}&checkOut=${format(
      dateRange.to,
      "yyyy-MM-dd"
    )}&adults=${adults}&children=${children}&pets=${pets}`;
  }, [dateRange, adults, children, pets]);

  // Handle check availability button click
  const pillNavLayout = Boolean(isMobile && navMobileBarLayout);

  const handleCheckAvailability = () => {
    if (adults + children + pets === 0) return;

    if (isMobile) setIsMobilePopupOpen(false);

    if (enableBookingEngine) {
      // Internal navigation to listings page
      if (prefetchUrl) {
        startTransition(() => {
          router.push(prefetchUrl);
        });
      }
    } else {
      // External redirect to Campspot
      const startDate = dateRange?.from
        ? format(dateRange.from, "yyyy-MM-dd")
        : "";
      const endDate = dateRange?.to ? format(dateRange.to, "yyyy-MM-dd") : "";
      const campspotUrl = `${process.env.NEXT_PUBLIC_CAMPSPOT_URL}/search/${startDate}/${endDate}/guests${adults},${children},${pets}/list`;
      window.open(campspotUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      {/* Invisible prefetch link */}
      {prefetchUrl && (
        <Link href={prefetchUrl} prefetch className="sr-only">
          Prefetch listings
        </Link>
      )}

      {/* Mobile: full-screen popup when calendar trigger is clicked */}
      {isMobile && (
        <MobileBookingPopup
          isOpen={isMobilePopupOpen}
          onClose={() => setIsMobilePopupOpen(false)}
          onCheckAvailability={handleCheckAvailability}
          isCheckAvailabilityDisabled={adults + children + pets === 0}
        >
          <MobileBookingDateSection
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
          <MobileBookingGuestSection
            adults={adults}
            childrenCount={children}
            pets={pets}
            onAdultsChange={setAdults}
            onChildrenChange={setChildren}
            onPetsChange={setPets}
          />
        </MobileBookingPopup>
      )}

      <BookingCalendar
        isMobile={isMobile}
        navMobileBarLayout={pillNavLayout}
        onDateRangeChange={setDateRange}
        onOpenMobilePopup={
          isMobile ? () => setIsMobilePopupOpen(true) : undefined
        }
        externalDateRange={dateRange}
      />

      <div
        className={`shrink-0 w-px self-stretch ${styles.dividerColor} ${
          pillNavLayout ? "mx-3 min-h-[1.25rem]" : "h-14 mx-2"
        }`}
      />

      {isMobile ? (
        // Mobile: open the combined MobileBookingPopup (calendar + guests)
        <button
          type="button"
          onClick={() => setIsMobilePopupOpen(true)}
          className={
            pillNavLayout
              ? `flex items-center justify-center text-center ${styles.navMobilePillGuestSegment}`
              : "text-left flex-[2] min-w-0"
          }
          aria-label="Select guests"
        >
          <AddGuests
            adults={adults}
            childrenCount={children}
            pets={pets}
            isMobile
            navMobileBarLayout={pillNavLayout}
          />
        </button>
      ) : (
        <GuestSelector
          adults={adults}
          childrenCount={children}
          pets={pets}
          onAdultsChange={setAdults}
          onChildrenChange={setChildren}
          onPetsChange={setPets}
        >
          <AddGuests adults={adults} childrenCount={children} pets={pets} />
        </GuestSelector>
      )}

      {/* CTA only on desktop; on mobile it lives in MobileBookingPopup footer */}
      {!isMobile &&
        (compact ? (
          <button
            type="button"
            onClick={handleCheckAvailability}
            disabled={adults + children + pets === 0}
            className={styles.searchButton}
            aria-label="Check Availability"
          >
            <Image
              src="/images/search-checkavailability.png"
              alt="Search"
              width={30}
              height={30}
            />
          </button>
        ) : (
          <CTAButtonV2
            text="Check Availability"
            variant="dark"
            disabled={adults + children + pets === 0}
            iconSrc="/images/svg/arrow-forward-white.svg"
            onClick={handleCheckAvailability}
            className={styles.checkAvailabilityButton}
          />
        ))}
    </>
  );
}
