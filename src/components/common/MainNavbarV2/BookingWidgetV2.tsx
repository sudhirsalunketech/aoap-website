"use client";

import { Link, useRouter } from "@/i18n/navigation";
import { format } from "date-fns";
import { startTransition, useMemo, useRef, useCallback } from "react";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar from "@/components/ui/BookingCalendar";
import { CONFIG_KEYS } from "@/constants/configKeys";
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
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import styles from "./MainNavbarV2.module.scss";

type BookingWidgetV2Props = {
  /** When true, uses compact styling for sticky header */
  compact?: boolean;
};

/**
 * BookingWidgetV2 - Booking availability widget for MainNavbarV2
 * Uses Redux store so floating and sticky widgets stay in sync.
 */
export default function BookingWidgetV2({
  compact = false,
}: BookingWidgetV2Props) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const enableBookingEngine = useConfigFlag(CONFIG_KEYS.ENABLE_BOOKING_ENGINE);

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

  const adults = useAppSelector(selectAdults);
  const children = useAppSelector(selectChildren);
  const pets = useAppSelector(selectPets);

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
  const handleCheckAvailability = () => {
    if (adults + children + pets === 0) return;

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
      const campspotUrl = `${process.env.NEXT_PUBLIC_CAMPSPOT_URL}/${startDate}/${endDate}/guests${adults},${children},${pets}/list`;
      window.open(campspotUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Handler functions that dispatch to Redux - convert Date objects to ISO strings
  const handleDateRangeChange = (
    range: { from?: Date; to?: Date } | undefined
  ) => {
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

  const widgetRef = useRef<HTMLDivElement>(null);
  const getBarRect = useCallback(() => {
    return widgetRef.current?.parentElement?.getBoundingClientRect() ?? null;
  }, []);

  return (
    <div
      ref={widgetRef}
      className={`flex items-center flex-1 min-w-0 ${styles.widgetRow}`}
    >
      {/* Invisible prefetch link */}
      {prefetchUrl && (
        <Link href={prefetchUrl} prefetch className="sr-only">
          Prefetch listings
        </Link>
      )}

      <BookingCalendar
        isMobile={false}
        onDateRangeChange={handleDateRangeChange}
        getBarRect={getBarRect}
      />

      <div className={`h-12 w-px mx-4 ${styles.divider}`} />

      <GuestSelector
        adults={adults}
        childrenCount={children}
        pets={pets}
        onAdultsChange={handleAdultsChange}
        onChildrenChange={handleChildrenChange}
        onPetsChange={handlePetsChange}
      >
        <AddGuests adults={adults} childrenCount={children} pets={pets} />
      </GuestSelector>

      {/* Same CTA button for both compact and full modes - ml-auto keeps it right-aligned */}
      <CTAButtonV2
        text="Check Availability"
        variant="dark"
        disabled={adults + children + pets === 0}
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
