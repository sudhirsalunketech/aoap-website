"use client";

import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import React, { useState } from "react";
import Image from "next/image";
import MediaCarousel from "@/components/amenities/mediaCarousel";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { amenitiesFaqItems } from "@/lib/constants/amenities-faq";
import CTAButton from "@/components/ui/CTAButton";
import smokeAnimation from "../../../public/icons/smoke.json";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

interface StayDetailPageProps {
  data: StayDetailData;
}

export default function StayDetailPage({ data }: StayDetailPageProps) {
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(true);
  const [initialMediaIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<string>(
    data.tabs && data.tabs.length > 0 ? data.tabs[0] : ""
  );
  const [isDescriptionExpanded, setIsDescriptionExpanded] =
    useState<boolean>(false);
  const isMobile = useMobile();

  const handleBookClick = () => {
    if (typeof window !== "undefined") {
      window.open(
        "https://www.campspot.com/book/americas-outdoor-adventure-park",
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="relative top-0 w-full z-50">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{
            text: "Book My Experience",
            bgColor: "",
            onClick: handleBookClick,
          }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={true}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      {/* HERO + DETAILS */}
      <section className="relative pt-2 w-full min-h-screen amenities-details-bg">
        <div className="w-[90%] mx-auto">
          {data.breadcrumbs && data.breadcrumbs.length > 0 && (
            <div className="py-4">
              <AccountBreadcrumb items={data.breadcrumbs} />
            </div>
          )}
          <div className="grid md: lg:grid-cols-[2fr_1fr] k items-start gap-5 py-4">
            {data.mediaItems && data.mediaItems.length > 0 && (
              <div className="lg:sticky top-4 self-start">
                {/* Tab Section - Optional */}
                {data.tabs &&
                  Array.isArray(data.tabs) &&
                  data.tabs.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {data.tabs.map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-4 py-2 !text-xs font-medium transition-colors rounded-full ${
                            activeTab === tab
                              ? "bg-[var(--accent-2)] !text-white"
                              : "bg-white text-gray-800 border-1 border-[var(--accent-2)]  hover:bg-gray-50"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  )}

                <MediaCarousel
                  mediaItems={data.mediaItems}
                  isOpen={isGalleryOpen}
                  onClose={() => setIsGalleryOpen(false)}
                  initialIndex={initialMediaIndex}
                  isEmbedded
                />
              </div>
            )}

            <div>
              <div className="w-full flex flex-col gap-1 max-w-3xl mx-auto px-4 text-[#1A1A1A]">
                {data.title && (
                  <h1 className="text-3xl font-semibold">{data.title}</h1>
                )}

                {data.subtitle && (
                  <p className="resort-pool text-md font-medium text-black/70">
                    {data.subtitle}
                  </p>
                )}

                {data.description && (
                  <>
                    {Array.isArray(data.description) ? (
                      <div className="flex flex-col gap-2">
                        {data.description.length > 1 ? (
                          <>
                            <p className="text-black/70 text-xs leading-relaxed">
                              {data.description[0]}
                            </p>
                            {isDescriptionExpanded ? (
                              <>
                                {data.description
                                  .slice(1)
                                  .map((paragraph, index) => (
                                    <p
                                      key={index + 1}
                                      className="text-black/70 text-xs leading-relaxed"
                                    >
                                      {paragraph}
                                    </p>
                                  ))}
                                <button
                                  onClick={() =>
                                    setIsDescriptionExpanded(false)
                                  }
                                  className="text-left !text-[var(--brand-orange)] !text-[10px] font-medium mt-1 hover:opacity-80 transition-opacity cursor-pointer"
                                >
                                  READ LESS
                                </button>
                              </>
                            ) : (
                              <>
                                <p className="text-black/70 text-xs leading-relaxed">
                                  {data.description[1].length > 150
                                    ? `${data.description[1].substring(0, 150)}...`
                                    : data.description[1]}
                                </p>
                                <button
                                  onClick={() => setIsDescriptionExpanded(true)}
                                  className="text-left !text-[var(--brand-orange)] !text-[10px] font-medium hover:opacity-80 transition-opacity cursor-pointer"
                                >
                                  READ MORE
                                </button>
                              </>
                            )}
                          </>
                        ) : (
                          data.description.map((paragraph, index) => (
                            <p
                              key={index}
                              className="text-black/70 text-xs leading-relaxed"
                            >
                              {paragraph}
                            </p>
                          ))
                        )}
                      </div>
                    ) : (
                      <p className="text-black/70 text-xs leading-relaxed">
                        {data.description}
                      </p>
                    )}
                  </>
                )}

                {data.highlights && data.highlights.length > 0 && (
                  <div className="mt-4">
                    <h2 className="text-lg font-semibold">Highlights</h2>
                    <div className="flex flex-col gap-4 mt-3">
                      {data.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-10 h-10 relative">
                            <Image
                              src="/images/amenities/check-orange.png"
                              alt="Check"
                              width={24}
                              height={24}
                              className="w-10 h-10"
                            />
                          </div>
                          <div className="flex-1">
                            <span className="!text-[14px] font-medium text-black">
                              {highlight.title}
                            </span>
                            <p className="text-xs text-black/70">
                              {highlight.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {data.info && (
                  <div className="bg-[#FFEBD2] border border-black/10 rounded-lg my-4 py-2 px-4">
                    {data.info.checkIn && (
                      <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                        <span className="text-sm">Check-in</span>
                        <span className="text-sm font-medium">
                          {data.info.checkIn}
                        </span>
                      </div>
                    )}
                    {data.info.checkOut && (
                      <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                        <span className="text-sm">Check-Out</span>
                        <span className="text-sm font-medium">
                          {data.info.checkOut}
                        </span>
                      </div>
                    )}
                    {data.info.cabinSize && (
                      <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                        <span className="text-sm">Cabin Size</span>
                        <span className="text-sm font-medium">
                          {data.info.cabinSize}
                        </span>
                      </div>
                    )}
                    {data.info.occupancy && (
                      <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                        <span className="text-sm">Occupancy</span>
                        <span className="text-sm font-medium">
                          {data.info.occupancy}
                        </span>
                      </div>
                    )}
                    {data.info.bedType && (
                      <div className="flex justify-between py-2">
                        <span className="text-sm">Bed Type</span>
                        <span className="text-sm font-medium">
                          {data.info.bedType}
                        </span>
                      </div>
                    )}
                  </div>
                )}
                <div className="border-b border-black/10 py-2"></div>

                {data.discount && (
                  <>
                    <div className="flex items-center pt-2">
                      <span className="text-2xl font-medium left-label">
                        GET FLAT
                      </span>
                      <Image
                        src="/images/confetti.gif"
                        alt="confetti"
                        className="w-30 h-30 -mt-5 -ml-4"
                        width="30"
                        height="30"
                      />
                    </div>
                    <div className="flex !items-center gap-2 left-label">
                      <span className="!text-[70px] font-semibold">
                        {data.discount.percentage}
                      </span>
                      <div className="mt-3">
                        <p className="text-sm !font-bold">% OFF*</p>
                        <p className="text-sm !font-bold">on Cabin Stays</p>
                      </div>
                    </div>
                    <div className="py-2">
                      <p className="text-black text-xs">
                        {data.discount.description}
                        {data.discount.deadline && (
                          <span className="font-bold">
                            {" "}
                            {data.discount.deadline}
                          </span>
                        )}
                        .
                      </p>
                      {data.discount.additionalText && (
                        <p className="text-black/70 text-xs pt-1">
                          {data.discount.additionalText}
                        </p>
                      )}
                    </div>
                  </>
                )}

                <div>
                  <CTAButton
                    text="Book My Experience"
                    bgColor="#F5A039"
                    isMobile={isMobile}
                    onClick={handleBookClick}
                    smokeAnimation={smokeAnimation}
                    showSmokeOnHover={true}
                  />
                </div>

                <div className="border-t border-black/10 my-1"></div>

                {(data.essentials && data.essentials.length > 0) ||
                (data.specials && data.specials.length > 0) ? (
                  <div className="flex flex-col gap-1">
                    <h2 className="font-semibold flex items-center gap-2 text-lg">
                      <Image
                        src="/icons/arrow-orange.svg"
                        alt="arrow"
                        className="w-4 h-4"
                        width="10"
                        height="10"
                      />
                      Amenities included
                    </h2>
                    {data.essentials && data.essentials.length > 0 && (
                      <>
                        <h3 className="text-lg font-medium py-3 ">
                          Essentials
                        </h3>
                        <div className="grid grid-cols-2 items-center gap-3">
                          {data.essentials?.map((item, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3"
                            >
                              <div
                                className="w-7 h-7"
                                style={{
                                  maskImage: `url(${item.icon})`,
                                  WebkitMaskImage: `url(${item.icon})`,
                                  maskSize: "contain",
                                  WebkitMaskSize: "contain",
                                  maskRepeat: "no-repeat",
                                  WebkitMaskRepeat: "no-repeat",
                                  maskPosition: "center",
                                  WebkitMaskPosition: "center",
                                  backgroundColor: "#AC8D56",
                                  fontWeight: "bold",
                                }}
                              />
                              <div className="text-sm text-black font-medium">
                                {item.text}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {data.specials && data.specials.length > 0 && (
                      <>
                        <h3 className="text-lg font-medium py-3">Specials</h3>
                        <div className="grid grid-cols-2 items-center gap-3">
                          {data.specials?.map((item, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3"
                            >
                              <div
                                className="w-7 h-7"
                                style={{
                                  maskImage: `url(${item.icon})`,
                                  WebkitMaskImage: `url(${item.icon})`,
                                  maskSize: "contain",
                                  WebkitMaskSize: "contain",
                                  maskRepeat: "no-repeat",
                                  WebkitMaskRepeat: "no-repeat",
                                  maskPosition: "center",
                                  WebkitMaskPosition: "center",
                                  backgroundColor: "#AC8D56",
                                  fontWeight: "bold",
                                }}
                              />
                              <div className="text-sm text-black font-medium">
                                {item.text}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {data.mapImage && (
            <div className="mx-auto text-center flex flex-col items-center gap-4 py-10">
              <h2 className="text-2xl font-semibold">See this Stay on Map</h2>

              <Image
                src={data.mapImage}
                alt={data.mapAlt || "Map"}
                width={1000}
                height={1000}
                className="rounded-lg"
              />
            </div>
          )}

          {/* FAQ SECTION */}
          <section className="w-[85%] mx-auto py-10">
            <div className="md:text-center mb-10">
              <h2 className="text-3xl font-semibold resort-pool">
                Frequently Asked Questions
              </h2>
              <p className="text-black/70 mt-2">
                Here are the details to ensure your experience goes off
                smoothly.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <AccordionFAQ items={data.faqItems || amenitiesFaqItems} />
            </div>
          </section>
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
}
