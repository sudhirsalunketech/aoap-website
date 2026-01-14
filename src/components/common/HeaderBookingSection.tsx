"use client";

import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import Image from "next/image";
import { useState } from "react";
import FilterIcon from "../icons/FilterIcon";
import LoginButton from "./LoginButton";

type Props = {
  isMobile: boolean;
};

export default function HeaderBookingSection({ isMobile }: Props) {
  const [dateRange, setDateRange] = useState<DateRange>();
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  return (
    <header className="px-[80px] w-full bg-white border-b border-gray-200 h-[94px]">
      <div className="mx-auto max-w-[1440px] px-6 py-4 flex justify-between gap-20">
        {/* LOGO */}
        <div className="pl-5">
          <Image
            src="/images/AOA-icon-black-text-transparent.png"
            alt="AOA"
            width={120}
            height={36}
            priority
          />
        </div>
        {/* CENTER SEARCH PILL */}
        {!isMobile && (
          <div className="flex items-center gap-6 px-6 py-3 min-w-[620px]">
            {/* DATE */}
            <div className="flex items-start gap-3">
              <BookingCalendar
                isMobile={false}
                onDateRangeChange={setDateRange}
              />
            </div>

            <div className="h-10 w-px bg-gray-200" />
            {/* GUESTS */}
            <div className="flex items-start gap-3 flex-1">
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
            </div>

            {/* SEARCH BUTTON */}
            <button className="h-11 w-11 rounded-full text-white flex items-center justify-center cursor-not-allowed">
              <Image
                src={"/icons/booking-widget/search-checkavailability.svg"}
                width={24}
                height={24}
                alt={""}
              />
            </button>

            <div className="flex gap-4 p-3 border border-1 rounded-full cursor-not-allowed">
              <FilterIcon />
              <span>Filters</span>
            </div>
          </div>
        )}
        {/* RIGHT ACTIONS */}
        <div className="flex items-center justify-between gap-4">
          <Image
            src={"/icons/phone_in_talk.svg"}
            width={24}
            height={24}
            alt={""}
            className="cursor-not-allowed"
          />
          <LoginButton isLightNav={true} />
        </div>
      </div>
    </header>
  );
}
