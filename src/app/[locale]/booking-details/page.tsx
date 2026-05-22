"use client";

export const dynamic = "force-dynamic";
import BookingDetailsPageStates from "@/components/booking-details/BookingDetailsPageStates";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
import { usePublicBookingDetails } from "@/hooks/usePublicBookingDetails";
import { getBookingCodeFromSearchParams } from "@/lib/booking-details/getBookingCodeFromSearchParams";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import styles from "./page.module.scss";

function BookingDetailsContent() {
  const searchParams = useSearchParams();
  const bookingCode = getBookingCodeFromSearchParams(searchParams);

  const { bookingDetails, loading, hasBookingData } =
    usePublicBookingDetails(bookingCode);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const isMobile = useMobile();

  return (
    <div className="min-h-screen bg-white defaultFontWrapper">
      <div>
        <MobileSidebar
          isOpen={isMobile && isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
        <MainNavbarV2
          stickyShowsNavLinks={false}
          stickyByDefault={true}
          showFiltersButton={true}
          hideCta
          hideAuth={false}
          hideBookingWidget={true}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      </div>
      <div className={cn(styles.pagerWrapper, "w-full mt-30 md:mt-0")}>
        <div className={styles.bodyContainer}>
          <div className={styles.bookingParentWrapper}>
            <BookingDetailsPageStates
              loading={loading}
              hasBookingData={hasBookingData}
              booking={bookingDetails}
            />
          </div>
        </div>
      </div>
      <ScenicFooterBlock />
    </div>
  );
}

export default function BookingDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center">
          <LoadingSpinner message="Loading..." />
        </div>
      }
    >
      <BookingDetailsContent />
    </Suspense>
  );
}
