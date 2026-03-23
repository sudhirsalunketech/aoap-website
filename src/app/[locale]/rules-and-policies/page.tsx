import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import {
  bookingCancellationPoliciesAccordionItems,
  bookingCancellationPoliciesCategory,
  bookingCancellationPoliciesIntro,
} from "@/lib/constants/booking-cancellation-policies-accordion-data";
import { Suspense } from "react";

const sections = [
  {
    title: "Dry and Wet Cabins",
    blocks: [
      {
        heading: "Amount due at booking/paid in full date:",
        lines: [
          "30 days or MORE from the date of arrival: 25% of full amount, as a deposit, is due at booking. Less than 30 days from the date of arrival: 100% of full amount due at booking. If guest booked further out than 30 days, their remaining balance is due 30 days from the date of arrival.",
        ],
      },
      /* Cancellation Policy — hidden for now (covered by top-of-page policy)
      {
        heading: "Cancellation Policy:",
        showBullet: true,
        lines: [
          "CxL 30 days or more from the date of arrival full refund of initial 25% deposit.",
          "If 29 days or less from the date of arrival then the cabin is put back into inventory and if it rents for their dates then the guest receives a full refund MINUS $50 CANCELLATION FEE.",
          "If it does not re-rent then the full amount is forfeited. Reservation is transferrable however, if the reservation information is updated and a new card is put on file (to a friend or family member).",
        ],
      },
      */
      {
        heading: "Security Deposit:",
        showBullet: true,
        lines: [
          "$200 wet / $100 dry refundable security deposit charged when they pay in full. Upon check out if all is well then the full amount is refunded. We may be able to just do a credit card hold for the security deposit if our system is set up for that.",
        ],
      },
      {
        heading: "Rental Agreement:",
        showBullet: true,
        lines: [
          "Needs to be signed PRIOR to arrival (hopefully via our booking engine and some type of DocuSign).",
        ],
      },
      {
        heading: "Nightly Minimum:",
        showBullet: true,
        lines: [
          "2 night minimum.",
          "3 nights minimum for major holidays (Memorial Day, July 4th depending on where it falls in the week, Labor Day and Thanksgiving weekend).\nCertain special events should also have a 3 night minimum but that needs to be determined.",
          "Ability for staff to override the system to do 1 night rentals when appropriate.",
        ],
      },
      {
        heading: "Check in/check out times:",
        showBullet: true,
        lines: [
          "Check-in is at 3:00 PM and check-out is at 11:00 AM.",
          "VIP packages, etc. can be adjusted. There needs to be a way in the booking system to flag/mark VIPs, package guests, etc.",
        ],
      },
    ],
  },
  {
    title: "RV Sites",
    blocks: [
      {
        heading: "Amount due at booking/paid in full date:",
        lines: [
          "14 days or MORE from the date of arrival: 25% of full amount, as a deposit, is due at booking. 13 or less days from the date of arrival: 100% of full amount due at booking. If guest booked further out than 15 days, their remaining balance is due 14 days from the date of arrival.",
        ],
      },
      {
        heading: "Cancellation Policy:",
        showBullet: true,
        lines: [
          "CxL 14 days or more from the date of arrival full refund of initial 25% deposit.",
          "If 13 days or less from the date of arrival then the site is put back into inventory and if it rents for their dates then the guest receives a full refund. No cancellation fee.",
          "If it does not re-rent then 75% is refundable (we keep their initial 25% deposit). Reservation is transferable however, if the reservation information is updated and a new card is put on file (to a friend or family member).",
        ],
      },
      {
        heading: "Security Deposit:",
        showBullet: true,
        lines: [
          "$50 refundable security deposit charged when they pay in full. Upon check out if all is well (site is left free of trash, no damage to pedestal for hook ups) then full amount is refunded.",
        ],
      },
      {
        heading: "Rental Agreement:",
        showBullet: true,
        lines: [
          "Needs to be signed PRIOR to arrival (hopefully via our booking engine).",
        ],
      },
      {
        heading: "Nightly Minimum:",
        showBullet: true,
        lines: [
          "2 night minimum",
          "3 nights minimum for major holidays as described previously. Certain special events will require 3 night rental to be determined.",
          "Ability for staff to override the system to do 1 night rentals when appropriate.",
        ],
      },
      {
        heading: "Check in/check out times:",
        showBullet: true,
        lines: [
          "Check-in is at 3:00 PM and check-out is at 11:00 AM.",
          "VIP packages, etc. can be adjusted. There needs to be a way in the booking system to flag/mark VIPs, package guests, etc.",
        ],
      },
    ],
  },
  {
    title: "Primitive Camp Sites",
    blocks: [
      {
        heading: "Amount due at booking/paid in full date:",
        lines: [
          "14 days or MORE from the date of arrival: 25% of full amount, as a deposit, is due at booking. Less than 14 days from the date of arrival: 100% of full amount due at booking. If booked further out than 14 days, then payment in full is due 14 days from the date of arrival.",
        ],
      },
      /* Cancellation Policy — hidden for now (covered by top-of-page policy)
      {
        heading: "Cancellation Policy:",
        showBullet: true,
        lines: ["Can cancel at any time."],
      },
      */
      { heading: "Security Deposit:", showBullet: true, lines: ["N/A"] },
      {
        heading: "Rental Agreement:",
        showBullet: true,
        lines: [
          "Needs to be signed PRIOR to arrival (hopefully via our booking engine).",
        ],
      },
      {
        heading: "Nightly Minimum:",
        showBullet: true,
        lines: ["No nightly minimum"],
      },
      {
        heading: "Check in/check out times:",
        showBullet: true,
        lines: ["Check-in is at 3:00 PM and check-out is at 11:00 AM."],
      },
    ],
  },
  {
    title: "Pets",
    blocks: [
      {
        heading: "Note:",
        lines: [
          "We do want to designate SOME cabins as pet friendly. We can discuss this at a later date as this will require an additional pet deposit and pet agreement, cabins have no carpet, etc. No nightly pet “fee.”",
        ],
      },
    ],
  },
];

