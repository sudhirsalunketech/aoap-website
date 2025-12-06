"use client";
import HeroHeader from "@/components/common/HeroHeader";

import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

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
      {
        heading: "Cancellation Policy:",
        lines: [
          "CxL 30 days or more from the date of arrival full refund of initial 25% deposit.",
          "If 29 days or less from the date of arrival then the cabin is put back into inventory and if it rents for their dates then the guest receives a full refund MINUS $50 CANCELLATION FEE.",
          "If it does not re-rent then the full amount is forfeited. Reservation is transferrable however, if the reservation information is updated and a new card is put on file (to a friend or family member).",
        ],
      },
      {
        heading: "Security Deposit:",
        lines: [
          "$200 wet / $100 dry refundable security deposit charged when they pay in full. Upon check out if all is well then the full amount is refunded. We may be able to just do a credit card hold for the security deposit if our system is set up for that.",
        ],
      },
      {
        heading: "Rental Agreement:",
        lines: [
          "Needs to be signed PRIOR to arrival (hopefully via our booking engine and some type of DocuSign).",
        ],
      },
      {
        heading: "Nightly Minimum:",
        lines: [
          "2 night minimum.",
          "3 nights minimum for major holidays (Memorial Day, July 4th depending on where it falls in the week, Labor Day and Thanksgiving weekend). Certain special events should also have a 3 night minimum but that needs to be determined.",
          "Ability for staff to override the system to do 1 night rentals when appropriate.",
        ],
      },
      {
        heading: "Check in/check out times:",
        lines: [
          "3 pm check in / 11 am check out",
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
        lines: [
          "CxL 14 days or more from the date of arrival full refund of initial 25% deposit.",
          "If 13 days or less from the date of arrival then the site is put back into inventory and if it rents for their dates then the guest receives a full refund. No cancellation fee.",
          "If it does not re-rent then 75% is refundable (we keep their initial 25% deposit). Reservation is transferable however, if the reservation information is updated and a new card is put on file (to a friend or family member).",
        ],
      },
      {
        heading: "Security Deposit:",
        lines: [
          "$50 refundable security deposit charged when they pay in full. Upon check out if all is well (site is left free of trash, no damage to pedestal for hook ups) then full amount is refunded.",
        ],
      },
      {
        heading: "Rental Agreement:",
        lines: [
          "Needs to be signed PRIOR to arrival (hopefully via our booking engine).",
        ],
      },
      {
        heading: "Nightly Minimum:",
        lines: [
          "2 night minimum",
          "3 nights minimum for major holidays as described previously. Certain special events will require 3 night rental to be determined.",
          "Ability for staff to override the system to do 1 night rentals when appropriate.",
        ],
      },
      {
        heading: "Check in/check out times:",
        lines: [
          "3 pm check in / 11 am check out",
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
      { heading: "Cancellation Policy:", lines: ["Can cancel at any time."] },
      { heading: "Security Deposit:", lines: ["N/A"] },
      {
        heading: "Rental Agreement:",
        lines: [
          "Needs to be signed PRIOR to arrival (hopefully via our booking engine).",
        ],
      },
      { heading: "Nightly Minimum:", lines: ["No nightly minimum"] },
      {
        heading: "Check in/check out times:",
        lines: ["3 pm check in / 11 am check out"],
      },
    ],
  },
  {
    title: "Pets",
    blocks: [
      {
        heading: "Note",
        lines: [
          "We do want to designate SOME cabins as pet friendly. We can discuss this at a later date as this will require an additional pet deposit and pet agreement, cabins have no carpet, etc. No nightly pet “fee.”",
        ],
      },
    ],
  },
];

export default function Policies() {
  return (
    <div className="w-full bg-white py-16">
        <HeroHeader/>
      <div className="max-w-[820px] mx-auto bg-white">
        {/* PAGE TITLE */}
        <div className="py-10 text-center">
          <h2 className="text-[20px] font-semibold text-[#333]">
            Guidelines for a Safe & Enjoyable Experience
          </h2>
        </div>

        {/* SECTIONS */}
        {sections.map((section, index) => (
          <div key={index} className="mb-12">
            {/* SECTION BAR */}
            <div className="bg-[#FFF3E6] rounded-sm py-2 text-center text-[#F7931E] text-[14px] font-semibold mb-6">
              {section.title}
            </div>

            {/* CONTENT */}
            <div className="space-y-5 text-[12px] leading-[1.7] text-[#555] px-4">
              {section.blocks.map((block, i) => (
                <div key={i}>
                  <p className="font-semibold text-[#000] text-[13px] mb-1">
                    {block.heading}
                  </p>
                  <div className="space-y-1">
                    {block.lines.map((line, j) => (
                      <p key={j}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="mt-24">
        <ScenicFooterBlock />
      </div>
    </div>
  );
}
