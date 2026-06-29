import { Policy, Unit } from "@/lib/api/catalogs";
import type { AddonItem } from "@/types/addon";
import type { CartItem } from "@/types/cart";
import { BookingData } from "@/types/bookNowPopup";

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

export type BookingSummaryContentProps = {
  loading: boolean;
  cartItems: CartItem[];
  remainingGuests: number;
  skipRemainingGuests: boolean;
  onSkipRemainingGuestsChange: (checked: boolean) => void;
  skipRemainingGuestsError: boolean;
  summarySubTotal: number;
  summaryTax: number;
  summaryTotal: number;
  showActions: boolean;
  showMobileProceedButton: boolean;
  isProceeding: boolean;
  proceedDisabled: boolean;
  resolvedProceedButtonLabel: string;
  mobileProceedButtonLabel: string;
  onProceedToPayment: () => void | Promise<void>;
  listings: BookingSummaryListing[];
  onEditAddon: (item: CartItem) => void;
  onDeleteTarget: (target: BookingSummaryDeleteTarget) => void;
  onRebookProduct: (
    listingMeta: BookingSummaryListing | undefined,
    firstItem: CartItem,
    productLines: CartItem[],
    bookingData: BookingData
  ) => void;
  deleteTarget: BookingSummaryDeleteTarget | null;
  onCloseDeleteModal: () => void;
  onConfirmDelete: () => void;
  checkIn?: string | null;
  checkOut?: string | null;
  editingAddonItem: CartItem | null;
  onEditingAddonOpenChange: (open: boolean) => void;
  editingAddonPopupAddon: AddonItem | null;
  isAddonEditSubmitting: boolean;
  onConfirmEditAddon: (payload: {
    addonId: number;
    quantity: number;
    date: string;
    guestsCount?: number;
  }) => Promise<void>;
};
