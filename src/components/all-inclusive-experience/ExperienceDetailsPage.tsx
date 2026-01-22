"use client";

import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import MediaCarousel from "@/components/amenities/mediaCarousel";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import CTAButton from "@/components/ui/CTAButton";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";
import Image from "next/image";
import React, { useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";

interface Props {
  data: ExperienceDetailData;
}

export default function ExperienceDetailPage({ data }: Props) {
  const isMobile = useMobile();
  const [isDescriptionExpanded, setIsDescriptionExpanded] =
    useState<boolean>(false);

  const [isGalleryOpen, setIsGalleryOpen] = useState(true);
  const [initialMediaIndex] = useState(0);

  const handleBookClick = () => {
    window.open(
      "https://www.campspot.com/book/americas-outdoor-adventure-park",
      "_blank",
      "noopener,noreferrer"
    );
  };
  const descriptionArray: string[] = data.description ?? [];
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <div className="relative top-0 w-full z-50">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{
            bgColor: "#F5A039",
            text: "Book My Experience",
            onClick: handleBookClick,
          }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      {/* ================= PAGE ================= */}
      <section className="relative pt-2 w-full amenities-details-bg">
        <div className="w-[90%] mx-auto">
          {/* Breadcrumb */}
          {data.breadcrumbs && (
            <div className="py-4">
              <AccountBreadcrumb items={data.breadcrumbs} />
            </div>
          )}

          {/* ================= GRID ================= */}
          <div className="grid lg:grid-cols-[1.7fr_1fr] gap-6 items-start">
            {/* ================= LEFT ================= */}
            <div className="lg:sticky top-4 self-start">
              <MediaCarousel
                mediaItems={data.mediaItems}
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                initialIndex={initialMediaIndex}
                isEmbedded
              />
            </div>

            {/* ================= RIGHT ================= */}
            <div className="max-w-3xl mx-auto px-4 text-[#1A1A1A]">
              {/* Title */}
              <h1 className="text-3xl font-semibold">{data.title}</h1>
              <p className="text-md font-medium text-black/70 italic">
                {data.subtitle}
              </p>

              {/* Description */}
              {/* Description */}
              {descriptionArray.length > 0 && (
                <div className="flex flex-col gap-2 mt-4">
                  {isDescriptionExpanded ? (
                    descriptionArray.map((p: string, i: number) => (
                      <p
                        key={i}
                        className="text-black/70 text-xs leading-relaxed"
                      >
                        {p}
                      </p>
                    ))
                  ) : (
                    <p className="text-black/70 text-xs leading-relaxed">
                      {descriptionArray[0].length > 150
                        ? `${descriptionArray[0].substring(0, 300)}...`
                        : descriptionArray[0]}
                    </p>
                  )}

                  {(descriptionArray.length > 1 ||
                    descriptionArray[0].length > 150) && (
                    <button
                      type="button"
                      onClick={() => setIsDescriptionExpanded((prev) => !prev)}
                      className="text-left !text-[#E48109] text-[14px] font-bold uppercase mt-1 hover:opacity-80 transition-opacity"
                    >
                      {isDescriptionExpanded ? "READ LESS" : "READ MORE"}
                    </button>
                  )}
                </div>
              )}

              {/* Highlights */}
              <div className="mt-6">
                <h2 className="text-lg font-semibold">Highlights</h2>
                <div className="flex flex-col gap-4 mt-4 -ml-2">
                  {data.highlights?.map((h, i) => (
                    <div key={i} className="flex items-start">
                      <Image
                        src="/icons/orange-tick.svg"
                        alt=""
                        width={32}
                        height={32}
                        className="mr-2"
                      />
                      <div>
                        <p className="text-sm font-medium">{h.title}</p>
                        {h.description && (
                          <p className="text-xs text-black/70">
                            {h.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info Card */}
              {data.info && (
                <div className="bg-[#FFEBD2] border border-black/10 rounded-lg my-6 px-4 py-3">
                  <InfoRow label="Time" value={data.info.time} />
                  <InfoRow
                    label="Session Times"
                    value={data.info.sessionTimes}
                  />
                  <InfoRow label="Vehicle:" value={data.info.vehicle} />
                  <InfoRow label="Cost" value={data.info.cost} />
                  <InfoRow label="Drivers Age" value={data.info.driversAge} />
                  <InfoRow
                    label="Passengers Age"
                    value={data.info.passengersAge}
                  />
                </div>
              )}

              {/* ================= INCLUDED WITH YOUR STAY ================= */}
              <div className="mt-8">
                {/* Heading + CTA */}
                <div className="flex flex-col gap-4 items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/forward-arrow-icon.png"
                      alt=""
                      width={14}
                      height={14}
                      className="relative top-[1px]"
                    />
                    <h3 className="text-lg font-semibold leading-none">
                      Included with your stay
                    </h3>
                  </div>
                  <div className="ml-4">
                    <CTAButton
                      text="Book My Experience"
                      bgColor="#F5A039"
                      isMobile={isMobile}
                      onClick={handleBookClick}
                      smokeAnimation={smokeAnimation}
                      showSmokeOnHover
                    />{" "}
                  </div>
                </div>

                {/* Yellow Card */}
                <div className="bg-[#FFF7E8] border border-[#F4C99B] rounded-2xl p-5">
                  {/* Each booking includes */}
                  <div className="flex items-start gap-3 mb-4">
                    <Image
                      src="/images/invest-with-us-images/megaphone-icon.png"
                      alt=""
                      width={36}
                      height={36}
                    />
                    <div>
                      <p className="text-sm font-semibold mb-1">
                        Each booking includes
                      </p>
                      <p className="text-xs text-black/70 leading-relaxed">
                        One All-Inclusive Adventure Experience Per Day of your
                        stay.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-black/10 my-4"></div>
                  {/* Additional text */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-1">
                      Additional Adventure Opportunities
                    </p>
                    <p className="text-xs text-black/70 leading-relaxed">
                      Based on availability, guests may reserve a second
                      adventure experience on the same day. These additional
                      experiences are first-come, first-served and subject to
                      availability.
                    </p>
                  </div>
                  <div className="border-t border-black/10 my-1 py-4"></div>

                  {/* Divider */}
                  <div className="flex items-center justify-center gap-2 mb-4 p-6">
                    <div className="flex text-[10px] tracking-wide font-semibold text-black/60">
                      <Image
                        src="/images/cabin-images/inclusive-star.svg"
                        alt="star"
                        width={14}
                        height={14}
                      />
                      <span>WHAT YOU GET AFTER YOU BOOK</span>
                      <Image
                        src="/images/cabin-images/inclusive-star.svg"
                        alt="star"
                        width={14}
                        height={14}
                      />
                    </div>
                    <Image
                      src="/icons/chevron-down-orange.svg"
                      alt=""
                      width={10}
                      height={10}
                    />
                  </div>

                  {/* Opportunity cards */}
                  <div className="grid grid-cols-2 gap-4">
                    {data.additionalOpportunities?.map((op, i) => (
                      <div key={i} className="relative bg-white rounded-xl p-3">
                        <span className="absolute top-2 left-2 text-[#F5A039] text-sm">
                          ✦
                        </span>

                        <Image
                          src={op.image.src}
                          alt={op.title}
                          width={300}
                          height={160}
                          className="rounded-lg object-cover w-full h-[120px]"
                        />

                        <div className="mt-3">
                          <p className="text-sm font-semibold mb-1">
                            {op.title}
                          </p>
                          <p className="text-xs text-black/70 leading-relaxed">
                            {op.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* ================= RULES ================= */}
                {data.rules && (
                  <div className="mt-6">
                    <div className="flex items-center gap-2">
                      <Image
                        src="/images/forward-arrow-icon.png"
                        alt=""
                        width={14}
                        height={14}
                        className="relative top-[1px]"
                      />
                      <h3 className="text-lg font-semibold leading-none">
                        Age Requirement
                      </h3>
                    </div>
                    <p className="text-xs text-black/70 leading-relaxed">
                      {data.rules.ageRequirement}
                    </p>
                    <div className="border-t border-black/10 my-4"></div>

                    <div className="flex items-center gap-2">
                      <Image
                        src="/images/forward-arrow-icon.png"
                        alt=""
                        width={14}
                        height={14}
                        className="relative top-[1px]"
                      />
                      <h3 className="text-lg font-semibold leading-none">
                        Hours OF Operation
                      </h3>
                    </div>
                    <p className="text-xs text-black/70 leading-relaxed">
                      {data.rules.hoursOfOperation}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================= FAQ ================= */}
          <section className="w-[85%] mx-auto py-14">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-semibold">
                Frequently Asked Questions
              </h2>
              <p className="text-black/70 mt-2">
                Here are the details to ensure your experience goes smoothly.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <AccordionFAQ items={data.faqItems} />
            </div>
          </section>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <ScenicFooterBlock />
    </>
  );
}

/* ================= HELPERS ================= */

const InfoRow = ({ label, value }: { label: string; value?: string }) => {
  if (!value) return null;

  return (
    <div className="flex justify-between border-b border-[#ECCEBB] py-2 last:border-none">
      <span className="text-sm">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
};
