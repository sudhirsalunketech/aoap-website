"use client";

import styles from "@/components/ui/styles/AddGuests.module.scss";
import Image from "next/image";
import * as React from "react";

interface AddGuestsProps extends React.HTMLAttributes<HTMLDivElement> {
  isMobile?: boolean;
  /** Navbar mobile pill: guest count line only */
  navMobileBarLayout?: boolean;
  /** @deprecated Use adults, childrenCount, pets instead */
  guestCount?: number;
  adults?: number;
  childrenCount?: number;
  pets?: number;
}

const AddGuests = React.forwardRef<HTMLDivElement, AddGuestsProps>(
  function AddGuests(
    {
      isMobile = false,
      navMobileBarLayout = false,
      guestCount = 0,
      adults = 0,
      childrenCount = 0,
      pets = 0,
      ...props
    },
    ref
  ) {
    // Old logic (commented out as requested):
    // const displayText =
    //   guestCount > 0
    //     ? `${guestCount} Guest${guestCount > 1 ? "s" : ""}`
    //     : "Add Guests";

    // New bifurcated display logic
    const getDisplayText = () => {
      if (isMobile) {
        // Mobile: show total count of adults + children only (ignore pets)
        const totalGuests = adults + childrenCount;
        if (totalGuests === 0) return "Add Guests";
        return `${totalGuests} Guest${totalGuests > 1 ? "s" : ""}`;
      }

      // Desktop: show detailed breakdown
      const parts: string[] = [];

      if (adults > 0) {
        parts.push(`${adults} Adult${adults > 1 ? "s" : ""}`);
      }
      if (childrenCount > 0) {
        parts.push(`${childrenCount} Child${childrenCount > 1 ? "ren" : ""}`);
      }
      if (pets > 0) {
        parts.push(`${pets} Pet${pets > 1 ? "s" : ""}`);
      }

      return parts.length > 0 ? parts.join(", ") : "Add Guests";
    };

    const displayText = getDisplayText();
    const hasGuests = adults + childrenCount + pets > 0;

    if (navMobileBarLayout && isMobile) {
      return (
        <div
          ref={ref}
          className={`flex h-full w-full min-w-0 cursor-pointer items-center justify-center ${styles.container}`}
          {...props}
        >
          <span
            className={`font-poppins block w-full min-w-0 truncate text-center text-sm font-semibold leading-tight text-black ${hasGuests ? "" : styles.addGuestsPlaceholder}`}
          >
            {displayText}
          </span>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={`flex flex-col gap-1 cursor-pointer min-w-0 ${isMobile ? "" : "w-full"} ${styles.container}`}
        {...props}
      >
        <div
          className={`flex w-full min-w-0 items-start ${isMobile ? "gap-1.5" : "gap-3"}`}
        >
          <span className={`material-symbols-outlined ${styles.bookingIcon}`}>
            group
          </span>
          {/* <Image
            src="/icons/add-guest.svg"
            width="18"
            height="18"
            alt="calendar"
          /> */}
          <div className={`flex min-w-0 flex-col ${isMobile ? "" : "flex-1"}`}>
            <span
              className={`uppercase text-[12px] text-[var(--brand-black)] font-medium`}
            >
              No. of Guests
            </span>
            <span
              className={`block max-w-full overflow-hidden text-ellipsis whitespace-nowrap ${isMobile ? "text-[12px]" : "text-[13px]"} ${hasGuests ? "font-medium" : styles.addGuestsPlaceholder}`}
            >
              {displayText}
            </span>
          </div>
        </div>
      </div>
    );
  }
);

export default AddGuests;
