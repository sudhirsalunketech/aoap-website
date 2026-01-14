"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ActivityCard from "@/components/amenities/ActivityCard";
import CTAButton from "../common/CTAButton";
import { activitiesSections } from "../../lib/constants/activitiesData";

interface ActivitiesSectionsProps {
  refsMap: Record<string, React.RefObject<HTMLDivElement | null>>;
}

const ActivitiesSections: React.FC<ActivitiesSectionsProps> = ({ refsMap }) => {
  const router = useRouter();

  const handleContactClick = () => {
    router.push("/en/contact-us");
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Booking Information Section */}
      <div
        id="all-inclusive-adventures"
        ref={refsMap["all-inclusive-adventures"]}
        className="flex flex-col gap-3 md:gap-4"
      >
        <h2 className="text-2xl font-bold">All-Inclusive Adventures</h2>
        <div className="rounded-2xl border border-[var(--brand-orange)] bg-[#FEFFF6] py-6 px-4">
          <div className="grid md:grid-cols-[1.2fr_2fr] gap-6">
            <div className="border-r border-gray-300 pr-4">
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
                    One All-Inclusive Adventure Experience Per Day of your stay.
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
            <div className="flex flex-col gap-2 pt-4">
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
                  <span className="text-xs font-semibold uppercase text-[#494745] tracking-wider">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Card 1: Dedicated Polaris RZR */}
                <div className="relative">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10">
                    <Image
                      src="/images/2-seater-vehicle.png"
                      alt="Polaris RZR Side-by-Side"
                      width={300}
                      height={200}
                      className="w-[200px] !h-[65px] rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl mt-16 bg-[#FFF5EA] pt-8 pb-2 px-4 flex flex-col">
                    <div className="flex-1">
                      <p className="text-xs !font-bold mb-1">
                        Dedicated Polaris RZR Side-by-Side
                      </p>
                      <p className="text-[10px] leading-relaxed">
                        You&apos;ll have exclusive access to one Polaris RZR SxS
                        during your scheduled adventure.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card 2: White-Glove Concierge */}
                <div className="relative">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10">
                    <Image
                      src="/images/activities/white-glove.png"
                      alt="White-Glove Concierge Scheduling"
                      width={300}
                      height={200}
                      className="w-[200px] !h-[65px] rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl mt-16 bg-[#FFF5EA] pt-8 pb-2 px-4 flex flex-col">
                    <div className="flex-1">
                      <p className="text-xs !font-bold mb-1">
                        White-Glove Concierge Scheduling
                      </p>
                      <p className="text-[10px] leading-relaxed">
                        Our concierge team will contact you to secure your
                        adventure time during your stay.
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
            ?.cards.map((card, index) => (
              <ActivityCard
                key={index}
                image={card.image}
                title={card.title}
                subtitle={card.subtitle}
                description={card.description}
                cta={card.cta}
                details={card.details}
                comingSoonImage={card.comingSoonImage}
                hideSubtitleAndCTA={card.hideSubtitleAndCTA}
                href={card.href}
              />
            ))}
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
            {section.id === "family" ? (
              /* Add-ons Section */
              <>
                <h3 className="text-2xl font-bold uppercase">
                  {section.title}
                </h3>
                <div className="relative rounded-2xl overflow-hidden bg-[#8B6F47] p-7">
                  {/* Brown container with pattern */}
                  <div className="bg-[#FEFBF6] rounded-xl px-15 py-6">
                    {/* Contact Information */}
                    <p className="text-center text-xs text-gray-600 mb-6">
                      If you have any questions about pricing please call or
                      text{" "}
                      <a
                        href="tel:8886604620"
                        className="text-[var(--brand-orange)] font-semibold"
                      >
                        (888)-660-4620
                      </a>
                    </p>
                    <div className="h-[1px] my-4 bg-gray-300"></div>
                    {/* Two Column Layout */}
                    <div className="grid md:grid-cols-2 gap-8 mb-6">
                      {/* Onsite Column */}
                      <div>
                        <h4 className="text-sm font-bold text-gray-700 mb-4">
                          Onsite
                        </h4>
                        <div className="space-y-2">
                          {[
                            "Supervised Kids Club",
                            "Wine Tasting",
                            "Hat Customization",
                            "Mixology Class",
                            "Wood Burning Class",
                            "Art Classes",
                            "Pasta Making Class",
                            "Sunrise Yoga",
                            "Family Photo Session",
                            "Couples Massages",
                          ].map((activity, index) => (
                            <div
                              key={index}
                              className="flex justify-between items-center"
                            >
                              <span className="text-xs text-gray-600">
                                {activity}
                              </span>
                              <span className="text-xs font-bold text-gray-700">
                                $80
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Offsite Column */}
                      <div>
                        <h4 className="text-sm font-bold text-gray-700 mb-4">
                          Offsite
                        </h4>
                        <div className="space-y-2">
                          {[
                            "Gigging Charter",
                            "Bowfishing Charter",
                            "Fishing Charter",
                            "Jet Skiing",
                            "Water Skiing/Wakeboarding",
                            "Yocht or Sailboat Excursion",
                            "Equestrian Activities",
                          ].map((activity, index) => (
                            <div
                              key={index}
                              className="flex justify-between items-center"
                            >
                              <span className="text-xs text-gray-600">
                                {activity}
                              </span>
                              <span className="text-xs font-bold text-gray-700">
                                $80
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Get In Touch Button */}
                    <div className="flex justify-center">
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
                <h3 className="text-2xl font-bold">{section.title}</h3>
                <div className="grid lg:grid-cols-2 gap-x-10 gap-y-6">
                  {section.cards.map((card, index) => (
                    <ActivityCard
                      key={index}
                      image={card.image}
                      title={card.title}
                      subtitle={card.subtitle}
                      description={card.description}
                      cta={card.cta}
                      details={card.details}
                      comingSoonImage={card.comingSoonImage}
                      hideSubtitleAndCTA={card.hideSubtitleAndCTA}
                      href={card.href}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
    </div>
  );
};

export default ActivitiesSections;
