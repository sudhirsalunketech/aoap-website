// Built-in / External / Framework
import type { ComponentProps } from "react";

// Components
import styles from "@/app/[locale]/booking-details/page.module.scss";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import BookingDetailsPageSkeleton from "./BookingDetailsPageSkeleton";

// Utils
import { cn } from "@/lib/utils";

// Types
import { BookingDetailsPageVariant } from "@/types/bookingDetailsPage";

type BookingDetailsPageShellProps = {
  variant?: BookingDetailsPageVariant;
  showSpecialRequests?: boolean;
  pagerClassName?: string;
  navbarProps?: ComponentProps<typeof MainNavbarV2>;
};

export default function BookingDetailsPageShell({
  variant = BookingDetailsPageVariant.Details,
  showSpecialRequests,
  pagerClassName,
  navbarProps,
}: BookingDetailsPageShellProps) {
  return (
    <div className="min-h-screen bg-white defaultFontWrapper">
      {variant === BookingDetailsPageVariant.Details ? (
        <>
          <MobileSidebar isOpen={false} onClose={() => undefined} />
          <MainNavbarV2
            stickyShowsNavLinks={false}
            stickyByDefault
            showFiltersButton
            hideCta
            hideAuth={false}
            hideBookingWidget
            onOpenMobileMenu={() => undefined}
            {...navbarProps}
          />
        </>
      ) : (
        <MainNavbarV2
          stickyByDefault
          stickyShowsNavLinks
          hideBookingWidget
          isHomepage={false}
          {...navbarProps}
        />
      )}
      <div className={cn(styles.pagerWrapper, pagerClassName)}>
        <div className={styles.bodyContainer}>
          <BookingDetailsPageSkeleton
            variant={variant}
            showSpecialRequests={showSpecialRequests}
          />
        </div>
      </div>
      <ScenicFooterBlock />
    </div>
  );
}
