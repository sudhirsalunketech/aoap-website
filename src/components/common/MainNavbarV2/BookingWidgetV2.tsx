"use client";

import { Link, useRouter } from "@/i18n/navigation";
import { format, parseISO } from "date-fns";
import { useSearchParams } from "next/navigation";
import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar from "@/components/ui/BookingCalendar";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { DATE_FNS_YYYY_MM_DD } from "@/constants/dateFormats";
import { useConfigFlag } from "@/hooks/useConfigFlag";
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
import {
  beginAvailabilityCheck,
  clearAvailabilityCheck,
  requestListingsRefetch,
  selectIsAvailabilityCheckPending,
} from "@/store/features/listingsSearchSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import styles from "./MainNavbarV2.module.scss";

type BookingWidgetV2Props = {
  /** When true, uses compact styling for sticky header */
  compact?: boolean;
};

/**
 * BookingWidgetV2 - Booking availability widget for MainNavbarV2
 * Uses URL search params as the source of truth when present (e.g. on listings page),
 * falling back to the Redux store otherwise (e.g. on homepage).
 */
export default function BookingWidgetV2({
  compact = false,
}: BookingWidgetV2Props) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const enableBookingEngine = useConfigFlag(CONFIG_KEYS.ENABLE_BOOKING_ENGINE);

  // Read URL search params (present on listings page)
  const urlCheckIn = searchParams.get("checkIn");
  const urlCheckOut = searchParams.get("checkOut");
  const urlAdults = searchParams.get("adults");
  const urlChildren = searchParams.get("children");
  const urlPets = searchParams.get("pets");

  // Derive date range from URL params when available
  const urlDateRange = useMemo(() => {
    if (!urlCheckIn || !urlCheckOut) return undefined;
    try {
      return {
        from: parseISO(urlCheckIn),
        to: parseISO(urlCheckOut),
      };
    } catch {
      return undefined;
    }
  }, [urlCheckIn, urlCheckOut]);

  // Sync URL params → Redux on mount, or reset Redux when no URL params (e.g. homepage)
  const hasSyncedRef = useRef(false);
  useEffect(() => {
    const hasUrlParams =
      urlCheckIn || urlCheckOut || urlAdults || urlChildren || urlPets;

    hasSyncedRef.current = true;

    if (!hasUrlParams) {
      dispatch(setAdults(1));
      dispatch(setChildren(0));
      dispatch(setPets(0));
      return;
    }

    if (urlDateRange) {
      dispatch(
        setDateRange({
          from: urlDateRange.from?.toISOString(),
          to: urlDateRange.to?.toISOString(),
        })
      );
    }
    if (urlAdults !== null) dispatch(setAdults(parseInt(urlAdults, 10) || 0));
    if (urlChildren !== null)
      dispatch(setChildren(parseInt(urlChildren, 10) || 0));
    if (urlPets !== null) dispatch(setPets(parseInt(urlPets, 10) || 0));
  }, [
    urlCheckIn,
    urlCheckOut,
    urlAdults,
    urlChildren,
    urlPets,
    urlDateRange,
    dispatch,
  ]);
  // Get booking state from Redux and convert ISO strings back to Date objects
  const dateRangeFromStore = useAppSelector(selectDateRange);
  const dateRange = useMemo(() => {
    if (!dateRangeFromStore) return undefined;
    return {
      from: dateRangeFromStore.from
        ? new Date(dateRangeFromStore.from)
        : undefined,
      to: dateRangeFromStore.to ? new Date(dateRangeFromStore.to) : undefined,
    };
  }, [dateRangeFromStore]);

  // Always read display values from Redux (URL params are synced to Redux on mount)
  const adults = useAppSelector(selectAdults);
  const children = useAppSelector(selectChildren);
  const pets = useAppSelector(selectPets);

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
  const handleCheckAvailability = () => {
    if (isCheckingAvailability) return;
    if (adults + children + pets === 0) return;
    console.log("enableBookingEngine", enableBookingEngine);
    if (enableBookingEngine) {
      // Internal navigation to listings page
      if (prefetchUrl) {
        const currentUrl = window.location.pathname + window.location.search;
        if (prefetchUrl === currentUrl) {
          dispatch(beginAvailabilityCheck());
          dispatch(requestListingsRefetch());
          return;
        }
        dispatch(beginAvailabilityCheck());
        startTransition(() => {
          router.push(prefetchUrl);
        });
      } else {
        dispatch(clearAvailabilityCheck());
      }
    } else {
      // External redirect to Campspot — no listings success to wait for
      const startDate = dateRange?.from
        ? format(dateRange.from, DATE_FNS_YYYY_MM_DD)
        : "";
      const endDate = dateRange?.to
        ? format(dateRange.to, DATE_FNS_YYYY_MM_DD)
        : "";
      const campspotUrl = `${process.env.NEXT_PUBLIC_CAMPSPOT_URL}/search/${startDate}/${endDate}/guests${adults},${children},${pets}/list`;
      window.open(campspotUrl, "_blank", "noopener,noreferrer");
      dispatch(clearAvailabilityCheck());
    }
  };

  // When URL dates exist, ignore the first onDateRangeChange callback from
  // BookingCalendar (its mount effect always fires today/tomorrow before our
  // sync effect can populate Redux with the URL dates).
  const skipInitialDateCallbackRef = useRef(Boolean(urlCheckIn && urlCheckOut));

  // Handler functions that dispatch to Redux - convert Date objects to ISO strings
  const handleDateRangeChange = (
    range: { from?: Date; to?: Date } | undefined
  ) => {
    if (skipInitialDateCallbackRef.current) {
      skipInitialDateCallbackRef.current = false;
      return;
    }
    if (!range) {
      dispatch(setDateRange(undefined));
      return;
    }
    // Convert Date objects to ISO strings for Redux storage
    dispatch(
      setDateRange({
        from: range.from?.toISOString(),
        to: range.to?.toISOString(),
      })
    );
  };

  const handleAdultsChange = (count: number) => {
    dispatch(setAdults(count));
  };

  const handleChildrenChange = (count: number) => {
    dispatch(setChildren(count));
  };

  const handlePetsChange = (count: number) => {
    dispatch(setPets(count));
  };

  // Guard against hydration mismatch: Redux may already hold values from a
  // previous client-side navigation while the server always starts with defaults.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const safeAdults = mounted ? adults : 0;
  const safeChildren = mounted ? children : 0;
  const safePets = mounted ? pets : 0;
  const safeDateRange = mounted ? dateRange : undefined;

  const widgetRef = useRef<HTMLDivElement>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);
  const [isCalendarHovered, setIsCalendarHovered] = useState(false);
  const [isGuestsHovered, setIsGuestsHovered] = useState(false);
  const isCheckingAvailability = useAppSelector(
    selectIsAvailabilityCheckPending
  );
  const hideDivider =
    isCalendarOpen || isGuestsOpen || isCalendarHovered || isGuestsHovered;

  const getBarRect = useCallback(() => {
    return widgetRef.current?.parentElement?.getBoundingClientRect() ?? null;
  }, []);

  return (
    <div
      ref={widgetRef}
      className={`flex items-center flex-1 min-w-0 ${styles.widgetRow}`}
    >
      {/* Invisible prefetch link — deferred to avoid SSR/client mismatch */}
      {mounted && prefetchUrl && (
        <Link href={prefetchUrl} prefetch className="sr-only">
          Prefetch listings
        </Link>
      )}

      <div
        className={`${styles.interactiveSegment} ${styles.calendarSegment} ${isCalendarOpen ? styles.interactiveSegmentActive : ""}`}
        onMouseEnter={() => setIsCalendarHovered(true)}
        onMouseLeave={() => setIsCalendarHovered(false)}
      >
        <BookingCalendar
          isMobile={false}
          onDateRangeChange={handleDateRangeChange}
          getBarRect={getBarRect}
          externalDateRange={safeDateRange}
          initialDateRange={urlDateRange}
          onOpenChange={setIsCalendarOpen}
        />
      </div>

      <div
        className={`h-12 w-px mx-4 ml-26 ${styles.divider} ${hideDivider ? styles.dividerHidden : ""}`}
      />

      <div
        className={`${styles.interactiveSegment} ${styles.guestSegment} ${compact ? styles.guestSegmentCompact : ""} ${isGuestsOpen ? styles.interactiveSegmentActive : ""}`}
        onMouseEnter={() => setIsGuestsHovered(true)}
        onMouseLeave={() => setIsGuestsHovered(false)}
      >
        <GuestSelector
          adults={safeAdults}
          childrenCount={safeChildren}
          pets={safePets}
          onAdultsChange={handleAdultsChange}
          onChildrenChange={handleChildrenChange}
          onPetsChange={handlePetsChange}
          onOpenChange={setIsGuestsOpen}
          alignOffset={-15}
        >
          <AddGuests
            adults={safeAdults}
            childrenCount={safeChildren}
            pets={safePets}
          />
        </GuestSelector>
      </div>

      {/* Same CTA button for both compact and full modes - ml-auto keeps it right-aligned */}
      <CTAButtonV2
        text={isCheckingAvailability ? "Checking..." : "Check Availability"}
        variant="dark"
        disabled={
          safeAdults + safeChildren + safePets === 0 || isCheckingAvailability
        }
        iconSrc="/images/svg/arrow-forward-white.svg"
        onClick={handleCheckAvailability}
        className={
          compact
            ? styles.checkAvailabilityButtonCompact
            : styles.checkAvailabilityButton
        }
      />
    </div>
  );
}
