import { COLORS } from "@/constants/colors";
import Styles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React from "react";
import OfferActivityCard from "./OfferActivityCard";

const CopyIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="5"
      y="5"
      width="9"
      height="9"
      rx="1.5"
      stroke={COLORS.brandBlack}
      strokeWidth="1.2"
    />
    <path
      d="M11 3H3.5A1.5 1.5 0 0 0 2 4.5V11"
      stroke={COLORS.brandBlack}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const AMENITY_CARDS = [
  {
    id: "daily-adventure",
    title: "Daily Adventure Sessions",
    description:
      "Every day of your stay includes a seat in our elite adventures. This includes our Professional Racing Clinics, Guided Trail Rides through scenic creeks, and high-adrenaline Night Rides.",
    image: "/images/activities/racing-clinic.png",
  },
  {
    id: "aoap-fleet",
    title: "The AOAP Fleet",
    description:
      "You don't need to own a machine to ride like a pro. Your stay includes the use of a Polaris RZR Side-by-Side during your scheduled adventures.",
    image: "/images/amenities-images/trails-car.jpg",
  },
  {
    id: "chef-dining",
    title: "Chef-Prepared Dining",
    description:
      "Stop worrying about the bill. All your meals, snacks, and non-alcoholic drinks are included in your stay.",
    image: "/images/activities/food-and-dining.png",
  },
  {
    id: "action-zone",
    title: "The Action Zone",
    description: "From 10 AM to 10 PM, you have unlimited access to:",
    list: [
      "High-speed Go-Karts and our custom RC Car Track.",
      "Axe Throwing and a professional Archery Course.",
      "Our modern Arcade and the exclusive Gaming Room.",
    ],
    image: "/images/activities/go-karts.png",
  },
  {
    id: "recreation",
    title: "Recreation & Family Fun",
    list: [
      "Make a splash in our Resort Pool and Lazy River.",
      "Meet our baby Highland cows and mini donkeys at the Animal Encounter.",
      "Enjoy nightly bonfires with free s'mores under the stars.",
      "Explore our playground, splash pad, and disc golf course.",
    ],
    image: "/images/amenities/resort-pool.png",
  },
];

const LOCK_IN_STEPS = [
  {
    step: 1,
    icon: "/icons/offer-icon/click-the-button-icon.png",
    heading: "Click the Button",
    instruction:
      'Click any of the "Claim My Free Charter" buttons on this page to go directly to our secure booking engine.',
  },
  {
    step: 2,
    icon: "/icons/offer-icon/choose-your-date-icon.png",
    heading: "Choose Your Dates",
    instruction:
      "Select a stay of 4 nights or more to qualify for this exclusive $1,000 bonus.",
  },
  {
    step: 3,
    icon: "/icons/offer-icon/select-the-cabin-icon.png",
    heading: "Select Your Cabin",
    instruction:
      "Pick the cabin that fits your group, from cozy couple\u2019s retreats to full family lodges.",
  },
  {
    step: 4,
    icon: "/icons/offer-icon/apply-the-code-icon.png",
    heading: "Apply the Code",
    instruction:
      'During checkout, you will see the "Fishing Experience" listed as a $1,000 add-on. Add it to your cart and use',
    promoCode: "FISH",
    instructionSuffix: "to drop that price to $0.00.",
  },
];

const stepNumberWord = (n: number) =>
  (["one", "two", "three", "four"] as const)[n - 1];

