export enum ItineraryCategory {
  ThrillSeekers = "thrill-seekers",
  Family = "family",
  Couples = "couples",
}

export enum ItineraryDuration {
  ThreeDay = "3-day",
  FiveDay = "5-day",
  SevenDay = "7-day",
}

export const ITINERARY_CATEGORIES = [
  ItineraryCategory.ThrillSeekers,
  ItineraryCategory.Family,
  ItineraryCategory.Couples,
] as const;

export const ITINERARY_DURATIONS = [
  ItineraryDuration.ThreeDay,
  ItineraryDuration.FiveDay,
  ItineraryDuration.SevenDay,
] as const;

export interface ItineraryDescription {
  text: string;
  list?: string[];
}

export interface ItineraryDayData {
  num: string;
  header: string;
  times: string[];
  descriptions: ItineraryDescription[];
  images: string[];
  checkoutNote?: string;
}

export interface Itinerary {
  title: string;
  days: ItineraryDayData[];
}

export type ItinerariesData = Record<
  ItineraryCategory,
  Record<ItineraryDuration, Itinerary>
>;
