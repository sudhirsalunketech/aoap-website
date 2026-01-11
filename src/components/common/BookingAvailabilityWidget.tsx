import { Link, useRouter } from "@/i18n/navigation";
import { format } from "date-fns";
import { startTransition, useMemo, useState } from "react";

import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import CTAButton from "@/components/ui/CTAButton";
import { useConfigFlag } from "@/hooks/useConfigFlag";
import { CONFIG_KEYS } from "@/constants/configKeys";
import Image from "next/image";

type Props = {
  isMobile: boolean;
};

export default function BookingAvailabilityWidget({ isMobile }: Props) {
  const router = useRouter();
  const enableBookingEngine = useConfigFlag(CONFIG_KEYS.ENABLE_BOOKING_ENGINE);

  const [dateRange, setDateRange] = useState<DateRange>();
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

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

  return (
    <>
      {/* Invisible prefetch link */}
      {prefetchUrl && (
        <Link href={prefetchUrl} prefetch className="sr-only">
          Prefetch listings
        </Link>
      )}

      <BookingCalendar isMobile={isMobile} onDateRangeChange={setDateRange} />

      {!isMobile && <div className="h-8 w-px bg-gray-300 mx-4" />}

      <GuestSelector
        adults={adults}
        childrenCount={children}
        pets={pets}
        onAdultsChange={setAdults}
        onChildrenChange={setChildren}
        onPetsChange={setPets}
      >
        <AddGuests />
      </GuestSelector>

      <CTAButton
        text="Check Availability"
        bgColor="#000000"
        textColor="#FFFFFF"
        disabled={adults + children + pets === 0}
        icon={
          <Image
            src="/images/svg/book-your-section-image/arrow_forward.svg"
            alt="Arrow"
            width={14}
            height={14}
            className="booking-arrow-animation"
          />
        }
        iconBackgroundColor="transparent"
        iconWrapperClassName="border border-white/40"
        onClick={handleCheckAvailability}
        isMobile={false}
      />
    </>
  );
}
