import BookingPoliciesAccordion from "@/components/booking-policies/BookingPoliciesAccordion";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { Suspense } from "react";
import Backup from "./backup";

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
            Guidelines for a Safe & Enjoyable Experience at America&apos;s
            Outdoor Adventure Park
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
          <BookingPoliciesAccordion />

          {/* old data removed for now */}
          {/* <Backup /> */}
        </div>
        <ScenicFooterBlock />
      </div>
    </Suspense>
  );
}
