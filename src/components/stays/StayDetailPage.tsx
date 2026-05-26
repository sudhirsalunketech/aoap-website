"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import MediaCarousel from "@/components/amenities/mediaCarousel";
import BackButton from "@/components/common/BackButton";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import MobileSidebar from "@/components/MobileSidebar";

import { useMobile } from "@/hooks/useMobile";
import { amenitiesFaqItems } from "@/lib/constants/amenities-faq";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import { STAY_MAP_PINS } from "@/lib/constants/stayMapPins";

interface StayDetailPageProps {
  data: StayDetailData;
}

export default function StayDetailPage({ data }: StayDetailPageProps) {
  const pathname = usePathname();
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(true);
  const [initialMediaIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<string>(
    data.tabs && data.tabs.length > 0 ? data.tabs[0] : ""
  );
  const [isDescriptionExpanded, setIsDescriptionExpanded] =
    useState<boolean>(false);
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /* ── Drag-to-explore hint for Stay map (mirrors map/page.tsx) ── */
  const stayMapRef = useRef<HTMLDivElement | null>(null);
  const [stayMapScrollLeft, setStayMapScrollLeft] = useState(0);
  const [showDragHint, setShowDragHint] = useState(true);
  const scrollStopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleStayMapScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setStayMapScrollLeft(e.currentTarget.scrollLeft);
    setShowDragHint(false);
    if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    scrollStopTimer.current = setTimeout(() => setShowDragHint(true), 150);
  };

  useEffect(() => {
    return () => {
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    };
  }, []);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  const handleBookClick = () => {
    if (typeof window !== "undefined") {
      window.open(
        "https://www.campspot.com/book/americas-outdoor-adventure-park",
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  const normalizePath = (value: string) => value.replace(/\/+$/, "");
  const currentPath = normalizePath(pathname || "");
  const isActivePin = (pinPath?: string) => {
    if (!pinPath) return false;
    const normalizedPinPath = normalizePath(pinPath);
    return (
      currentPath === normalizedPinPath ||
      currentPath.endsWith(normalizedPinPath)
    );
  };

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* NAVBAR - sticky by default on detail pages (no hero) */}
      <div className="relative top-0 w-full z-50">
        <MainNavbarV2
          bookingCTAConfig={{
            text: "Book My Experience",
            bgColor: "#F5A039",
            onClick: handleBookClick,
          }}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          stickyByDefault
          hideBookingWidget
        />
      </div>
      {/* HERO + DETAILS */}
      <section className="relative w-full min-h-screen amenities-details-bg pt-2">
        <div className="max-md:mt-20" />
        <div className="w-full max-w-[1200px] mx-auto px-4">
          <div className="w-[90%] mx-auto pb-3 pb-1">
            <div className="md:hidden">
              <BackButton />
            </div>
          </div>
          {data.breadcrumbs && (
            <div className="py-4 max-sm:hidden">
              <AccountBreadcrumb items={data.breadcrumbs} />
            </div>
          )}
          <div className="grid lg:grid-cols-[2fr_1fr] items-start gap-5 pb-4 md:py-4">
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
                  <div className="flex flex-col gap-2">
                    {(() => {
                      // 1. Normalize: Force into an array of paragraphs
                      const paragraphs = Array.isArray(data.description)
                        ? data.description
                        : data.description.split(/\n+/).filter(Boolean);

                      const hasMore =
                        paragraphs.length > 1 || paragraphs[0].length > 150;

                      return (
                        <div className="flex flex-col gap-2">
                          {isDescriptionExpanded ? (
                            <>
                              {/* Expanded State: Show all paragraphs in full */}
                              {paragraphs.map((p, i) => (
                                <p
                                  key={i}
                                  className="text-black/70 text-xs leading-relaxed"
                                >
                                  {p}
                                </p>
                              ))}
                            </>
                          ) : (
                            <>
                              {/* Collapsed State: Show only first paragraph (truncated if needed) */}
                              <p className="text-black/70 text-xs leading-relaxed">
                                {paragraphs[0].length > 150
                                  ? `${paragraphs[0].substring(0, 300)}...`
                                  : paragraphs[0]}
                              </p>
                            </>
                          )}

                          {/* Toggle Button: Only show if there's more to read */}
                          {hasMore && (
                            <button
                              onClick={() =>
                                setIsDescriptionExpanded(!isDescriptionExpanded)
                              }
                              className="text-left !text-[#E48109] !text-[14px] font-bold uppercase cursor-pointer hover:opacity-80 transition-opacity"
                            >
                              {isDescriptionExpanded
                                ? "READ LESS"
                                : "READ MORE"}
                            </button>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}

                {data.highlights && data.highlights.length > 0 && (
                  <div className="mt-4">
                    <h2 className="text-lg font-semibold">Highlights</h2>
                    <div className="flex flex-col gap-4 mt-3 -ml-2">
                      {data.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-10 h-10 relative mr-2">
                            <Image
                              src="/icons/orange-tick.svg"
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

                <div className="py-4">
                  <CTAButtonV2
                    text="Book My Experience"
                    variant="orange"
                    onClick={handleBookClick}
                    showAnimation={true}
                    className="!min-h-[40px] !py-2"
                  />
                </div>

                <div className="border-t border-black/10 my-1"></div>

                {(data.essentials && data.essentials.length > 0) ||
                (data.amenities && data.amenities.length > 0) ||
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
                    {data.amenities && data.amenities.length > 0 && (
                      <>
                        <div className="mt-2 grid grid-cols-2 items-center gap-3">
                          {data.amenities?.map((item, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <div
                                className="w-7 h-7 flex-shrink-0"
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
                    {data.essentials && data.essentials.length > 0 && (
                      <>
                        <h3 className="text-lg font-medium py-3 ">
                          Essentials
                        </h3>
                        <div className="grid grid-cols-2 items-center gap-3">
                          {data.essentials?.map((item, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <div
                                className="w-7 h-7 flex-shrink-0"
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
                            <div key={index} className="flex items-start gap-3">
                              <div
                                className="w-7 h-7 flex-shrink-0"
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
            <div className="w-full flex flex-col items-center py-10">
              <div className="w-full lg:max-w-[1100px] lg:mx-auto">
                <h2 className="text-2xl font-semibold pb-6 text-center">
                  See this Stay on Map
                </h2>

                {/* Scrollable wrapper – horizontal swipe on mobile, normal on desktop */}
                <div
                  ref={stayMapRef}
                  onTouchStart={() => setShowDragHint(false)}
                  onMouseDown={() => setShowDragHint(false)}
                  onScroll={handleStayMapScroll}
                  className="relative overflow-x-auto lg:overflow-x-visible overflow-y-hidden snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                  {/* Drag hint – mobile only, hides on scroll, reappears when stopped */}
                  {showDragHint && (
                    <div
                      className="pointer-events-none absolute z-50 lg:hidden"
                      style={{
                        left: stayMapScrollLeft,
                        width: "100vw",
                        top: "75%",
                        transform: "translateY(-50%)",
                      }}
                    >
                      <div className="flex flex-col items-center gap-1 mx-auto w-fit">
                        <Image
                          src="/images/drag.gif"
                          alt="Drag to explore"
                          width={150}
                          height={150}
                          unoptimized
                        />
                        <span className="text-white text-sm font-medium tracking-wide drop-shadow">
                          Drag to Explore
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex min-w-max lg:min-w-0 lg:block snap-center">
                    <div className="relative w-[1100px] lg:w-full h-[700px] border border-gray-300 rounded-md bg-white overflow-hidden">
                      <Image
                        src="/images/maps-and-directions-images/bottom-map-border.png"
                        alt=""
                        width={1400}
                        height={120}
                        className="absolute top-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                      />
                      <Image
                        src="/images/maps-and-directions-images/map-final.png"
                        alt={data.mapAlt || "Resort Map"}
                        fill
                        className="object-cover"
                        priority
                      />
                      <Image
                        src="/images/maps-and-directions-images/top-map-border.png"
                        alt=""
                        width={1400}
                        height={20}
                        className="absolute bottom-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                      />

                      {/* Static cabin labels */}
                      {STAY_MAP_PINS.map((pin) => {
                        const active = isActivePin(pin.path);
                        const hasPath = Boolean(pin.path);
                        const showBelow = pin.labelPosition === "below";
                        return (
                          <Link
                            key={`${pin.label}-${pin.left}-${pin.top}`}
                            href={pin.path || "#"}
                            className={`absolute cursor-pointer hover:scale-105 transition-transform duration-200 ${
                              active
                                ? "z-50"
                                : "z-10 hover:z-50 focus-visible:z-50"
                            }`}
                            aria-disabled={!hasPath}
                            onClick={(e) => {
                              if (!hasPath) e.preventDefault();
                            }}
                            style={{
                              left: pin.left,
                              top: pin.top,
                              transform: "translate(-50%, -100%)",
                            }}
                          >
                            <div className="relative flex items-center justify-center">
                              <Image
                                src="/icons/location.svg"
                                alt={pin.label}
                                width={26}
                                height={26}
                                className="peer relative z-10 brightness-0 invert drop-shadow-[0_0_12px_#2EE6A6]"
                              />
                              {!showBelow && (
                                <div
                                  className={`pointer-events-none absolute z-40 left-1/2 -translate-x-1/2 -top-9 text-white text-sm font-medium px-4 py-1.5 rounded-full uppercase whitespace-nowrap transition-opacity duration-200 ${
                                    active
                                      ? "opacity-100"
                                      : "opacity-0 peer-hover:opacity-100"
                                  }`}
                                  style={{
                                    backgroundColor: pin.color,
                                    boxShadow: `0 10px 25px ${pin.color}55`,
                                  }}
                                >
                                  {pin.label}
                                </div>
                              )}
                              {showBelow && (
                                <div
                                  className={`pointer-events-none absolute z-40 left-1/2 -translate-x-1/2 top-7 text-white text-sm font-medium px-4 py-1.5 rounded-full uppercase whitespace-nowrap transition-opacity duration-200 ${
                                    active
                                      ? "opacity-100"
                                      : "opacity-0 peer-hover:opacity-100"
                                  }`}
                                  style={{
                                    backgroundColor: pin.color,
                                    boxShadow: `0 10px 25px ${pin.color}55`,
                                  }}
                                >
                                  {pin.label}
                                </div>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FAQ SECTION */}
          <section className="w-full max-w-[1200px] mx-auto pb-20">
            <div className="text-center mb-10">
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
