/**
 * Guest-facing reservation cancellation & refund copy for Rules & Policies.
 */

export interface CancellationPolicySection {
  title: string;
  lead?: string;
  bullets?: readonly string[];
  /** Body lines as plain paragraphs (Figma: same 14px / 150% as intro, not a list) */
  paragraphs?: readonly string[];
  /** Renders as <strong> + text (e.g. "Requirements:") */
  closingBoldPrefix?: string;
  closingText?: string;
}

export interface CancellationPolicyData {
  bannerTitle: string;
  intro: string;
  sections: readonly CancellationPolicySection[];
}

export const cancellationPolicyData: CancellationPolicyData = {
  bannerTitle: "Cancellation Policy",
  intro:
    "We understand that plans can change unexpectedly. However, because our cabins are often booked months in advance, late cancellations significantly impact our ability to re-book the space. Please review our tiered refund policy below.",
  sections: [
    {
      title: "1. Cancellations Made 30 Days or More Prior to Arrival",
      lead: "If you cancel your reservation 30 days or more before your scheduled check-in date, you are eligible for a partial refund:",
      bullets: [
        "Refund Amount: You will receive a refund of 75% of the total booking cost.",
        "Non-Refundable Deposit: The initial 25% deposit is retained as a processing and holding fee and is non-refundable under any circumstances.",
        "Full Payments: If you paid your reservation in full at the time of booking, the same 75% refund rule applies.",
      ],
    },
    {
      title: "2. Cancellations Made 29 Days or Less Prior to Arrival",
      lead: 'Cancellations made within this 29-day window are considered non-refundable, and all payments currently on file will be forfeited. However, we offer a "Re-Rent Recovery" option.',
      bullets: [
        "Inventory Re-entry: Upon your cancellation, we will immediately release the cabin back into our active booking calendar for those specific dates.",
        "The Re-Rent Refund: IF we are successful in re-renting the cabin for your entire original stay, we will issue you a full refund of your payments, minus a $50 administrative cancellation fee.",
        "The Risk: If the cabin remains unbooked for your dates, no refund will be issued. We highly recommend purchasing travel insurance to protect your investment for late-notice emergencies.",
      ],
    },
    {
      title: "3. Reservation Transfers",
      lead: "If you are unable to keep your reservation but would like to avoid forfeiture of funds, your stay is fully transferable.",
      bullets: [
        "You may transfer your booking to a friend, family member, or colleague.",
      ],
      closingBoldPrefix: "",
      closingText:
        "Requirements: To complete a transfer, the original guest must contact us to update the reservation information. The new guest must provide a valid credit card to be placed on file for the booking. Once the new information is verified, the original guest's liability is released.",
    },
  ],
};
