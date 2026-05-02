/**
 * Booking & cancellation policies — plain data only (no React / JSX).
 * Rendered by `BookingPoliciesAccordion` on Rules & Policies.
 */

/** One paragraph block: plain string, or bold prefix + body in the same `<p>`. */
export type PolicyParagraphBlock =
  | string
  | { type: "inlineBold"; bold: string; text: string };

/**
 * List row: use `text` for a single block after the label (default).
 * Use `paragraphs` for multiple blocks; include `{ type: "inlineBold", bold, text }` when
 * the opening clause must be bold and flow into regular text in one paragraph.
 */
export type PolicyListItem = {
  label?: string;
  bold?: string;
  text?: string;
  paragraphs?: PolicyParagraphBlock[];
};

export type PolicyNode =
  | { type: "p"; text: string }
  | { type: "pItalic"; text: string }
  | { type: "subheading"; text: string }
  | { type: "ul"; items: PolicyListItem[] }
  | { type: "note"; text: string }
  | { type: "pWithLead"; lead: string; text: string }
  /** Each item is a `<p>`; `inlineBold` = bold lead + normal text in one paragraph. */
  | { type: "paragraphs"; items: PolicyParagraphBlock[] }
  /** Standalone bold line (e.g. callout title). */
  | { type: "bold"; text: string };

export type PolicyBody = PolicyNode[];

export interface PolicyFaqItem {
  question: string;
  body: PolicyBody;
}

export interface PolicyFaqCategoryData {
  id: string;
  title: string;
  items: PolicyFaqItem[];
}

