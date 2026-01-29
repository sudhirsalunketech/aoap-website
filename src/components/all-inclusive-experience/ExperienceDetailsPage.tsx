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
  const CHAR_LIMIT = 500;
  const isButtonVisible = descriptionArray.join("").length > CHAR_LIMIT;

  return (
    <div className="w-full">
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

      <section className="relative w-full min-h-screen amenities-details-bg pt-2">
        <div className="w-full max-w-[1200px] mx-auto px-4">
          {data.breadcrumbs && (
            <div className="py-4">
              <AccountBreadcrumb items={data.breadcrumbs} />
            </div>
          )}

          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5 items-start py-4">
            <div className="lg:sticky top-4 self-start">
              <MediaCarousel
                mediaItems={data.mediaItems}
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                initialIndex={initialMediaIndex}
                isEmbedded
              />
            </div>

            <div className="w-full flex flex-col gap-1 max-w-3xl mx-auto px-4 text-[#1A1A1A]">
              <h1 className="text-3xl font-semibold">{data.title}</h1>
              <p className="text-md font-medium text-[#000000B3] italic">
                {data.subtitle}
              </p>

              <div className="flex flex-col gap-2 mt-4">
                {(isDescriptionExpanded
                  ? descriptionArray
                  : [
                      descriptionArray.join(" ").substring(0, CHAR_LIMIT) +
                        (isButtonVisible ? "..." : ""),
                    ]
                ).map((p, i) => (
                  <p
                    key={i}
                    className="text-[#000000B3] text-xs leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {isButtonVisible && (
                  <button
                    onClick={() =>
                      setIsDescriptionExpanded(!isDescriptionExpanded)
                    }
                    className="text-left text-[#E48109] text-[14px] font-bold uppercase hover:opacity-80 transition-opacity w-fit"
                  >
                    {isDescriptionExpanded ? "READ LESS" : "READ MORE"}
                  </button>
                )}
              </div>
              <div className="mt-6">
                <h2 className="text-lg font-semibold">Highlights</h2>
                <div className="flex flex-col gap-4 mt-3 -ml-2">
                  {data.highlights?.map((h, i) => (
                    <div key={i} className="flex items-start">
                      <Image
                        src="/icons/orange-tick.svg"
                        alt=""
                        width={40}
                        height={40}
                        className="w-10 h-10 mr-2"
                      />
                      <div>
                        <p className="text-[14px] font-medium text-black">
                          {h.title}
                        </p>
                        {h.description && (
                          <p className="text-xs text-[#000000B3]">
                            {h.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {data.info && (
                <div className="bg-[#FFEBD2] border border-[#0000001A] rounded-lg my-6 px-4 py-2">
                  <InfoRow label="Time" value={data.info.time} />
                  <InfoRow
                    label="Session Times"
                    value={data.info.sessionTimes}
                  />
                  <InfoRow label="Vehicle" value={data.info.vehicle} />
                  <InfoRow label="Cost" value={data.info.cost} />
                  <InfoRow label="Drivers Age" value={data.info.driversAge} />
                  <InfoRow
                    label="Passengers Age"
                    value={data.info.passengersAge}
                  />
                </div>
              )}

              <div className="mt-8">
                {/* Section Header */}
                <div className="flex flex-col gap-4 items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/icons/arrow-orange.svg"
                      alt="arrow"
                      width={16}
                      height={16}
                    />
                    <h3 className="text-lg font-bold text-[#1A1A1A]">
                      Included with your stay
                    </h3>
                  </div>
                  <CTAButton
                    text="Book My Experience"
                    bgColor="#F5A039"
                    isMobile={isMobile}
                    onClick={handleBookClick}
                    smokeAnimation={smokeAnimation}
                    showSmokeOnHover
                  />
                </div>

                {/* Main Card Container */}
                <div className="bg-[#FFF8ED] border border-[#FDE6C1] rounded-2xl p-6 shadow-sm">
                  {/* Each booking includes */}
                  <div className="flex items-start gap-3">
                    <Image
                      src="/images/megaphone.gif"
                      alt="megaphone"
                      width={32}
                      height={32}
                      className="mt-1"
                    />
                    <div>
                      <p className="text-base font-bold text-[#1A1A1A]">
                        Each booking includes
                      </p>
                      <p className="text-[#4A4A4A] text-[13px] leading-relaxed">
                        One All-Inclusive Adventure Experience Per Day of your
                        stay.
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] bg-black/5 w-full my-6" />

                  {/* Additional Opportunities Text */}
                  <div className="mb-6">
                    <p className="text-base font-bold text-[#1A1A1A]">
                      Additional Adventure Opportunities
                    </p>
                    <p className="text-[#4A4A4A] text-[13px] leading-relaxed mt-1">
                      Based on availability, guests may reserve a second
                      adventure experience on the same day. These additional
                      experiences are first-come, first-served and subject to
                      availability.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] bg-black/5 w-full my-8" />

                  {/* Gold Label with Sparkles */}
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <span className="text-[#BFA15E] text-sm">✦</span>
                    <span className="text-[11px] tracking-[0.15em] font-bold text-[#BFA15E] uppercase">
                      What you get after you book
                    </span>
                    <span className="text-[#BFA15E] text-sm">✦</span>
                  </div>

                  {/* Opportunities White Cards Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {data.additionalOpportunities?.map((op, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] relative"
                      >
                        {/* Small Orange Sparkle in top left of card */}
                        <span className="absolute top-3 left-3 text-[#F5A039] text-[10px]">
                          ✦
                        </span>

                        <div className="relative w-full h-[180px] mb-4">
                          <Image
                            src={op.image.src}
                            alt={op.title}
                            fill
                            className="rounded-xl object-cover"
                          />
                        </div>

                        <div className="px-1">
                          <p className="text-[15px] font-bold text-[#1A1A1A] leading-tight mb-2">
                            {op.title}
                          </p>
                          <p className="text-[#4A4A4A] text-[12px] leading-relaxed">
                            {op.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section className="w-full max-w-[1200px] mx-auto py-14">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-semibold">
                Frequently Asked Questions
              </h2>
              <p className="text-[#000000B3] mt-2">
                Here are the details to ensure your experience goes smoothly.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <AccordionFAQ items={data.faqItems} />
            </div>
          </section>
        </div>
      </section>
      <ScenicFooterBlock />
    </div>
  );
}

const InfoRow = ({ label, value }: { label: string; value?: string }) => {
  if (!value) return null;
  return (
    <div className="flex justify-between py-2 border-b border-[#ECCEBB] last:border-none">
      <span className="text-sm">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
};
