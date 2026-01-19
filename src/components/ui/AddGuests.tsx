"use client";

import * as React from "react";
import Image from "next/image";
import styles from "@/components/ui/styles/AddGuests.module.scss";

interface AddGuestsProps extends React.HTMLAttributes<HTMLDivElement> {
  isMobile?: boolean;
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

    return (
      <div
        ref={ref}
        className={`flex flex-col gap-1 cursor-pointer min-w-[160px] ${styles.container}`}
        {...props}
      >
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className={`material-symbols-outlined ${styles.bookingIcon}`}>
            group
          </span>
          {/* <Image
            src="/icons/add-guest.svg"
            width="18"
            height="18"
            alt="calendar"
          /> */}
          <div className={`flex flex-col`}>
            <span className={`uppercase text-sm`}>No. of Guests</span>
          </div>
        </div>
        <div className="flex">
          <span
            className={`text-[13px] !ml-8 whitespace-nowrap ${hasGuests ? "font-medium" : "text-gray-500"}`}
          >
            {displayText}
          </span>
        </div>
      </div>
    );
  }
);

export default AddGuests;
