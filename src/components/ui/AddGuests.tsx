import React from "react";
import Image from "next/image";

interface AddGuestsProps {
  isMobile?: boolean;
}

const AddGuests = ({ isMobile = false }: AddGuestsProps) => {
  return (
    <div className="flex flex-col gap-1">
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
        <span className="text-gray-500 text-[13px] !ml-8">Add Guests</span>
      </div>
    </div>
  );
};

export default AddGuests;
