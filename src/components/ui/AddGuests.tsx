"use client";

import * as React from "react";
import Image from "next/image";

interface AddGuestsProps extends React.HTMLAttributes<HTMLDivElement> {
  isMobile?: boolean;
  guestCount?: number;
}

const AddGuests = React.forwardRef<HTMLDivElement, AddGuestsProps>(
  function AddGuests({ isMobile = false, guestCount = 0, ...props }, ref) {
    const displayText =
      guestCount > 0
        ? `${guestCount} Guest${guestCount > 1 ? "s" : ""}`
        : "Add Guests";

    return (
      <div ref={ref} className="flex flex-col gap-1 cursor-pointer" {...props}>
        <div className="flex items-center gap-3 flex-shrink-0">
          <Image
            src="/icons/add-guest.svg"
            width="18"
            height="18"
            alt="calendar"
          />
          <div className={`flex flex-col`}>
            <span className={`uppercase text-sm`}>No. of Guests</span>
          </div>
        </div>
        <div className="flex">
          <span
            className={`text-[13px] !ml-8 ${guestCount > 0 ? "font-medium" : "text-gray-500"}`}
          >
            {displayText}
          </span>
        </div>
      </div>
    );
  }
);

export default AddGuests;