export default function Policies() {
  return (
    <Suspense>
      <div className="w-full bg-[var(--white)]">
        <HeroHeaderV2
          bgImage="/images/map/park-map.jpg"
          vectorText="Rules & Policies"
        />

        <div className="mx-auto max-w-5xl bg-[var(--white)] px-4 py-20">
          <h2 className="mb-16 text-center font-syne text-2xl font-semibold text-[var(--brand-black)] sm:text-4xl">
            Guidelines for a Safe & Enjoyable Experience at Americas Outdoor
            Adventure Park
          </h2>
          <div>
            <p className="py-4 mt-3">
              Welcome to America&apos;s Outdoor Adventure Park. We are dedicated
              to providing a premier off-road and outdoor adventure experience.
              Because our resort operates in a rugged environment with
              high-performance machinery and specialized amenities, we have
              established these comprehensive guidelines. These policies are
              designed to protect the safety of our guests, the integrity of our
              equipment, and the serenity of our natural landscape.
            </p>
            <p>
              By completing a reservation and submitting payment, you formally
              acknowledge that you have read, understood, and agreed to adhere
              to every policy outlined in this document.
            </p>
          </div>
          <section
            className="mt-10"
            aria-labelledby="booking-cancellation-policies-heading"
          >
            <p
              id="booking-cancellation-policies-heading"
              className="rounded-xl bg-[var(--light-orange-100)] px-4 py-4 text-center font-poppins text-xl font-bold text-[var(--brand-orange-200)] shadow-sm sm:text-2xl"
            >
              {bookingCancellationPoliciesCategory.title}
            </p>
            <div className="mt-4 flex flex-col gap-5">
              <div className="font-poppins text-sm leading-relaxed text-[var(--gray-333)]">
                {bookingCancellationPoliciesIntro}
              </div>
              <AccordionFAQ
                items={bookingCancellationPoliciesAccordionItems}
                showHelpIcon={false}
              />
            </div>
          </section>

          {sections.map((section, index) => (
            <div key={index} className="mt-8 mb-16">
              <div className="mb-8 rounded-lg bg-[#FFF5EA] py-3 px-4 text-center text-2xl font-bold text-[#E48109] shadow-sm">
                {section.title}
              </div>

              <div className="flex flex-col gap-6 px-2 text-base leading-[1.8] text-justify text-[#333333]">
                {" "}
                {section.blocks.map((block, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    {" "}
                    <p className="font-bold text-[#000000] text-lg">
                      {" "}
                      {block.heading}
                    </p>
                    {block.lines.length === 1 && !block.showBullet ? (
                      <p className="whitespace-pre-line text-sm text-[#333333]">
                        {block.lines[0]}
                      </p>
                    ) : (
                      <ul className="list-none flex flex-col gap-1.5">
                        {" "}
                        {block.lines.map((line, j) => (
                          <li
                            key={j}
                            className="relative whitespace-pre-line pl-4 text-sm before:absolute before:left-0 before:top-0 before:font-bold before:text-[#333333] before:content-['•']"
                          >
                            {line.includes("MINUS $50 CANCELLATION FEE.") ||
                            line.includes("if it rents for their dates") ? (
                              <>
                                {line
                                  .split(
                                    /(MINUS \$50 CANCELLATION FEE\.|if it rents for their dates)/
                                  )
                                  .map((part, i) =>
                                    part === "MINUS $50 CANCELLATION FEE." ||
                                    part === "if it rents for their dates" ? (
                                      <span key={i} className="font-bold">
                                        {part}
                                      </span>
                                    ) : (
                                      part
                                    )
                                  )}
                              </>
                            ) : (
                              line
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <ScenicFooterBlock />
      </div>
    </Suspense>
  );
}
