"use client";

import CTAButton from "@/components/ui/CTAButton";
import { COLORS } from "@/constants/colors";
import { useMobile } from "@/hooks/useMobile";
import { Clock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import styles from "../../../styles/scss/parkHours.module.scss";

/**
 * SEO Metadata (App Router)
 */
export const metadata: Metadata = {
  title: "Park Hours & Amenity Timings | AOAP Adventure Park",
  description:
    "Check official park hours, pool timings, restaurant hours, RC rentals and private cabanas at AOAP Adventure Park. Plan your visit with up-to-date schedules.",
  alternates: {
    canonical: "https://www.aoap.com/park-hours",
  },
};

export default function ParkHours() {
  const isMobile = useMobile();

  return (
    <main
      className={`${styles.container} max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:p-8 flex flex-col lg:flex-row gap-4 md:gap-10`}
    >
      {/* PRIMARY CONTENT */}
      <article className={`${styles.leftColumn} w-full -mt-10`}>
        <section className="mb-10 lg:mb-12">
          <h1 className="text-xl sm:text-2xl font-semibold mb-3 flex items-center gap-2">
            <Image
              src={"/images/forward-arrow-icon-2.png"}
              alt={"forward arrow"}
              width={14}
              height={14}
            />{" "}
            Park Hours
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
            Our core operating hours vary seasonally to ensure the best
            experience for our guests. If you&apos;re planning a visit,
            here&apos;s when gates open and the adventure begins.
          </p>
        </section>

        {/* Park Hours Section */}
        <section aria-labelledby="park-hours-heading" className="mb-10">
          <div className="space-y-3">
            <div
              className={`${styles.labelBg} inline-flex items-center gap-2 font-bold text-sm sm:text-base w-full md:w-[50%]`}
            >
              <Clock size={18} aria-hidden="true" /> General Park Hours
            </div>

            <ul
              className={`list-disc list-inside space-y-1 pl-6 sm:pl-4 text-sm font-medium ${styles.listStyle}`}
            >
              <li>Monday &#8209; Thursday: 9 AM &#8209; 6 PM</li>
              <li>Friday &#8209; Sunday: 8 AM &#8209; 8 PM</li>
            </ul>
          </div>
        </section>
        <div className="my-10">
          <Image
            src={"/images/orange-line.png"}
            alt={"orange line png"}
            width={100}
            height={100}
            className="md:hidden w-full h-1"
          />
        </div>
        {/* Amenity Hours Section */}
        <section aria-labelledby="amenity-hours-heading">
          <h2
            id="amenity-hours-heading"
            className="text-xl sm:text-2xl font-semibold mb-3 flex items-center gap-2"
          >
            <Image
              src={"/images/forward-arrow-icon-2.png"}
              alt={"forward arrow"}
              width={14}
              height={14}
            />{" "}
            Amenity Hours
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mb-6">
            Each attraction operates on its own schedule. Here&apos;s when your
            favorite amenities are available.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 lg:gap-x-12 gap-y-8">
            <section>
              <h3 className="sr-only">Pool Complex Hours</h3>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-3 text-sm sm:text-base`}
              >
                <Clock size={18} aria-hidden="true" /> Pool Complex
              </div>
              <ul
                className={`list-disc list-inside text-sm space-y-1 pl-6 px-10  ${styles.listStyle}`}
              >
                <li>8 AM &#8209; 10 PM (Daily)</li>
                <li>Lifeguards on duty during active swim hours.</li>
              </ul>
            </section>

            <section>
              <h3 className="sr-only">Restaurant Hours</h3>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-3 text-sm sm:text-base`}
              >
                <Clock size={18} aria-hidden="true" /> Restaurant
              </div>
              <ul className={`text-sm space-y-1 pl-6  ${styles.listStyle}`}>
                <li>Breakfast: 7 AM &#8209; 10 AM</li>
                <li>Lunch: 12 PM &#8209; 3 PM</li>
                <li>Dinner: 5 PM &#8209; 9 PM</li>
              </ul>
            </section>

            <section>
              <h3 className="sr-only">RC Rentals Hours</h3>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-3 text-sm sm:text-base`}
              >
                <Clock size={18} aria-hidden="true" /> RC Rentals
              </div>
              <ul
                className={`list-disc list-inside text-sm pl-6  ${styles.listStyle}`}
              >
                <li>10 AM &#8209; 6 PM</li>
              </ul>
            </section>

            <section>
              <h3 className="sr-only">Private Cabana Hours</h3>
              <div
                className={`${styles.labelBg} flex items-center gap-2 font-bold mb-3 text-sm sm:text-base`}
              >
                <Clock size={18} aria-hidden="true" /> Private Cabanas
              </div>
              <ul
                className={`list-disc list-inside text-sm pl-6 ${styles.listStyle}`}
              >
                <li>9 AM &#8209; 7 PM</li>
              </ul>
            </section>
          </div>
        </section>
      </article>

      <div className="block md:hidden">
        <Image
          src={"/images/orange-line.png"}
          alt={"orange line png"}
          width={100}
          height={100}
          className="md:hidden w-full h-1"
        />{" "}
      </div>
      {/* SIDEBAR / SUPPORTING CONTENT */}
      <div
        className={`${styles.rightColumn} ${styles.blackText} w-full lg:max-w-sm px-4 md:px-0 flex flex-col gap-4`}
        aria-labelledby="visit-tips-heading"
      >
        <section className={`semibold ${styles.blackText}`}>
          <h2 className="font-['Syne'] text-xl md:text-2xl mb-2">
            Know Before You Go
          </h2>

          <p className="font-['Poppins'] text-sm md:text-base mb-3">
            A few helpful reminders to make your visit seamless:
          </p>

          <ul
            className={`pl-6 font-['Poppins'] text-sm md:text-base space-y-2 mb-6  ${styles.listStyle}`}
          >
            <li>
              Hours may vary due to weather, maintenance, or private events.
            </li>
            <li>
              Guided experiences have limited capacity — book early when
              possible.
            </li>
            <li>
              Amenities may operate on reduced schedules during off-season.
            </li>
            <li>
              For last-minute updates, feel free to contact guest services.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-['Syne'] text-xl md:text-2xl mb-2">
            Ready to Plan Your Visit?
          </h2>

          <p className="font-['Poppins'] text-sm md:text-base mb-5">
            Your adventure begins the moment you arrive. Explore packages, book
            your stay, or dive deeper into the experiences waiting for you at
            AOAP.
          </p>

          <nav className="flex justify-center lg:justify-start">
            <CTAButton
              text="Book My Experience"
              isMobile={isMobile}
              onClick={() => {
                window.open(
                  "https://www.campspot.com/book/americas-outdoor-adventure-park",
                  "_blank",
                  "noreferrer"
                );
              }}
            />
          </nav>
        </section>
      </div>
    </main>
  );
}
