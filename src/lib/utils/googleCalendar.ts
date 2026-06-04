import { CONTACT_INFO } from "@/lib/constants/contact";
import { getDateFormat } from "@/lib/utils";
import { DateFormat } from "@/types/utils";
import { addDays, format, parse } from "date-fns";

type GoogleCalendarEventInput = {
  title: string;
  startDate: string;
  endDate: string;
  description?: string;
  location?: string;
};

function addDaysYmd(ymd: string, days: number): string {
  return format(addDays(parse(ymd, "yyyyMMdd", new Date()), days), "yyyyMMdd");
}

export function buildGoogleCalendarEventUrl(
  input: GoogleCalendarEventInput
): string | null {
  let start: string;
  let end: string;
  try {
    start = getDateFormat(input.startDate, DateFormat.DATE_IN_YYYYMMDD);
    end = getDateFormat(input.endDate, DateFormat.DATE_IN_YYYYMMDD);
  } catch {
    return null;
  }

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: input.title,
    // All-day events: end date is exclusive in Google Calendar.
    dates: `${start}/${addDaysYmd(end, 1)}`,
  });

  if (input.description) params.set("details", input.description);
  params.set("location", input.location ?? CONTACT_INFO.address.full);

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function openGoogleCalendarEvent(input: GoogleCalendarEventInput): void {
  const url = buildGoogleCalendarEventUrl(input);
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}
