"use client";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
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
import Image from "next/image";
import { startTransition, useEffect, useMemo, useState } from "react";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar from "@/components/ui/BookingCalendar";
import MobileBookingPopup from "@/components/ui/MobileBookingPopup";
import MobileBookingDateSection from "@/components/ui/MobileBookingPopup/MobileBookingDateSection";
import MobileBookingGuestSection from "@/components/ui/MobileBookingPopup/MobileBookingGuestSection";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { mergeBookingIntoSearchParams } from "@/lib/filters";
import { getDateFormat } from "@/lib/utils";
import { DateFormat } from "@/types/utils";
import { useSearchParams } from "next/navigation";
import styles from "./styles/BookingAvailabilityWidget.module.scss";

type Props = {
  isMobile: boolean;
  compact?: boolean;
  navMobileBarLayout?: boolean;
};

export default function BookingAvailabilityWidget({
  isMobile,
  compact = false,
  navMobileBarLayout = false,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const enableBookingEngine = useConfigFlag(CONFIG_KEYS.ENABLE_BOOKING_ENGINE);
  const searchParams = useSearchParams();
  const isOnListingsPage = pathname.includes("/listings");
  const [isMobilePopupOpen, setIsMobilePopupOpen] = useState<boolean>(false);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const urlCheckIn = searchParams.get("checkIn");
  const urlCheckOut = searchParams.get("checkOut");
  const urlAdults = searchParams.get("adults");
  const urlChildren = searchParams.get("children");
  const urlPets = searchParams.get("pets");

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

  const prefetchUrl = useMemo(() => {
    if (!dateRangeFromStore?.from || !dateRangeFromStore?.to) return null;
    if (adults + children + pets === 0) return null;

    const params = mergeBookingIntoSearchParams(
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
    const path = isOnListingsPage ? pathname : "/listings";
    return `${path}?${params.toString()}`;
  }, [
    dateRangeFromStore,
    adults,
    children,
    pets,
    searchParams,
    isOnListingsPage,
    pathname,
  ]);

  const pillNavLayout = Boolean(isMobile && navMobileBarLayout);

  const handleCheckAvailability = () => {
    if (adults + children + pets === 0) return;

    if (enableBookingEngine && prefetchUrl) {
      setIsNavigating(true);
      startTransition(() => {
        router.push(prefetchUrl);
        setTimeout(() => {
          setIsMobilePopupOpen(false);
          setIsNavigating(false);
        }, 2000);
      });
    } else {
      const startDate = dateRangeFromStore?.from
        ? getDateFormat(dateRangeFromStore.from, DateFormat.DATE_IN_YYYY_MM_DD)
        : "";
      const endDate = dateRangeFromStore?.to
        ? getDateFormat(dateRangeFromStore.to, DateFormat.DATE_IN_YYYY_MM_DD)
        : "";
      const campspotUrl = `${process.env.NEXT_PUBLIC_CAMPSPOT_URL}/search/${startDate}/${endDate}/guests${adults},${children},${pets}/list`;
      window.open(campspotUrl, "_blank", "noopener,noreferrer");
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
          from: getDateFormat(urlCheckIn, DateFormat.ISO_FORMAT),
          to: getDateFormat(urlCheckOut, DateFormat.ISO_FORMAT),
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
    <>
      {prefetchUrl && (
        <Link href={prefetchUrl} prefetch className="sr-only">
          Prefetch listings
        </Link>
      )}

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
            onDateRangeChange={handleDateRangeChange}
          />
          <MobileBookingGuestSection
            adults={adults}
            childrenCount={children}
            pets={pets}
            onAdultsChange={(val) => dispatch(setAdults(val))}
            onChildrenChange={(val) => dispatch(setChildren(val))}
            onPetsChange={(val) => dispatch(setPets(val))}
          />
        </MobileBookingPopup>
      )}

      <BookingCalendar
        isMobile={isMobile}
        navMobileBarLayout={pillNavLayout}
        onDateRangeChange={handleDateRangeChange}
        onOpenMobilePopup={
          isMobile ? () => setIsMobilePopupOpen(true) : undefined
        }
        externalDateRange={dateRange}
        initialDateRange={urlDateRange ?? dateRange}
      />

      <div
        className={`shrink-0 w-px self-stretch ${styles.dividerColor} ${
          pillNavLayout ? "mx-3 min-h-[1.25rem]" : "h-14 mx-2"
        }`}
      />

      {isMobile ? (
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
          onAdultsChange={(val) => dispatch(setAdults(val))}
          onChildrenChange={(val) => dispatch(setChildren(val))}
          onPetsChange={(val) => dispatch(setPets(val))}
        >
          <AddGuests adults={adults} childrenCount={children} pets={pets} />
        </GuestSelector>
      )}

      {!isMobile &&
        (compact ? (
          <button
            type="button"
            onClick={handleCheckAvailability}
            disabled={adults + children + pets === 0}
            className={styles.searchButton}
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
