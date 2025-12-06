"use client";

import { addDays, startOfToday } from "date-fns";
import React, { useState } from "react";
import { DateRange, DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

type CalendarWidgetProps = {
  dateRange?: DateRange;
  onDateRangeChange: (dateRange: DateRange | undefined) => void;
};

export default function CalendarWidget({
  dateRange: initialDateRange,
  onDateRangeChange,
}: CalendarWidgetProps) {
  const today = startOfToday();
  const tomorrow = addDays(today, 1);

  const [dateRange, setDateRange] = useState<DateRange | undefined>(
    initialDateRange || { from: today, to: tomorrow }
  );
  const [editingRange, setEditingRange] = useState<DateRange | undefined>(
    undefined
  );

  const handleDateSelect = (range: DateRange | undefined) => {
    setEditingRange(range);

    if (
      range?.from &&
      range?.to &&
      range.from.getTime() !== range.to.getTime()
    ) {
      setDateRange(range);
      onDateRangeChange(range);
    }
  };

  return (
    <div
      className="bg-white rounded-[1.875rem] border border-gray-200 p-4 shadow-lg"
      style={{ zIndex: 10000 }}
    >
      <DayPicker
        mode="range"
        selected={editingRange || dateRange}
        onSelect={handleDateSelect}
        numberOfMonths={2}
        disabled={{ before: today }}
        defaultMonth={editingRange?.from || dateRange?.from || today}
        className="rounded-md"
        navLayout="around"
        classNames={{
          months:
            "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4",
          caption: "flex justify-center pt-1 relative items-center",
          caption_label: "text-sm font-medium text-gray-900 font-syne",
          nav: "space-x-1 flex items-center",
          nav_button:
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 cursor-pointer",
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",
          table: "w-full border-collapse space-y-1",
          head_row: "flex",
          head_cell:
            "text-gray-500 rounded-md w-9 font-normal text-[0.8rem] uppercase font-syne",
          row: "flex w-full mt-2",
          cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-[#FFF5EA] first:[&:has([aria-selected])]:rounded-l-[38.027px] last:[&:has([aria-selected])]:rounded-r-[38.027px] focus-within:relative focus-within:z-20",
          day: "h-9 w-9 p-0 font-normal font-syne rounded-md",
          day_range_start:
            "day-range-start bg-[#FFE1BD] text-gray-900 rounded-l-[38.027px]",
          day_range_end:
            "day-range-end bg-[#FFE1BD] text-gray-900 rounded-r-[38.027px]",
          day_selected: "bg-[#FFE1BD] text-gray-900",
          day_today: "bg-gray-100 text-gray-900 font-semibold",
          day_outside:
            "day-outside text-gray-400 opacity-50 aria-selected:bg-[#FFF5EA] aria-selected:text-gray-400 aria-selected:opacity-30",
          day_disabled: "text-gray-400 opacity-50 cursor-not-allowed",
          day_range_middle:
            "aria-selected:bg-[#FFF5EA] aria-selected:text-gray-900",
          day_hidden: "invisible",
        }}
      />
    </div>
  );
}