export const bookingCancellationPoliciesRaw: PolicyFaqCategoryData = {
  id: "booking-cancellation-policies",
  title: "Booking & Cancellation Policies",
  items: [
    {
      question: "Overview & scope",
      body: [
        {
          type: "p",
          text: "To ensure we can provide every guest with a premier adventure experience, America's Outdoor Adventure Park operates as a high-demand, limited-inventory resort. Our booking and cancellation policies are designed to manage this inventory fairly for everyone.",
        },
      ],
    },
    {
      question: "1. Comprehensive Booking & Cancellation",
      body: [
        {
          type: "pItalic",
          text: "These policies apply uniformly to all Lodging (Cabins) and RV Site reservations. We operate a highly seasonal and demand-driven resort; therefore, our commitment to these timelines is absolute.",
        },
        { type: "subheading", text: "A. Payment & Automated Billing Schedule" },
        {
          type: "p",
          text: "To provide a seamless check-in experience, we utilize an automated billing system:",
        },
        {
          type: "ul",
          items: [
            {
              label: "Advance Bookings (30+ Days Out):",
              text: "To secure your chosen dates and remove the inventory from our public booking engine, a 25% non-refundable deposit is required at the moment of booking. This deposit serves as a commitment fee and is non-refundable under all circumstances.",
            },
            {
              label: "Short-Notice Bookings (Within 30 Days):",
              text: "Any reservation made 30 days or less before the arrival date requires 100% payment in full at the time of booking.",
            },
            {
              label: "Automatic Balance Collection:",
              text: "For advance bookings, our system will automatically charge the remaining 75% balance to the credit card on file exactly 30 days prior to your arrival. It is the guest's responsibility to ensure that valid payment methods are on file to prevent automatic cancellation of the reservation.",
            },
          ],
        },
        {
          type: "subheading",
          text: "B. Tiered Cancellation & Refund Protocol",
        },
        {
          type: "ul",
          items: [
            {
              label: "Standard Cancellation (30+ Days Notice):",
              text: "If you provide notice of cancellation 30 days or more before your scheduled arrival, you will receive a refund of any payments made above and beyond the initial 25% deposit. The 25% deposit is retained by the resort to cover administrative overhead and the opportunity cost of holding the unit.",
            },
            {
              label: "Late Cancellation (29 Days or Less Notice):",
              text: "Once the 30-day window has passed, all payments received are considered earned by the resort and are non-refundable.",
            },
            {
              label: 'The "Re-Rent" Recovery Program:',
              text: "We understand that emergencies happen. If you must cancel within the 29-day non-refundable window, we will immediately re-list your unit or site on our booking platform.",
            },
            {
              label: "Successful Re-Rental:",
              text: "If we are able to secure a new booking for your exact original dates, we will issue you a full refund of your payments, including the initial deposit, minus a $150 Administrative Cancellation Fee.",
            },
            {
              label: "Failure to Re-Rental:",
              text: "If the unit or site remains vacant for any portion of your original dates, no refund or credit will be issued.",
            },
            {
              label: "Reservation Transfers:",
              text: 'We allow guests to "gift" or sell their reservation to a third party to avoid forfeiture of funds. To complete a transfer, the original guest must contact management to update the manifest, and the new guest must provide their own credit card to be placed on file for the security deposit and future charges.',
            },
          ],
        },
        {
          type: "note",
          text: "Refunds are not issued for inclement weather, personal illness, or travel disruptions, unless the Resort declares a Force Majeure event.",
        },
      ],
    },
    {
      question: "2. On-Site Logistics & Financial Liability",
      body: [
        { type: "subheading", text: "A. Security Deposit & Damage Recovery" },
        {
          type: "ul",
          items: [
            {
              label: "The $500 Check-In Deposit:",
              text: 'A $500 security deposit is required for every reservation. This is not a "fee" but a temporary hold/charge processed at the time of check-in to ensure the unit and grounds are respected.',
            },
            {
              label: "Direct Billing for Damages:",
              text: "Upon checkout, our housekeeping and maintenance teams conduct a thorough inspection. If any damage, missing property, or evidence of smoking inside a unit is found, the guest will be billed directly for the total cost of restoration.",
            },
            {
              label: "Right to Autodraft & Legal Consent:",
              text: "Americas Outdoor Adventure Park reserves the express right to autodraft the credit card on file for any damages discovered.",
            },
            {
              label: "No Liability Cap:",
              text: "The $500 security deposit is a baseline; if the cost of repairs, specialized deep cleaning, or property replacement exceeds $500, the guest remains fully liable for the total balance.",
            },
            {
              label: "Authorization:",
              text: "By completing your booking, you grant us irrevocable authorization to process these charges to your card without the need for further signature or verbal consent.",
            },
          ],
        },
        {
          type: "subheading",
          text: "B. Damage Documentation & Transparency",
        },
        {
          type: "p",
          text: "Americas Outdoor Adventure Park maintains a strict policy of transparency regarding property maintenance and guest liability. To protect both the guest and the resort, we exercise the following rights:",
        },
        {
          type: "ul",
          items: [
            {
              label: "Right to Document:",
              text: "The resort reserves the right to perform comprehensive post-stay inspections of all cabins, lodging units, RV sites, and common area amenities utilized by the guest. We will thoroughly document any and all damages using high-resolution photography, video evidence, and written maintenance logs.",
            },
            {
              label: "Evidence Disclosure:",
              text: 'In the event that damages are discovered, we will provide the guest with a "Damage Assessment Report." This report will include the documented evidence of the damage alongside a detailed, line-item breakdown of the costs associated with the repair or replacement.',
            },
            {
              label: "Cost Accounting:",
              text: "All billed costs will include, but are not limited to, the market price of replacement parts, professional labor rates, and any expedited shipping or procurement fees required to return the unit or amenity to service for the next guest.",
            },
          ],
        },
        { type: "subheading", text: "C. Check-In/Check-Out & Extended Access" },
        {
          type: "ul",
          items: [
            {
              label: "Arrival (3:00 PM):",
              text: "We strive to have all units ready by 3:00 PM. Please do not attempt to access your unit before this time without prior approval.",
            },
            {
              label: "Departure (11:00 AM):",
              text: "To allow our cleaning crews sufficient time to sanitize units for incoming guests, checkout is strictly 11:00 AM.",
            },
            {
              label: "The Two-Hour Grace Period:",
              text: "We offer a complimentary 2-hour window for early arrivals or late departures, strictly subject to availability.",
            },
            {
              label: "Half-Day Rate & Limitations:",
              text: "Any arrival or departure that extends beyond the 2-hour window will trigger an automatic half-day rate charge.",
            },
            {
              label: "Amenity Access:",
              text: "Guests paying for half-day access are encouraged to use the pool, lounge area, and general grounds.",
            },
            {
              label: "Excursion Exclusion:",
              text: "To maintain the safety and timing of our professional fleet operations, half-day guests are not permitted to participate in guided rides, excursions, or racing clinics during their extended stay window.",
            },
          ],
        },
      ],
    },
    {
      question: "3. Polaris Fleet: Professional Equipment Standards",
      body: [
        {
          type: "p",
          text: "Americas Outdoor Adventure Park provides access to state-of-the-art Polaris off-road vehicles as a core part of your experience. These are high-performance machines, not toys, and must be treated with professional care.",
        },
        {
          type: "ul",
          items: [
            {
              label: "Mandatory Liability Cap:",
              text: 'Guests assume a financial liability of up to $1,500 per unit for any damage resulting from operation outside of "Normal Wear and Tear."',
            },
            {
              paragraphs: [
                {
                  type: "inlineBold",
                  bold: "High Risk Youth Driver Fee: Age 16-20 Years Old (NON-REFUNDABLE):",
                  text: "Because our standard insurance policy excludes drivers under the age of 21, a $500 Non-Refundable High-Risk Fee applies per cabin/group utilizing a minor driver. This fee is required at check-in and must be paid before the rider may drive — no exceptions.",
                },
                "This surcharge functions as a self-insurance mechanism. Without it, an uninsured minor driver would be personally liable for up to $30,000 in the event of an incident. By paying the High-Risk Surcharge, your group's liability exposure is significantly reduced — typically to $1,500 or the applicable deductible — while still allowing riders ages 16-20 to enjoy the full AOAP Racing Clinic experience. This fee is non-refundable under any circumstances. Guests must be at least 16 years old to operate a vehicle. All drivers must present a valid driver's license or learner's permit prior to participating.",
              ],
            },
            {
              label: "Structural Safety & Replacement Policy:",
              text: 'To ensure every guest is operating a machine with 100% structural integrity, we maintain a "Replacement over Repair" policy for safety-critical components.',
            },
            {
              label: "Roll Cages & Doors:",
              text: 'If a roll cage is dinged, bent, or compromised, or if a door frame is warped, we do not attempt to "straighten" or "weld" the part. We order a brand-new, factory-certified OEM replacement.',
            },
          ],
        },
        { type: "subheading", text: "Shop Fees & OEM Parts" },
        {
          type: "ul",
          items: [
            {
              label: "Expert Labor:",
              text: "All mechanical repairs necessitated by guest use are billed at a shop rate of $100 per hour. This includes diagnostic time and installation.",
            },
            {
              label: "Polaris Parts Program:",
              text: "To preserve our fleet warranty and guest safety, all parts must be purchased through the official Polaris Parts Program and Purchase Portal. Guests are billed at our associated cost for these genuine parts.",
            },
            {
              label: "Negligence & Roll-Overs:",
              text: "While we expect standard trail wear, 99% of roll-overs are a direct result of ignoring instructor guidelines or reckless operation. A single roll-over typically costs the resort $2,000 to $4,500 in parts, labor, and downtime. We strictly enforce our liability cap to mitigate these significant losses.",
            },
          ],
        },
      ],
    },
    {
      question: "4. Complimentary Amenities & Expedited Service",
      body: [
        {
          type: "p",
          text: "Our resort offers an industry-leading array of 100% complimentary amenities, including high-end RC cars, go-kart tracks, modern game consoles, and professional wood-carving tools. These items are provided to enhance your stay and represent a massive investment by the resort.",
        },
        {
          type: "pWithLead",
          lead: "Community Responsibility:",
          text: "If a guest breaks an RC car or a go-kart through negligence, it doesn't just cost money—it ruins the experience for every other family at the resort.",
        },
        {
          type: "pWithLead",
          lead: "Expedited Replacement Liability:",
          text: 'Because we refuse to let "Downtime" affect our guests, we do not wait for standard shipping or budget repairs.',
        },
        {
          type: "p",
          text: "If you break or mismanage a complimentary amenity, you will be billed for the full replacement cost of the item plus all expedited shipping fees (Overnight or Priority Courier) required to have a replacement on-site and operational immediately.",
        },
      ],
    },
    {
      question: "5. General Park Rules & Environmental Stewardship",
      body: [
        {
          type: "p",
          text: "We are pet lovers, but we must balance this with the safety of our livestock and the cleanliness of our units.",
        },
        { type: "subheading", text: "A. Safety & Liability" },
        {
          type: "ul",
          items: [
            {
              label: "Assumption of Risk:",
              text: "Americas Outdoor Adventure Park is a rugged, active environment. Guests acknowledge that staying here involves inherent risks related to terrain, weather, and machinery. The resort is not liable for personal injuries sustained on the property.",
            },
            {
              label: "DocuSign Requirement:",
              text: "No guest will be allowed on the property or in a vehicle without a completed Rental Agreement and Liability Waiver on file. This must be signed via DocuSign prior to arrival.",
            },
          ],
        },
        { type: "subheading", text: "B. Fire Safety & Local Ordinances" },
        {
          type: "ul",
          items: [
            {
              label: "Strict Fire Ban:",
              text: "Due to our location's susceptibility to wildfires and strict local ordinances, individual campfires at cabins or RV sites are strictly prohibited.",
            },
            {
              label: "The Communal Fire Experience:",
              text: "We provide a complimentary communal campfire with s'mores in designated safe zones. This fire is managed by resort staff who check daily fire-risk levels and wind speeds before lighting. This ensures a safe social experience for everyone without risking the safety of the park.",
            },
          ],
        },
        { type: "subheading", text: "C. Comprehensive Pet Policy" },
        {
          type: "ul",
          items: [
            {
              label: "The Pet Fee:",
              text: "A non-refundable $150 fee covers up to two (2) pets. A second $150 fee is required for a third or fourth pet.",
            },
            {
              label: "Physical Restrictions:",
              text: "Pets must be 60 pounds or under.",
            },
            {
              label: "Prohibited Aggressive Breeds:",
              text: "For the safety of our staff and other guests, the following breeds (including mixes) are strictly prohibited: Pit Bull Terriers, Staffordshire Terriers, Rottweilers, German Shepherds, Presa Canarios, Chow Chows, Doberman Pinschers, Akitas, Wolf-hybrids, Mastiffs, Cane Corsos, Great Danes, Alaskan Malamutes, and Siberian Huskies.",
            },
            {
              label: "Behavioral Clauses:",
              text: "Any pet demonstrating aggression, persistent barking, or threatening behavior will be required to leave the park immediately.",
            },
            {
              label: "Interior Damage:",
              text: "The pet fee covers standard cleaning. Guests are 100% liable for any damage to furniture, scratching of doors, or staining of carpets/flooring. Replacement costs will be autodrafted as per Section 2.",
            },
          ],
        },
        { type: "subheading", text: "D. Trash & Wildlife" },
        {
          type: "p",
          text: "To prevent attracting dangerous wildlife to guest areas, all sites and units must be kept free of trash. All refuse must be placed in our bear-proof or designated receptacles. Failure to maintain a clean site will result in an immediate forfeiture of the security deposit.",
        },
        { type: "subheading", text: "E. Smoking & Substance Policy" },
        {
          type: "ul",
          items: [
            {
              label: "No Smoking Policy:",
              text: "Smoking of any kind is strictly prohibited on all resort grounds. This includes cigarettes, cigars, vaping devices, and e-cigarettes. Evidence of smoking inside a cabin will result in an immediate forfeiture of the security deposit.",
            },
            {
              label: "Marijuana & Controlled Substances:",
              text: "The use, possession, or distribution of marijuana and any controlled substances is strictly prohibited on all areas of the property, regardless of state or local laws. Violation of this policy will result in immediate removal from the park without refund.",
            },
          ],
        },
      ],
    },
  ],
};

export const faqData = {
  question: "View Details",
  answer:
    " The High Risk Youth Driver Fee is a mandatory,  non-refundable charge for drivers aged 16-20. This fee covers additional insurance liabilities associated with younger drivers.",
};
