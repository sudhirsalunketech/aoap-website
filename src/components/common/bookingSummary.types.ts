import { Policy, Unit } from "@/lib/api/catalogs";

export type BookingSummaryListing = {
  id: number;
  title: string;
  capacity: number;
  units?: Unit[];
  policy?: Policy;
};

export type BookingSummaryDeleteTarget = {
  id: string;
  label: string;
  isAddon?: boolean;
};

export type BookingSummaryProps = {
  checkIn?: string | null;
  checkOut?: string | null;
  nights?: number;
  guestCount?: number;
  /** Custom proceed handler. Use with `proceedOnSamePage` when not navigating away. */
  onProceedToPayment?: () => void | Promise<void>;
  /** When true, clears "Processing..." after `onProceedToPayment` (e.g. checkout tab switch). */
  proceedOnSamePage?: boolean;
  listings?: BookingSummaryListing[];
  showActions?: boolean;
  isMobile?: boolean;
  /** Renders sticky mobile bar only on mobile when the cart has items; otherwise returns null. */
  mobileSticky?: boolean;
  /** Mobile sticky bar: show Proceed to Payment / Pay Now CTA. */
  showMobileProceedButton?: boolean;
  /** Label for the mobile sticky CTA (defaults to "Proceed to Payment"). */
  mobileProceedButtonLabel?: string;
  /** Overrides default "Proceed to Payment" when `showActions` is true. */
  proceedButtonLabel?: string;
  /** Navigation target for proceed CTA (defaults to addons with current query). */
  proceedHref?: string;
  /** When true, proceed without requiring the remaining-guests checkbox (e.g. addons → checkout). */
  bypassRemainingGuestsCheck?: boolean;
  /** Disables proceed CTAs (e.g. checkout guest info still in edit mode). */
  proceedDisabled?: boolean;
};
