/**
 * Booking & cancellation policies — FAQ accordion content (long-form).
 * Used by FaqInteractiveSection via faqCategories.
 */
import type { FAQCategory } from "@/lib/constants/faq-data";
import React from "react";

/** Overrides globals `ul { list-style: none; padding: 0 }` so disc bullets render. */
const policyUlClass = "list-outside !list-disc !pl-5 space-y-2";

const gap =
  "space-y-3 text-left [&_ul]:mb-2 [&_ul]:list-outside [&_ul]:!list-disc [&_ul]:!pl-5 [&_ul]:space-y-1";

function block(...nodes: React.ReactNode[]) {
  return React.createElement("div", { className: gap }, ...nodes);
}

function para(...children: React.ReactNode[]) {
  return React.createElement(
    "p",
    { className: "leading-relaxed" },
    ...children
  );
}

function paraItalic(...children: React.ReactNode[]) {
  return React.createElement(
    "p",
    { className: "italic leading-relaxed text-[var(--gray-333)]" },
    ...children
  );
}

function subheading(text: string) {
  return React.createElement(
    "p",
    { className: "font-semibold text-black mt-3 first:mt-0" },
    text
  );
}

/**
 * Peach callout, orange left bar, italic orange text — use inside accordion answers when there is a note.
 */
export function bookingPolicyAccordionNote(text: string) {
  return React.createElement(
    "aside",
    {
      role: "note",
      className:
        "mt-4 rounded-r-lg border-l-[6px] border-[var(--brand-orange-200)] bg-[var(--light-orange-200)] px-4 py-3 text-sm font-normal italic leading-relaxed text-[var(--brand-orange-200)]",
    },
    React.createElement("strong", { className: "font-semibold" }, "Note: "),
    text
  );
}

