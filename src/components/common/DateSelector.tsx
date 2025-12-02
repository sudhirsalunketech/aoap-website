"use client";

import { DateRange } from "@/components/ui/BookingCalendar";
import BookingCalendar from "@/components/ui/BookingCalendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";

type DateSelectorProps = {
  dateRange?: DateRange;
  onDateRangeChange: (dateRange: DateRange | undefined) => void;
  trigger: React.ReactNode;
};

export default function DateSelector({
  dateRange,
  onDateRangeChange,
  trigger,
}: DateSelectorProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent className="w-auto p-4" align="start" sideOffset={8}>
        <BookingCalendar onDateRangeChange={onDateRangeChange} />
      </PopoverContent>
    </Popover>
  );
}
