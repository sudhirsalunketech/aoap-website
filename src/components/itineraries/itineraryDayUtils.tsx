import type { ItineraryDayData } from "@/types/itinerary";
import React from "react";

/** Normalise a time string: space before AM/PM, uppercase, spaces around dashes */
export const formatItineraryTime = (time: string): string => {
  let t = time;
  t = t.replace(/(\d)\s*(am|pm)/gi, (_, d, ap) => `${d} ${ap.toUpperCase()}`);
  t = t.replace(/(AM|PM)\s+(AM|PM)/gi, "$1");
  t = t.replace(/\s*\u2013\s*/g, " \u2013 ");
  t = t.replace(/(\d)\s*-\s*(\d)/g, "$1 - $2");
  return t;
};

export const renderItineraryDayHeader = (
  day: ItineraryDayData,
  checkoutNoteClassName?: string
) => {
  const { header, checkoutNote } = day;
  const isCheckoutDay =
    header === "CHECKOUT DAY" || header.match(/^CHECKOUT DAY/);

  if (isCheckoutDay && checkoutNote) {
    return (
      <div className="flex flex-col">
        <span>{header}</span>
        {checkoutNoteClassName && (
          <span className={checkoutNoteClassName}>({checkoutNote})</span>
        )}
      </div>
    );
  }

  const checkoutMatch = header.match(/^(CHECKOUT DAY)\s*\((.+)\)$/);
  if (checkoutMatch) {
    const [, mainText, checkoutTextFromHeader] = checkoutMatch;
    return (
      <div className="flex flex-col">
        <span>{mainText}</span>
        {checkoutNoteClassName && (
          <span className={checkoutNoteClassName}>
            ({checkoutTextFromHeader})
          </span>
        )}
      </div>
    );
  }

  return header;
};
