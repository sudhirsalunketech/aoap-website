"use client";
import FaqHero from "@/components/faqs/FaqHero";
import RulesPolicyBlock from "@/components/rules-policies/RulesPolicyBlock";
import Footer from "@/components/ui/Footer";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import React from "react";

const Page = () => {
  const isMobile = useMobile();

  return (
    <>
      <div>
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{
            text: "Book My Experience",
            bgColor: "",
            onClick: () => {
              window.open(
                "https://www.campspot.com/book/americas-outdoor-adventure-park",
                "_blank",
                "noopener,noreferrer"
              );
            },
          }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={true}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      <section className="relative">
        <Image
          className="w-screen"
          src="/images/rules-policies.png"
          width={1920}
          height={600}
          alt="FAQ Hero Background"
        />
        <FaqHero
          h1="Rules & Policies"
          h1Class="w-full"
          bgImage="/images/faq/faqs-bg.png"
          topEdgeImage="/images/faq/top-edge.png"
          bottomEdgeImage="/images/faq/bottom-edge.png"
        />
      </section>

      <section className="max-w-[900px] mx-auto px-6 py-16 text-[#333] leading-relaxed">
        <h2 className="text-center text-3xl font-semibold mb-12">
          Guidelines for a Safe & Enjoyable Experience
        </h2>

        {/* Dry & Wet Cabins */}
        <RulesPolicyBlock
          title="Dry and Wet Cabins"
          items={[
            {
              subtitle: "Amount due at booking/paid in full date:",
              para: "30 days or MORE from the date of arrival: 25% of full amount, as a deposit, is due at booking. Less than 30 days from the date of arrival: 100% of full amount due at booking If guest booked further out than 31 days, their remaining balance is due 30 days from the date of arrival.",
              points: [
                "50% of your total reservation amount is due at the time of reservation, as a deposit, to book lodging.",
                "Balance is due 30 days from the date of arrival for all reservations.",
                "If booking is placed sooner than 30 days before arrival, payment is due in full at the time of booking.",
              ],
            },
            {
              subtitle: "Cancellation Policy:",
              points: [
                "$10 service fee for one-time date changes within the same calendar year.",
                "If cabin is removed from the online calendar and refunded after 30 days: deposit is non-refundable.",
                "If cancellation is made fewer than 30 days from reservation stay date: payment will NOT be refunded.",
                "If reservation is transferable to a friend/family member, no fees apply.",
              ],
            },
            {
              subtitle: "Security Deposit:",
              points: [
                "A fully refundable security deposit charged when they arrive.",
                "Cabins left clean will receive a full refund.",
                "Amount retained may be used to pay costs related to cabin use or damage.",
              ],
            },
            {
              subtitle: "Rental Agreement:",
              points: [
                "Needs to be signed PRIOR to arrival (provided via our booking engine).",
              ],
            },
            {
              subtitle: "Nightly Minimum:",
              points: [
                "2-night minimum.",
                "3-night minimum during major holidays.",
                "Special event weekends may require a 3-night minimum (to be determined).",
              ],
            },
            {
              subtitle: "Check-in/check-out times:",
              points: [
                "3 pm check-in / 11 am check-out.",
                "VIP packages may be requested.",
              ],
            },
          ]}
        />

        {/* RV Sites */}
        <RulesPolicyBlock
          title="RV Sites"
          items={[
            {
              subtitle: "Amount due at booking/paid in full date:",
              points: [
                "4 day or less: reservation amount is due in full at time of reservation.",
                "5 days or more: 50% deposit; balance due 30 days prior to arrival.",
              ],
            },
            {
              subtitle: "Cancellation Policy:",
              points: [
                "If 30 days or more before arrival: refund minus $10 service fee.",
                "If fewer than 30 days: deposit becomes non-refundable.",
                "If transferred to another guest, no fees apply.",
              ],
            },
            {
              subtitle: "Security Deposit:",
              points: ["No security deposit required for RV sites."],
            },
            {
              subtitle: "Rental Agreement:",
              points: ["Needs to be signed PRIOR to arrival."],
            },
            {
              subtitle: "Nightly Minimum:",
              points: [
                "2-night minimum.",
                "3-night minimum during major holiday weekends.",
                "Certain special events may require a longer minimum.",
              ],
            },
            {
              subtitle: "Check-in/check-out times:",
              points: ["3 pm check-in / 11 am check-out."],
            },
          ]}
        />

        {/* Primitive Camp Sites */}
        <RulesPolicyBlock
          title="Primitive Camp Sites"
          items={[
            {
              subtitle: "Amount due at booking/paid in full date:",
              points: [
                "Full payment required at time of booking.",
                "If removed from the calendar and refunded before 30 days: deposit becomes non-refundable.",
              ],
            },
            {
              subtitle: "Cancellation Policy:",
              points: [
                "$10 service fee for changes.",
                "No refund under 30 days prior to reservation date.",
              ],
            },
            {
              subtitle: "Security Deposit:",
              points: ["N/A"],
            },
            {
              subtitle: "Rental Agreement:",
              points: ["Needs to be signed PRIOR to arrival."],
            },
            {
              subtitle: "Nightly Minimum:",
              points: ["2-night minimum."],
            },
            {
              subtitle: "Check-in/check-out times:",
              points: ["3 pm check-in / 11 am check-out."],
            },
          ]}
        />

        {/* Pets */}
      </section>
      <div className="mt-40">
        <Footer />
      </div>
    </>
  );
};

export default Page;
