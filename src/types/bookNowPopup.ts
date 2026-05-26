import type { Unit } from "@/lib/api/catalogs";
import type { ReactNode } from "react";

export type BookNowPopupProps = {
  children: ReactNode;
  title: string;
  maxGuests: number;
  units: Unit[];
  locationName: string;
  productId?: string;
  /** Listing policy: pets only allowed when true (defaults true if unknown). */
  petsAllowed?: boolean;
  onBook?: (bookingData: BookingData) => void | Promise<void>;
};

export type BookingData = {
  adults: number;
  children: number;
  pets: number;
  unitId: string | null;
  cabinBookings?: Array<{
    unitId: string;
    adults: number;
    children: number;
    pets: number;
  }>;
};

export type CabinBookingRow = {
  unitId: string;
  unitCode: string;
  adults: number;
  children: number;
  pets: number;
  booked?: boolean;
};

export type TotalsAcrossCabins = {
  adults: number;
  children: number;
  pets: number;
};

export type CartGuestPetTotals = {
  existingCartGuests: number;
  existingCartPets: number;
  existingCartAdults: number;
  existingCartChildren: number;
};

export type GuestCounterReasonCtx = {
  maxGuests: number;
  searchPartyActive: boolean;
  widgetAdults: number;
  widgetChildren: number;
  widgetPets: number;
  /** Adults + children from booking bar (excludes pets). */
  widgetTotal: number;
  petsAllowed: boolean;
  petsFromSearch: boolean;
};
