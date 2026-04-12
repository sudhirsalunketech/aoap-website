"use client";

import ActivityCard from "@/components/amenities/ActivityCard";
import {
  HIDDEN_ACTIVITIES,
  HIDDEN_ADDON_ACTIVITIES,
  OFFSITE_ADDONS,
  ONSITE_ADDONS,
} from "@/lib/constants/addonActivities";
import { itineraryCards } from "@/lib/constants/itineraryCards";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { activitiesSections } from "../../lib/constants/activitiesData";
import CTAButton from "../common/CTAButton";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";
import ActivityCardWithHover from "./ActivityCardWithHover";

interface ActivitiesSectionsProps {
  refsMap: Record<string, React.RefObject<HTMLDivElement | null>>;
}

const ActivitiesSections: React.FC<ActivitiesSectionsProps> = ({ refsMap }) => {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleContactClick = () => {
    router.push("/contact-us");
  };

  return (
    <div className="flex flex-col gap-5 pt-4 px-4 w-full max-w-full overflow-x-hidden">
      {/* Booking Information Section */}
      <div
        id="all-inclusive-adventures"
        ref={refsMap["all-inclusive-adventures"]}
        className="flex flex-col gap-3 md:gap-4"
      >
        <h2 className="text-2xl font-bold font-[syne]">
          All-Inclusive Adventures
        </h2>
        <div className="rounded-2xl border border-[var(--brand-orange)] bg-[#FEFFF6] py-6 px-4">
          <div className="grid lg:grid-cols-[1.2fr_2fr] gap-6">
            <div className="lg:border-r border-gray-300 pr-4">
              <div className="flex items-start gap-2">
                <Image
                  src="/images/megaphone.gif"
                  alt="Megaphone"
                  width={24}
                  height={24}
                  className="w-10 h-10"
                  unoptimized
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-md font-semibold pb-2 text-[#494745]">
                      Each booking includes
                    </h4>
                  </div>
                  <p className="text-xs text-[#494745] font-semibold">
                    Each overnight stay includes one all-inclusive adventure
                    experience per day, and you can book as many additional
                    experiences as you can based on availability and your
                    schedule.{" "}
                  </p>
                  <div className="h-[1px] my-4 bg-gray-300"></div>

                  <div className="flex flex-col gap-2">
                    <h4 className="text-sm font-semibold text-[#494745]">
                      Additional Adventure Opportunities
                    </h4>
                    <p className="text-xs text-[#494745] leading-relaxed">
                      Based on availability, guests may reserve a{" "}
                      <strong>second adventure experience</strong> on the same
                      day. These additional experiences are{" "}
                      <strong>first-come, first-served</strong> and subject to
                      availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Benefits */}
            <div className="flex flex-col gap-2">
              {/* Banner */}
              <div className="bg-[#FFF5EA] border-b border-[#FFEBD2] text-center w-fit mx-auto px-2 rounded-full">
                <div className="flex items-center justify-center gap-2">
                  <Image
                    src="/icons/star-1.svg"
                    alt="arrow"
                    className="w-6 h-6"
                    width="10"
                    height="10"
                  />
                  <span className="!text-xs font-medium uppercase text-black tracking-wider">
                    WHAT YOU GET AFTER YOU BOOK
                  </span>
                  <Image
                    src="/icons/star-1.svg"
                    alt="arrow"
                    className="w-6 h-6"
                    width="10"
                    height="10"
                  />
                </div>
              </div>
              {/* Feature Cards */}
              <div className="grid grid-cols-2 gap-4 mt-4">
                {/* Card 1: Dedicated Polaris RZR */}
                <div className="relative">
                  <div className="absolute -top-9 left-5">
                    <Image
                      src="/images/marker-lines.gif"
                      alt="Marker lines"
                      width={60}
                      height={60}
                      className="w-[60px] h-[60px]"
                      unoptimized
                    />
                  </div>
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10">
                    <Image
                      src="/images/2-seater-vehicle.png"
                      alt="Polaris RZR Side-by-Side"
                      width={300}
                      height={200}
                      className="w-[200px] !h-[65px] 2xl:!h-[85px] object-cover object-top rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl mt-16 2xl:mt-20 bg-[#FFF5EA] pt-8 pb-2 px-4 flex flex-col relative">
                    <div className="flex-1">
                      <p className="text-xs !font-bold mb-1 text-center">
                        Access to Polaris RZR Side-by-Side
                      </p>
                      <p className="text-[10px] leading-relaxed text-center">
                        During your booked experience (racing clinics, guided
                        trail rides, guided night ride, excursions to Disney,
                        Oklahoma) you will have access to 1 Polaris RZR SxS.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card 2: White-Glove Concierge */}
                <div className="relative">
                  <div className="absolute -top-9 left-5">
                    <Image
                      src="/images/marker-lines.gif"
                      alt="Marker lines"
                      width={60}
                      height={60}
                      className="w-[60px] h-[60px]"
                      unoptimized
                    />
                  </div>
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10">
                    <Image
                      src="/images/activities/white-glove.png"
                      alt="White-Glove Concierge Scheduling"
                      width={300}
                      height={200}
                      className="w-[200px] !h-[65px] 2xl:!h-[85px] object-cover rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl mt-16 2xl:mt-20 bg-[#FFF5EA] pt-8 pb-2 px-4 flex flex-col relative">
                    <div className="flex-1">
                      <p className="text-xs !font-bold mb-1 text-center">
                        White-Glove Concierge Scheduling
                      </p>
                      <p className="text-[10px] leading-relaxed text-center">
                        After you book, our personal Concierge Team will contact
                        you to reserve your adventure time, ensuring your spot
                        is guaranteed during your stay.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Included Activities Cards */}
        <div className="grid lg:grid-cols-2 gap-x-10 gap-y-6">
          {activitiesSections
            .find((section) => section.id === "all-inclusive-adventures")
            ?.cards.filter((card) => !HIDDEN_ACTIVITIES.has(card.title))
            .map((card, index) => {
              const cardId = `all-inclusive-adventures-${index}`;
              return (
                <ActivityCardWithHover
                  key={index}
                  card={card}
                  cardId={cardId}
                />
              );
            })}
        </div>
      </div>

      {/* Other Activity Sections */}
      {activitiesSections
        .filter((section) => section.id !== "all-inclusive-adventures")
        .map((section) => (
          <div
            key={section.id}
            id={section.id}
            ref={refsMap[section.id]}
            className="flex flex-col gap-3 md:gap-4"
          >
            {section.id === "example-itineraries" ? (
              /* Example Itineraries Section */
              <>
                <div className="rounded-2xl bg-[var(--brand-black)] p-6 md:p-8">
                  <p className="text-sm text-white text-center mb-8 max-w-4xl">
                    Not sure how to plan your stay? We&apos;ve mapped out sample
                    itineraries to help you make the most of AOAP — whether
                    you&apos;re chasing adrenaline, planning a romantic escape,
                    or traveling with the whole crew. Choose your style, pick
                    your trip length, and get ready for an all-inclusive
                    experience built for unforgettable days (and even better
                    nights).
                  </p>
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-16 mt-16 xl:gap-x-6">
                    {itineraryCards.map((card) => (
                      <div key={card.id} className="relative pt-[50px]">
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[100px] h-[100px] z-10 overflow-hidden rounded-lg">
                          <div className="relative w-full h-full">
                            <Image
                              src={card.imageSrc}
                              alt={card.title}
                              fill
                              className="object-cover rounded-lg object-top"
                              sizes="130px"
                            />
                          </div>
                        </div>
                        <Image
                          src="/images/marker-lines-2.gif"
                          alt="Marker"
                          width={60}
                          height={60}
                          className="absolute left-[calc(50%+40px)] top-[-40px] w-[60px] h-[60px] z-20"
                          unoptimized
                        />
                        <div className="rounded-xl pt-15 pb-4 border border-[var(--medium-gray)] overflow-hidden bg-[var(--brand-black)] h-full flex flex-col">
                          <div className="px-4 flex flex-col flex-1">
                            <h4 className="left-label text-xl md:text-2xl text-center text-white mb-4">
                              {card.title}
                            </h4>
                            <div className="mt-2 bg-[var(--light-orange-200)] rounded-lg p-3 mb-4 flex-1">
                              <div className="space-y-0 h-full flex flex-col">
                                <div className="flex justify-between gap-2 pb-2 border-b border-[var(--brand-orange)]">
                                  <span className="text-xs text-black shrink-0">
                                    Best For
                                  </span>
                                  <p className="text-xs text-black !font-bold leading-tight text-right">
                                    {card.bestFor
                                      .split(" + ")
                                      .map((part, idx, arr) => (
                                        <React.Fragment key={idx}>
                                          {part}
                                          {idx < arr.length - 1 && (
                                            <>
                                              +<br />
                                            </>
                                          )}
                                        </React.Fragment>
                                      ))}
                                  </p>
                                </div>
                                <div className="flex justify-between gap-2 py-2 border-b border-[var(--brand-orange)]">
                                  <span className="text-xs text-black shrink-0">
                                    Energy Level
                                  </span>
                                  <p className="text-sm text-black !font-bold">
                                    {card.energyLevel}
                                  </p>
                                </div>
                                <div className="flex justify-between gap-2 py-2 border-b border-[var(--brand-orange)]">
                                  <span className="text-xs text-black shrink-0">
                                    Vibe
                                  </span>
                                  <span className="text-xs text-black !font-bold text-right">
                                    {card.vibe}
                                  </span>
                                </div>
                                <div className="flex flex-col gap-1 pt-2 flex-1">
                                  <span className="text-xs text-black">
                                    Mission
                                  </span>
                                  <span className="text-xs text-black !font-bold leading-tight">
                                    {card.mission}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex justify-center [&_button]:!border-1 [&_button]:!border-[var(--brand-orange)] [&_button:hover]:!border-[var(--brand-orange)] mt-auto">
                              <CTAButtonV2
                                text={card.buttonText}
                                variant="white"
                                iconSrc="/images/svg/buggy.svg"
                                onClick={() => {
                                  router.push(
                                    `/itineraries?category=${card.id}`
                                  );
                                }}
                                className="!text-xs !min-h-0"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : section.id === "family" ? (
              /* Add-ons Section */
              <>
                <h3 className="text-2xl font-bold uppercase font-[syne]">
                  {section.title}
                </h3>
                <div
                  className="relative rounded-2xl overflow-hidden bg-[#8c6b57] p-7"
                  style={{
                    backgroundImage: `url('/images/activity-add-on-bg.png')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  {/* Brown container with pattern */}
                  <div className="bg-[#fefff5] rounded-xl py-6">
                    {/* Contact Information */}
                    <p className="text-center text-sm text-black mb-6 px-2">
                      If you have any questions about pricing please call or
                      text{" "}
                      <a href="tel:8886604620" className="text-black">
                        (888)-660-4620
                      </a>
                    </p>
                    <div className="h-[1px] my-4 bg-gray-300 px-10 md:mx-15"></div>
                    {/* Two Column Layout */}
                    <div className="grid md:grid-cols-2 px-4 gap-6 md:justify-between lg:px-25 w-full">
                      {/* Onsite Column */}
                      <div>
                        <h4 className="text-lg font-bold text-black font-[syne]">
                          Onsite
                        </h4>
                        <div className="space-y-2 mt-2">
                          {ONSITE_ADDONS.filter(
                            (a) => !HIDDEN_ADDON_ACTIVITIES.has(a.name)
                          ).map((activity, index) => (
                            <div
                              key={index}
                              className="flex justify-between items-center"
                            >
                              <span className="text-sm text-black">
                                {activity.name}
                              </span>
                              {activity.priceHref ? (
                                /^https?:\/\//i.test(activity.priceHref) ? (
                                  <a
                                    href={activity.priceHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-black !font-bold underline underline-offset-2 hover:opacity-80"
                                  >
                                    {activity.price}
                                  </a>
                                ) : (
                                  <Link
                                    href={activity.priceHref}
                                    className="text-sm text-black !font-bold underline underline-offset-2 hover:opacity-80"
                                  >
                                    {activity.price}
                                  </Link>
                                )
                              ) : (
                                <span className="text-sm text-black !font-bold">
                                  {activity.price}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="h-[1px] my-4 bg-gray-300 px-10 md:mx-15 md:hidden"></div>

                      {/* Offsite Column */}
                      <div>
                        <h4 className="text-lg font-bold text-black font-[syne]">
                          Offsite
                        </h4>
                        <div className="space-y-2 mt-2">
                          {OFFSITE_ADDONS.filter(
                            (a) => !HIDDEN_ADDON_ACTIVITIES.has(a.name)
                          ).map((activity, index) => (
                            <div
                              key={index}
                              className="flex justify-between items-center"
                            >
                              <span className="text-sm text-black">
                                {activity.name}
                              </span>
                              {activity.priceHref ? (
                                /^https?:\/\//i.test(activity.priceHref) ? (
                                  <a
                                    href={activity.priceHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-bold text-black underline underline-offset-2 hover:opacity-80"
                                  >
                                    {activity.price}
                                  </a>
                                ) : (
                                  <Link
                                    href={activity.priceHref}
                                    className="text-sm font-bold text-black underline underline-offset-2 hover:opacity-80"
                                  >
                                    {activity.price}
                                  </Link>
                                )
                              ) : (
                                <span className="text-sm font-bold text-black">
                                  {activity.price}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="h-[1px] my-4 bg-gray-300 px-10 md:mx-15 hidden md:block "></div>

                    {/* Get In Touch Button */}
                    <div className="flex justify-center mt-4">
                      <CTAButton
                        text="Get In Touch"
                        isMobile={false}
                        onClick={handleContactClick}
                      />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Regular Activity Sections */
              <>
                <h3 className="text-2xl font-bold z-20 relative">
                  {section.title}
                </h3>
                <div className="grid lg:grid-cols-2 gap-x-10 gap-y-6 w-full max-w-full overflow-x-hidden">
                  {section.cards
                    .filter((card) => !HIDDEN_ACTIVITIES.has(card.title))
                    .map((card, index) => {
                      const cardId = `${section.id}-${index}`;
                      return (
                        <div
                          key={index}
                          onMouseEnter={() => setHoveredId(cardId)}
                          onMouseLeave={() => setHoveredId(null)}
                          className="relative group h-full flex flex-col overflow-hidden"
                        >
                          {/* ===== SMOKE BACKGROUND ===== */}
                          <div
                            className={`absolute left-1/2 top-1/2 w-[120%] h-[120%] -translate-x-1/2 -translate-y-1/2 bg-no-repeat bg-center bg-cover transition-all duration-300 ease-out pointer-events-none
                          ${
                            hoveredId === cardId
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-95"
                          }`}
                            style={{
                              backgroundImage: `url('/images/amenities/smoke-bg.png')`,
                              zIndex: 0,
                            }}
                          />

                          {/* ===== CARD LAYER ===== */}
                          <div className="relative z-10 h-full flex flex-col flex-1">
                            <ActivityCard
                              image={card.image}
                              title={card.title}
                              subtitle={card.subtitle}
                              description={card.description}
                              descriptionLeadBold={card.descriptionLeadBold}
                              cta={card.cta}
                              details={card.details}
                              comingSoonImage={card.comingSoonImage}
                              hideSubtitleAndCTA={card.hideSubtitleAndCTA}
                              href={card.href}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </>
            )}
          </div>
        ))}
    </div>
  );
};

export default ActivitiesSections;
