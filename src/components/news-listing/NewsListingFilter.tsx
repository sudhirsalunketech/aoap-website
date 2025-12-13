"use client";

import React, { useState } from "react";
import Image from "next/image";

type SortOption = {
  label: string;
  value: string;
};

interface NewsListingFilterProps {
  title: string;
  sortOptions: SortOption[];
  selectedValue: string;
  onSortChange: (value: string) => void;
}

const NewsListingFilter: React.FC<NewsListingFilterProps> = ({
  title,
  sortOptions,
  selectedValue,
  onSortChange,
}) => {
  const [open, setOpen] = useState(false);

  const selectedLabel =
    sortOptions.find((opt) => opt.value === selectedValue)?.label || "";

  return (
    <div className="flex flex-wrap gap-4 items-center justify-start sm:justify-between mb-10">
      <h2 className="text-3xl font-semibold">{title}</h2>

      {/* CUSTOM SELECT */}
      <div className="relative w-[260px]">
        {/* BUTTON */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="w-full flex  items-center justify-between border rounded-md px-4 py-2 text-sm"
        >
          <span>
            <span className="mr-1">Sort By:</span>
            <span className="font-semibold">{selectedLabel}</span>
          </span>

          <Image
            src="/icons/arrow-drop-down.svg"
            alt="arrow"
            width={10}
            height={10}
            className="text-black"
            style={{ filter: "brightness(0)" }}
          />
        </button>

        {/* DROPDOWN */}
        {open && (
          <div className="absolute right-0 mt-2 w-full bg-white rounded-md shadow-md border">
            {sortOptions.map((option) => {
              const isActive = selectedValue === option.value;

              return (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm ${
                    isActive ? "bg-[#FFF1E6]" : ""
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsListingFilter;
