import { Button } from "@/components/ui/Button";
import { CommonPopover } from "./CommonPopover";
import { DateRange, DayPicker, Matcher } from "react-day-picker";
import { getDateFormat, getDateRangeInWords, getTodaysDate } from "@/lib/utils";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";
import calendarStyles from "@/components/ui/styles/BookingCalendar.module.scss";
import { BookingCalendarMonthCaption } from "@/components/ui/BookingCalendar";

import { ButtonVariant } from "@/types/common";
import { DateFormat } from "@/types/utils";

type RangeDatePickerProps = {
  dateRange?: DateRange;
  onSelect?: (dateRange?: DateRange) => void;
  minDate?: Date;
  required?: boolean;
};
export function RangeDatePicker({
  minDate,
  dateRange,
  onSelect,
  required = true,
}: RangeDatePickerProps) {
  const today = getTodaysDate();
  const disabledMatchers: Matcher[] = [];

  if (minDate) {
    disabledMatchers.push({
      before: minDate,
    });
  }
  return (
    <CommonPopover
      triggerProps={{ asChild: true }}
      trigger={
        <Button
          variant={ButtonVariant.OUTLINE}
          className="rounded-lg border-border justify-between w-full lg:min-w-xs"
        >
          {!dateRange?.from && !dateRange?.to
            ? "Select A Date"
            : getDateRangeInWords(dateRange?.from, dateRange?.to)}
          <CalendarDaysIcon className="size-5" />
        </Button>
      }
      contentClassName="rounded-4xl"
    >
      <div className="p-5 flex justify-center overflow-x-visible">
        <DayPicker
          mode="range"
          selected={dateRange}
          onSelect={onSelect}
          required={required}
          numberOfMonths={2}
          disabled={disabledMatchers}
          defaultMonth={dateRange?.from || today}
          weekStartsOn={1}
          formatters={{
            formatWeekdayName: (date: Date) =>
              getDateFormat(date, DateFormat.WEEKDAY_IN_WORDS),
          }}
          className={calendarStyles.dayPicker}
          hideNavigation
          components={{
            MonthCaption: BookingCalendarMonthCaption,
          }}
        />
      </div>
    </CommonPopover>
  );
}
