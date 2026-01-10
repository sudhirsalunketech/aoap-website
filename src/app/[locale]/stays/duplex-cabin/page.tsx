"use client";
import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import React, { useState } from "react";
import Image from "next/image";
import MediaCarousel, { Media } from "@/components/amenities/mediaCarousel";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { amenitiesFaqItems } from "@/lib/constants/amenities-faq";
import CTAButton from "@/components/ui/CTAButton";
import smokeAnimation from "../../../../../public/icons/smoke.json";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

const Page = () => {
  const MEDIA_ITEMS_DATA: Media[] = [
    {
      src: "/images/cabin-images/cabin-image-4.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-5.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/discover-ways-to-stay.jpg",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-1.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-2.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
  ];

  const ESSENTIALS_LIST = [
    {
      icon: "/icons/air-conditioning.svg",
      text: "Air Conditioning",
    },
    {
      icon: "/icons/power-cable.svg",
      text: "Electricity",
    },
    {
      icon: "/icons/thermometer.svg",
      text: "Heat",
    },
    {
      icon: "/icons/wifi-rounded-border.svg",
      text: "Wifi",
    },
    {
      icon: "/icons/fan.svg",
      text: "Fan",
    },
    {
      icon: "/icons/bed.svg",
      text: "One king bed",
    },
  ];

  const SPECIALS_LIST = [
    {
      icon: "/icons/private-bathroom.svg",
      text: "Private Bathroom",
    },
    {
      icon: "/images/svg/bathtub.svg",
      text: "Private Shower",
    },
    {
      icon: "/images/svg/microwave.svg",
      text: "Microwave",
    },
    {
      icon: "/images/svg/fridge.svg",
      text: "Mini Fridge",
    },
    {
      icon: "/icons/monitor.svg",
      text: "TV",
    },
    {
      icon: "/icons/cables.svg",
      text: "Cable",
    },
  ];

  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(true);
  const [initialMediaIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<string>("Cabin Exteriors");
  const isMobile = useMobile();

  const TABS = [
    "Cabin Exteriors",
    "Cabin Interiors",
    "Amenities",
    "Floor Plan",
    "Bathroom",
    "Bed",
  ];

  return (
    <>
      {/* NAVBAR */}
      <div className="relative top-0 w-full z-50">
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

      {/* HERO + DETAILS */}
      <section className="relative pt-2 w-full min-h-screen amenities-details-bg">
        <div className="w-[90%] mx-auto">
          <AccountBreadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Stays", href: "/stays" },
              { label: "Stays Detail" },
            ]}
          />
          <div className="grid md: lg:grid-cols-[2fr_1fr] k items-start gap-5 py-4">
            <div className="lg:sticky top-4 self-start">
              {/* Tab Section */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {TABS.map((tab) => (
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

              <MediaCarousel
                mediaItems={MEDIA_ITEMS_DATA}
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                initialIndex={initialMediaIndex}
                isEmbedded
              />
            </div>

            <div>
              <div className="w-full flex flex-col gap-1 max-w-3xl mx-auto px-4 text-[#1A1A1A]">
                <h1 className="text-3xl font-semibold">Duplex Cabins</h1>

                <p className="resort-pool text-md font-medium text-black/70">
                  Cozy Comfort Meets Rustic Charm
                </p>

                <p className="text-black/70 text-xs leading-relaxed">
                  Discover the perfect blend of relaxation and convenience in
                  our Duplex Cabins. Ideal for families or groups, each unit
                  offers a cozy retreat with all the essentials. Enjoy peaceful
                  surroundings, comfortable accommodations, and a true
                  home-away-from-home experience.
                </p>

                <div className="bg-[#FFEBD2] border border-black/10 rounded-lg py-2 px-4">
                  <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                    <span className="text-sm">Check-in</span>
                    <span className="text-sm font-medium">15:00</span>
                  </div>
                  <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                    <span className="text-sm">Check-Out</span>
                    <span className="text-sm font-medium">12:00</span>
                  </div>
                  <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                    <span className="text-sm">Cabin Size</span>
                    <span className="text-sm font-medium">800 sq.Ft.</span>
                  </div>
                  <div className="flex justify-between border-b border-[#ECCEBB] py-2">
                    <span className="text-sm">Occupancy</span>
                    <span className="text-sm font-medium">
                      Std. 2 | Maximum 4
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm">Bed Type</span>
                    <span className="text-sm font-medium">King Size</span>
                  </div>
                </div>
                <div className="border-b border-black/10 py-2"></div>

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
                  <span className="!text-[70px] font-semibold">10</span>
                  <div className="mt-3">
                    <p className="text-sm !font-bold">% OFF*</p>
                    <p className="text-sm !font-bold">on Cabin Stays</p>
                  </div>
                </div>
                <div className="py-2">
                  <p className="text-black text-xs">
                    Save 10% on All Cabin Stays – Book online before{" "}
                    <span className="font-bold"> Sept 30th</span>.
                  </p>
                  <p className="text-black/70 text-xs pt-1">
                    We can&apos;t wait to welcome you to an adventure like no
                    other. Whether it&apos;s your first visit or your tenth,
                    there&apos;s always something new to discover.
                  </p>
                </div>

                <div>
                  <CTAButton
                    text="Book My Experience"
                    bgColor="#F5A039"
                    isMobile={isMobile}
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.open(
                          "https://www.campspot.com/book/americas-outdoor-adventure-park",
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }
                    }}
                    smokeAnimation={smokeAnimation}
                    showSmokeOnHover={true}
                  />
                </div>

                <div className="border-t border-black/10 my-1"></div>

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
                  <h3 className="text-lg font-medium py-3 ">Essentials</h3>

                  <div className="grid grid-cols-2 items-center gap-3">
                    {ESSENTIALS_LIST.map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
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

                  <h3 className="text-lg font-medium py-3">Specials</h3>

                  <div className="grid grid-cols-2 items-center gap-3">
                    {SPECIALS_LIST.map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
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
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto text-center flex flex-col items-center gap-4 py-10">
            <h2 className="text-2xl font-semibold">See this Stay on Map</h2>

            <Image
              src="/images/green-bg-map.png"
              alt="map"
              width={1000}
              height={1000}
              className="rounded-lg"
            />
          </div>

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
              <AccordionFAQ items={amenitiesFaqItems} />
            </div>
          </section>
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
};

export default Page;
