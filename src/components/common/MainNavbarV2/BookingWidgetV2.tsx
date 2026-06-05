"use client";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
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
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { mergeBookingIntoSearchParams } from "@/lib/filters";
import { getDateFormat } from "@/lib/utils";
import { DateFormat } from "@/types/utils";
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
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const isOnListingsPage = pathname.includes("/listings");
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
    return {
      from: new Date(urlCheckIn),
      to: new Date(urlCheckOut),
    };
  }, [urlCheckIn, urlCheckOut]);

  const adults = useAppSelector(selectAdults);
  const children = useAppSelector(selectChildren);
  const pets = useAppSelector(selectPets);

  // Sync URL params → Redux on mount, or reset Redux when no URL params (e.g. homepage)

  // Get booking state from Redux and convert stored date strings to Date objects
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

  // Listings URL with booking params; preserves filter query keys from the current URL
  const listingsQueryParams = useMemo(() => {
    if (!dateRangeFromStore?.from || !dateRangeFromStore?.to) return null;
    if (adults + children + pets === 0) return null;

    return mergeBookingIntoSearchParams(
      new URLSearchParams(searchParams.toString()),
      {
        checkIn: getDateFormat(
          dateRangeFromStore.from,
          DateFormat.DATE_IN_YYYY_MM_DD
        ),
        checkOut: getDateFormat(
          dateRangeFromStore.to,
          DateFormat.DATE_IN_YYYY_MM_DD
        ),
        adults,
        children,
        pets,
      }
    );
  }, [dateRangeFromStore, adults, children, pets, searchParams]);

  const prefetchUrl = useMemo(() => {
    if (!listingsQueryParams) return null;
    const path = isOnListingsPage ? pathname : "/listings";
    return `${path}?${listingsQueryParams.toString()}`;
  }, [listingsQueryParams, isOnListingsPage, pathname]);

  // Handle check availability button click
  const handleCheckAvailability = () => {
    if (isCheckingAvailability) return;
    if (adults + children + pets === 0) return;

    if (enableBookingEngine) {
      // Internal navigation to listings page
      if (prefetchUrl && listingsQueryParams) {
        const nextQuery = listingsQueryParams.toString();
        const currentQuery = window.location.search.slice(1);
        if (isOnListingsPage && nextQuery === currentQuery) {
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
      const startDate = dateRangeFromStore?.from
        ? getDateFormat(dateRangeFromStore.from, DateFormat.DATE_IN_YYYY_MM_DD)
        : "";
      const endDate = dateRangeFromStore?.to
        ? getDateFormat(dateRangeFromStore.to, DateFormat.DATE_IN_YYYY_MM_DD)
        : "";
      const campspotUrl = `${process.env.NEXT_PUBLIC_CAMPSPOT_URL}/search/${startDate}/${endDate}/guests${adults},${children},${pets}/list`;
      window.open(campspotUrl, "_blank", "noopener,noreferrer");
      dispatch(clearAvailabilityCheck());
    }
  };

  const handleDateRangeChange = (
    range: { from?: Date; to?: Date } | undefined
  ) => {
    if (!range) {
      dispatch(setDateRange(undefined));
      return;
    }

    dispatch(
      setDateRange({
        from: range.from
          ? getDateFormat(range.from.toString(), DateFormat.ISO_FORMAT)
          : undefined,
        to: range.to
          ? getDateFormat(range.to.toString(), DateFormat.ISO_FORMAT)
          : undefined,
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

  useEffect(() => {
    const hasUrlParams =
      urlCheckIn || urlCheckOut || urlAdults || urlChildren || urlPets;

    if (!hasUrlParams) {
      if (adults === 0 && children === 0 && pets === 0) {
        dispatch(setAdults(1));
        dispatch(setChildren(0));
        dispatch(setPets(0));
      }

      return;
    }

    if (urlCheckIn && urlCheckOut) {
      dispatch(
        setDateRange({
          from: getDateFormat(urlCheckIn, DateFormat.DATE_IN_YYYY_MM_DD),
          to: getDateFormat(urlCheckOut, DateFormat.DATE_IN_YYYY_MM_DD),
        })
      );
    }

    if (urlAdults !== null) {
      dispatch(setAdults(parseInt(urlAdults) || 1));
    }

    if (urlChildren !== null) {
      dispatch(setChildren(parseInt(urlChildren) || 0));
    }

    if (urlPets !== null) {
      dispatch(setPets(parseInt(urlPets) || 0));
    }
  }, [urlCheckIn, urlCheckOut, urlAdults, urlChildren, urlPets, dispatch]);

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
          externalDateRange={dateRange}
          initialDateRange={urlDateRange ?? dateRange}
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
