import { Link, useRouter } from "@/i18n/navigation";
import {
  selectAdults,
  selectChildren,
  selectDateRange,
  selectPets,
  setAdults,
  setChildren,
  setDateRange,
  setPets,
} from "@/store/features/bookingSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { format, isValid, parse } from "date-fns";
import Image from "next/image";
import { startTransition, useEffect, useMemo, useState } from "react";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import MobileBookingPopup from "@/components/ui/MobileBookingPopup";
import MobileBookingDateSection from "@/components/ui/MobileBookingPopup/MobileBookingDateSection";
import MobileBookingGuestSection from "@/components/ui/MobileBookingPopup/MobileBookingGuestSection";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { DATE_FNS_YYYY_MM_DD } from "@/constants/dateFormats";
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { useSearchParams } from "next/navigation";
import styles from "./styles/BookingAvailabilityWidget.module.scss";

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
  const searchParams = useSearchParams();
  const [isMobilePopupOpen, setIsMobilePopupOpen] = useState<boolean>(false);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  const dispatch = useAppDispatch();
  const handleDateChange = (range: DateRange | undefined) => {
    dispatch(
      setDateRange(
        range
          ? {
              from: range.from
                ? format(range.from, DATE_FNS_YYYY_MM_DD)
                : undefined,
              to: range.to ? format(range.to, DATE_FNS_YYYY_MM_DD) : undefined,
            }
          : undefined
      )
    );
  };

  const handleAdultsChange = (val: number) => dispatch(setAdults(val));
  const handleChildrenChange = (val: number) => dispatch(setChildren(val));
  const handlePetsChange = (val: number) => dispatch(setPets(val));

  // Select values directly from the Redux store
  const adults = useAppSelector(selectAdults);
  const children = useAppSelector(selectChildren);
  const pets = useAppSelector(selectPets);
  const dateRangeFromStore = useAppSelector(selectDateRange);

  // Convert ISO strings from Redux back to Date objects for the UI
  const dateRange = useMemo(() => {
    if (!dateRangeFromStore?.from || !dateRangeFromStore?.to) return undefined;
    const from = parse(
      dateRangeFromStore.from,
      DATE_FNS_YYYY_MM_DD,
      new Date()
    );
    const to = parse(dateRangeFromStore.to, DATE_FNS_YYYY_MM_DD, new Date());
    if (!isValid(from) || !isValid(to)) return undefined;
    return {
      from,
      to,
    };
  }, [dateRangeFromStore]);

  // Prefetch URL for internal booking engine
  const prefetchUrl = useMemo(() => {
    if (!dateRange?.from || !dateRange?.to) return null;
    if (adults + children + pets === 0) return null;

    return `/listings?checkIn=${format(
      dateRange.from,
      DATE_FNS_YYYY_MM_DD
    )}&checkOut=${format(
      dateRange.to,
      DATE_FNS_YYYY_MM_DD
    )}&adults=${adults}&children=${children}&pets=${pets}`;
  }, [dateRange, adults, children, pets]);

  // Handle check availability button click
  const pillNavLayout = Boolean(isMobile && navMobileBarLayout);

  const handleCheckAvailability = () => {
    if (adults + children + pets === 0) return;

    if (enableBookingEngine) {
      // Internal navigation to listings page
      if (prefetchUrl) {
        setIsNavigating(true);
        startTransition(() => {
          router.push(prefetchUrl);
          setTimeout(() => {
            setIsMobilePopupOpen(false);
            setIsNavigating(false);
          }, 2000);
        });
      }
    } else {
      // External redirect to Campspot
      const startDate = dateRange?.from
        ? format(dateRange.from, DATE_FNS_YYYY_MM_DD)
        : "";
      const endDate = dateRange?.to
        ? format(dateRange.to, DATE_FNS_YYYY_MM_DD)
        : "";
      const campspotUrl = `${process.env.NEXT_PUBLIC_CAMPSPOT_URL}/search/${startDate}/${endDate}/guests${adults},${children},${pets}/list`;
      window.open(campspotUrl, "_blank", "noopener,noreferrer");
    }
  };

  useEffect(() => {
    // Sync URL to Redux so 'Back' navigation restores the state
    const urlAdults = searchParams.get("adults");
    const urlChildren = searchParams.get("children");
    const urlPets = searchParams.get("pets");
    const urlCheckIn = searchParams.get("checkIn");
    const urlCheckOut = searchParams.get("checkOut");

    if (urlAdults) dispatch(setAdults(parseInt(urlAdults)));
    if (urlChildren) dispatch(setChildren(parseInt(urlChildren)));
    if (urlPets) dispatch(setPets(parseInt(urlPets)));

    if (urlCheckIn && urlCheckOut) {
      dispatch(
        setDateRange({
          from: urlCheckIn,
          to: urlCheckOut,
        })
      );
    }
  }, [searchParams, dispatch]);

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
          isNavigating={isNavigating}
          onClose={() => setIsMobilePopupOpen(false)}
          onCheckAvailability={handleCheckAvailability}
          isCheckAvailabilityDisabled={adults + children + pets === 0}
        >
          <MobileBookingDateSection
            dateRange={dateRange}
            onDateRangeChange={handleDateChange}
          />
          <MobileBookingGuestSection
            adults={adults}
            childrenCount={children}
            pets={pets}
            onAdultsChange={handleAdultsChange}
            onChildrenChange={handleChildrenChange}
            onPetsChange={handlePetsChange}
          />
        </MobileBookingPopup>
      )}

      <BookingCalendar
        isMobile={isMobile}
        navMobileBarLayout={pillNavLayout}
        onDateRangeChange={handleDateChange}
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
