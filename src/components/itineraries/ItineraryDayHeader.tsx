import type { ItineraryDayData } from "@/types/itinerary";

interface ItineraryDayHeaderProps {
  day: ItineraryDayData;
  checkoutNoteClassName?: string;
}

export default function ItineraryDayHeader({
  day,
  checkoutNoteClassName,
}: ItineraryDayHeaderProps) {
  const { header, checkoutNote } = day;
  const showNote = Boolean(checkoutNote && checkoutNoteClassName);

  if (!showNote) {
    return header;
  }

  return (
    <div className="flex flex-col">
      <span>{header}</span>
      <span className={checkoutNoteClassName}>({checkoutNote})</span>
    </div>
  );
}