export const bookingCancellationPoliciesCategory: FAQCategory = {
  id: "booking-cancellation-policies",
  title: "Booking & Cancellation Policies",
  items: [
    {
      question: "Overview & scope",
      answer: block(
        para(
          "To ensure we can provide every guest with a premier adventure experience, America's Outdoor Adventure Park operates as a high-demand, limited-inventory resort. Our booking and cancellation policies are designed to manage this inventory fairly for everyone."
        )
      ),
    },
    {
      question: "1. Comprehensive Booking & Cancellation",
      answer: block(
        paraItalic(
          "These policies apply uniformly to all Lodging (Cabins) and RV Site reservations. We operate a highly seasonal and demand-driven resort; therefore, our commitment to these timelines is absolute."
        ),
        subheading("A. Payment & Automated Billing Schedule"),
        para(
          "To provide a seamless check-in experience, we utilize an automated billing system:"
        ),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Advance Bookings (30+ Days Out): "
            ),
            "To secure your chosen dates and remove the inventory from our public booking engine, a 25% non-refundable deposit is required at the moment of booking. This deposit serves as a commitment fee and is non-refundable under all circumstances."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Short-Notice Bookings (Within 30 Days): "
            ),
            "Any reservation made 30 days or less before the arrival date requires 100% payment in full at the time of booking."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Automatic Balance Collection: "
            ),
            "For advance bookings, our system will automatically charge the remaining 75% balance to the credit card on file exactly 30 days prior to your arrival. It is the guest's responsibility to ensure that valid payment methods are on file to prevent automatic cancellation of the reservation."
          )
        ),
        subheading("B. Tiered Cancellation & Refund Protocol"),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Standard Cancellation (30+ Days Notice): "
            ),
            "If you provide notice of cancellation 30 days or more before your scheduled arrival, you will receive a refund of any payments made above and beyond the initial 25% deposit. The 25% deposit is retained by the resort to cover administrative overhead and the opportunity cost of holding the unit."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Late Cancellation (29 Days or Less Notice): "
            ),
            "Once the 30-day window has passed, all payments received are considered earned by the resort and are non-refundable."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              'The "Re-Rent" Recovery Program: '
            ),
            "We understand that emergencies happen. If you must cancel within the 29-day non-refundable window, we will immediately re-list your unit or site on our booking platform."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Successful Re-Rental: "),
            "If we are able to secure a new booking for your exact original dates, we will issue you a full refund of your payments, including the initial deposit, minus a $150 Administrative Cancellation Fee."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Failure to Re-Rental: "),
            "If the unit or site remains vacant for any portion of your original dates, no refund or credit will be issued."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Reservation Transfers: "),
            'We allow guests to "gift" or sell their reservation to a third party to avoid forfeiture of funds. To complete a transfer, the original guest must contact management to update the manifest, and the new guest must provide their own credit card to be placed on file for the security deposit and future charges.'
          )
        ),
        bookingPolicyAccordionNote(
          "Refunds are not issued for inclement weather, personal illness, or travel disruptions, unless the Resort declares a Force Majeure event."
        )
      ),
    },
    {
      question: "2. On-Site Logistics & Financial Liability",
      answer: block(
        subheading("A. Security Deposit & Damage Recovery"),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "The $500 Check-In Deposit: "),
            'A $500 security deposit is required for every reservation. This is not a "fee" but a temporary hold/charge processed at the time of check-in to ensure the unit and grounds are respected.'
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Direct Billing for Damages: "),
            "Upon checkout, our housekeeping and maintenance teams conduct a thorough inspection. If any damage, missing property, or evidence of smoking inside a unit is found, the guest will be billed directly for the total cost of restoration."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Right to Autodraft & Legal Consent: "
            ),
            "Americas Outdoor Adventure Park reserves the express right to autodraft the credit card on file for any damages discovered."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "No Liability Cap: "),
            "The $500 security deposit is a baseline; if the cost of repairs, specialized deep cleaning, or property replacement exceeds $500, the guest remains fully liable for the total balance."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Authorization: "),
            "By completing your booking, you grant us irrevocable authorization to process these charges to your card without the need for further signature or verbal consent."
          )
        ),
        subheading("B. Damage Documentation & Transparency"),
        para(
          "Americas Outdoor Adventure Park maintains a strict policy of transparency regarding property maintenance and guest liability. To protect both the guest and the resort, we exercise the following rights:"
        ),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Right to Document: "),
            "The resort reserves the right to perform comprehensive post-stay inspections of all cabins, lodging units, RV sites, and common area amenities utilized by the guest. We will thoroughly document any and all damages using high-resolution photography, video evidence, and written maintenance logs."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Evidence Disclosure: "),
            'In the event that damages are discovered, we will provide the guest with a "Damage Assessment Report." This report will include the documented evidence of the damage alongside a detailed, line-item breakdown of the costs associated with the repair or replacement.'
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Cost Accounting: "),
            "All billed costs will include, but are not limited to, the market price of replacement parts, professional labor rates, and any expedited shipping or procurement fees required to return the unit or amenity to service for the next guest."
          )
        ),
        subheading("C. Check-In/Check-Out & Extended Access"),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Arrival (3:00 PM): "),
            "We strive to have all units ready by 3:00 PM. Please do not attempt to access your unit before this time without prior approval."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Departure (11:00 AM): "),
            "To allow our cleaning crews sufficient time to sanitize units for incoming guests, checkout is strictly 11:00 AM."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "The Two-Hour Grace Period: "),
            "We offer a complimentary 2-hour window for early arrivals or late departures, strictly subject to availability."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Half-Day Rate & Limitations: "
            ),
            "Any arrival or departure that extends beyond the 2-hour window will trigger an automatic half-day rate charge."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Amenity Access: "),
            "Guests paying for half-day access are encouraged to use the pool, lounge area, and general grounds."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Excursion Exclusion: "),
            "To maintain the safety and timing of our professional fleet operations, half-day guests are not permitted to participate in guided rides, excursions, or racing clinics during their extended stay window."
          )
        )
      ),
    },
    {
      question: "3. Polaris Fleet: Professional Equipment Standards",
      answer: block(
        para(
          "Americas Outdoor Adventure Park provides access to state-of-the-art Polaris off-road vehicles as a core part of your experience. These are high-performance machines, not toys, and must be treated with professional care."
        ),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Mandatory Liability Cap: "),
            'Guests assume a financial liability of up to $1,500 per unit for any damage resulting from operation outside of "Normal Wear and Tear."'
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Structural Safety & Replacement Policy: "
            ),
            'To ensure every guest is operating a machine with 100% structural integrity, we maintain a "Replacement over Repair" policy for safety-critical components.'
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Roll Cages & Doors: "),
            'If a roll cage is dinged, bent, or compromised, or if a door frame is warped, we do not attempt to "straighten" or "weld" the part. We order a brand-new, factory-certified OEM replacement.'
          )
        ),
        subheading("Shop Fees & OEM Parts"),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Expert Labor: "),
            "All mechanical repairs necessitated by guest use are billed at a shop rate of $100 per hour. This includes diagnostic time and installation."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Polaris Parts Program: "),
            "To preserve our fleet warranty and guest safety, all parts must be purchased through the official Polaris Parts Program and Purchase Portal. Guests are billed at our associated cost for these genuine parts."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Negligence & Roll-Overs: "),
            "While we expect standard trail wear, 99% of roll-overs are a direct result of ignoring instructor guidelines or reckless operation. A single roll-over typically costs the resort $2,000 to $4,500 in parts, labor, and downtime. We strictly enforce our liability cap to mitigate these significant losses."
          )
        )
      ),
    },
    {
      question: "4. Complimentary Amenities & Expedited Service",
      answer: block(
        para(
          "Our resort offers an industry-leading array of 100% complimentary amenities, including high-end RC cars, go-kart tracks, modern game consoles, and professional wood-carving tools. These items are provided to enhance your stay and represent a massive investment by the resort."
        ),
        para(
          React.createElement("strong", null, "Community Responsibility: "),
          "If a guest breaks an RC car or a go-kart through negligence, it doesn't just cost money—it ruins the experience for every other family at the resort."
        ),
        para(
          React.createElement(
            "strong",
            null,
            "Expedited Replacement Liability: "
          ),
          'Because we refuse to let "Downtime" affect our guests, we do not wait for standard shipping or budget repairs.'
        ),
        para(
          "If you break or mismanage a complimentary amenity, you will be billed for the full replacement cost of the item plus all expedited shipping fees (Overnight or Priority Courier) required to have a replacement on-site and operational immediately."
        )
      ),
    },
    {
      question: "5. General Park Rules & Environmental Stewardship",
      answer: block(
        para(
          "We are pet lovers, but we must balance this with the safety of our livestock and the cleanliness of our units."
        ),
        subheading("A. Safety & Liability"),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Assumption of Risk: "),
            "Americas Outdoor Adventure Park is a rugged, active environment. Guests acknowledge that staying here involves inherent risks related to terrain, weather, and machinery. The resort is not liable for personal injuries sustained on the property."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "DocuSign Requirement: "),
            "No guest will be allowed on the property or in a vehicle without a completed Rental Agreement and Liability Waiver on file. This must be signed via DocuSign prior to arrival."
          )
        ),
        subheading("B. Fire Safety & Local Ordinances"),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Strict Fire Ban: "),
            "Due to our location's susceptibility to wildfires and strict local ordinances, individual campfires at cabins or RV sites are strictly prohibited."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "The Communal Fire Experience: "
            ),
            "We provide a complimentary communal campfire with s'mores in designated safe zones. This fire is managed by resort staff who check daily fire-risk levels and wind speeds before lighting. This ensures a safe social experience for everyone without risking the safety of the park."
          )
        ),
        subheading("C. Comprehensive Pet Policy"),
        React.createElement(
          "ul",
          { className: policyUlClass },
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "The Pet Fee: "),
            "A non-refundable $150 fee covers up to two (2) pets. A second $150 fee is required for a third or fourth pet."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Physical Restrictions: "),
            "Pets must be 60 pounds or under."
          ),
          React.createElement(
            "li",
            null,
            React.createElement(
              "strong",
              null,
              "Prohibited Aggressive Breeds: "
            ),
            "For the safety of our staff and other guests, the following breeds (including mixes) are strictly prohibited: Pit Bull Terriers, Staffordshire Terriers, Rottweilers, German Shepherds, Presa Canarios, Chow Chows, Doberman Pinschers, Akitas, Wolf-hybrids, Mastiffs, Cane Corsos, Great Danes, Alaskan Malamutes, and Siberian Huskies."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Behavioral Clauses: "),
            "Any pet demonstrating aggression, persistent barking, or threatening behavior will be required to leave the park immediately."
          ),
          React.createElement(
            "li",
            null,
            React.createElement("strong", null, "Interior Damage: "),
            "The pet fee covers standard cleaning. Guests are 100% liable for any damage to furniture, scratching of doors, or staining of carpets/flooring. Replacement costs will be autodrafted as per Section 2."
          )
        ),
        subheading("D. Trash & Wildlife"),
        para(
          "To prevent attracting dangerous wildlife to guest areas, all sites and units must be kept free of trash. All refuse must be placed in our bear-proof or designated receptacles. Failure to maintain a clean site will result in an immediate forfeiture of the security deposit."
        )
      ),
    },
  ],
};

/** Shown above the accordion on Rules & Policies (first FAQ item body). */
export const bookingCancellationPoliciesIntro =
  bookingCancellationPoliciesCategory.items[0].answer;

/** Numbered policy sections 1–5 for the accordion (excludes overview). */
export const bookingCancellationPoliciesAccordionItems =
  bookingCancellationPoliciesCategory.items.slice(1);