const OfferHighlights = () => {
  return (
    <>
      {/* ─── More Than a Room ─── */}
      <section
        className={`w-full py-10 md:py-16 ${Styles.grungeContainer}`}
        style={{
          backgroundColor: COLORS.dARKMOSSGREEN,
          backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              More Than a Room.{" "}
              <span style={{ color: COLORS.brandOrange }}>
                A Million-Dollar Playground.
              </span>
            </h2>
            <p className="mt-3 md:mt-4 text-xs md:text-sm max-w-3xl mx-auto leading-relaxed text-white">
              Most resorts charge you for every meal and every ride. At
              America&apos;s Outdoor Adventure Park, your stay covers it all.
              Whether you are in a cozy couple&apos;s cabin starting at $500 per
              night or a family cabin for six starting at $800 per night, the
              value you get back is massive.
            </p>
            <p className="mt-4 text-xl md:text-3xl font-semibold text-white font-[syne]">
              Here is everything waiting for you at AOAP:
            </p>
          </div>

          {/* Amenity Cards — custom OfferActivityCard */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {AMENITY_CARDS.map((card) => (
              <div
                key={card.id}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <OfferActivityCard
                  image={card.image}
                  title={card.title}
                  description={card.description}
                  list={card.list}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-8">
            <p
              className="text-[10px] sm:text-xs font-bold uppercase tracking-widest"
              style={{ color: COLORS.brandBlack }}
            >
              AND THE FINAL UPGRADE ($400 VALUE!)
            </p>
          </div>

          {/* Fishing Image */}
          <div className="relative w-full max-w-3xl mx-auto h-[220px] sm:h-[320px] md:h-[400px] rounded-2xl">
            <Image
              src="/images/offers/fishing-image.png"
              alt="Free Fishing Charter"
              fill
              className="object-cover"
            />
            <div className="absolute -bottom-20 left-35 bg-white max-w-xl mx-auto rounded-xl p-6">
              <h3 className="text-xl text-center">
                AND THE FINAL UPGRADE ($1,000 VALUE)
              </h3>
              <h4
                className={`text-xl text-center ${Styles.brandOrange200Text}`}
              >
                The Free Fishing Charter
              </h4>
              <p className="text-sm text-center">
                On top of everything above, you get a private, 4-hour High-Tech
                Spoonbill Hunt. We provide the boat, the pro-guide, and the
                Live-Scope technology for free.
              </p>
            </div>
          </div>

          {/* Callout Box */}
          <div
            className="mt-8 md:mt-30 w-full max-w-4xl mx-auto rounded-xl border px-4 sm:px-6 md:px-8 py-4 md:py-5"
            style={{
              backgroundColor: COLORS.lightOrange100,
              borderColor: COLORS.brandOrange,
            }}
          >
            <div className="flex items-start gap-3">
              <Image
                src="/images/megaphone.gif"
                alt="Megaphone"
                width={40}
                height={40}
                className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 mt-0.5"
                unoptimized
              />
              <p
                className="text-[11px] sm:text-sm font-medium leading-relaxed"
                style={{ color: COLORS.brandBlack }}
              >
                <span
                  className="font-bold"
                  style={{ color: COLORS.brandOrange200 }}
                >
                  Pro&nbsp;Tip:{" "}
                </span>
                From our docks at AOAP, you are just minutes away from the deep
                channels where these monsters live. You don&apos;t have to
                travel far to find the adventure of a lifetime. You&apos;re
                already there.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              4 Simple Steps to{" "}
              <span style={{ color: COLORS.brandOrange }}>
                Lock&nbsp;In Your Offer.
              </span>
            </h2>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-x-4 sm:gap-x-6">
            {LOCK_IN_STEPS.map((card) => (
              <div key={card.step} className="flex flex-col relative">
                {/* Step Number + Label */}
                <div className="absolute -top-12 lg:-top-13 left-0 z-20 flex items-end gap-1">
                  <Image
                    src={`/images/invest-with-us-images/${stepNumberWord(card.step)}-icon.png`}
                    alt={`Step ${card.step}`}
                    width={45}
                    height={45}
                    className="object-contain"
                  />
                  <span
                    className="text-sm font-semibold italic pb-0.5"
                    style={{ color: COLORS.brandOrange }}
                  >
                    Step {card.step}
                  </span>
                </div>

                {/* Top Grunge Border */}
                <Image
                  src="/images/invest-with-us-images/top-grunge-border.png"
                  alt=""
                  width={420}
                  height={56}
                  className="w-full h-auto absolute top-0 left-0 object-cover pointer-events-none select-none z-10"
                />

                {/* Card Content */}
                <div
                  className="flex-1 px-4 pt-8 pb-6"
                  style={{ backgroundColor: COLORS.lightOrange200 }}
                >
                  {/* Icon */}
                  <div className="flex justify-center mb-3">
                    <Image
                      src={card.icon}
                      alt=""
                      width={40}
                      height={40}
                      className="object-contain w-10 h-10"
                    />
                  </div>

                  {/* Heading */}
                  <h3
                    className="text-center mb-3"
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontSize: "1rem",
                      fontWeight: 900,
                      WebkitTextStroke: "0.2px",
                      textShadow: "0.2px 0.2px 0px rgba(0,0,0,0.1)",
                      letterSpacing: "0.01em",
                      color: COLORS.brandBlack,
                    }}
                  >
                    {card.heading}
                  </h3>

                  {/* Divider */}
                  <div
                    className="h-[1px] my-3"
                    style={{
                      background: `linear-gradient(to right, ${COLORS.lightOrange200}, ${COLORS.brandOrange}, ${COLORS.lightOrange200})`,
                    }}
                  />

                  {/* Instruction */}
                  <p className="text-xs text-center leading-relaxed">
                    {card.instruction}
                  </p>

                  {/* Promo Code Box (Step 4 only) */}
                  {"promoCode" in card && card.promoCode && (
                    <div className="mt-3 flex flex-col items-center gap-2">
                      <p
                        className="text-[10px] font-bold uppercase tracking-wider text-center"
                        style={{ color: COLORS.brandBlack }}
                      >
                        PROMO CODE:
                      </p>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(
                            card.promoCode as string
                          );
                        }}
                        className="flex items-center gap-2 px-4 py-1.5 rounded border-2 border-dashed transition-colors hover:bg-orange-50"
                        style={{ borderColor: COLORS.brandOrange }}
                      >
                        <span
                          className="text-sm font-bold tracking-widest"
                          style={{ color: COLORS.brandBlack }}
                        >
                          {card.promoCode}
                        </span>
                        <CopyIcon />
                      </button>
                      <p className="text-xs text-center leading-relaxed">
                        {"instructionSuffix" in card && card.instructionSuffix}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Grunge Border */}
                <Image
                  src="/images/invest-with-us-images/bottom-grunge-border.png"
                  alt=""
                  width={420}
                  height={56}
                  className="w-full h-auto absolute bottom-0 left-0 object-cover pointer-events-none select-none z-10"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OfferHighlights;
