"use client";
import { CarouselWithDescriptionCard } from "@/components/common/CarouselWithDescriptionCard";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import CTAButton from "@/components/ui/CTAButton";
import { COLORS } from "@/constants/colors";
import { useMobile } from "@/hooks/useMobile";
import styles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React from "react";
import FoodSectionData, {
  foodSections,
  foodSectionTypes,
} from "./foodSections.data";

const FoodSection = () => {
  const isMobile = useMobile();

  return (
    <>
      <HeroHeaderSectionV2
        bgImage="/images/adventure-food.png"
        heading="All-Inclusive Food and Dining at AOAP."
      >
        <div className="max-w-4xl mx-auto text-center bg-white p-6 md:p-8 rounded-t-[30px] md:rounded-t-[40px]">
          <h2 className="text-3xl md:text-5xl font-bold text-[#333] mb-4">
            <span className="text-[#f2a94a]"> Hungry?</span> We&apos;ve got you
            covered.
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed mt-3 px-2">
            At America&apos;s Outdoor Adventure Park, food is part of the
            experience. Whether you&apos;re gearing up for a full-throttle day
            or winding down after the ride, our all-inclusive dining keeps you
            fueled, refreshed, and ready for what&apos;s next — from easy
            mornings to sit-down dinners worth savoring.
          </p>
        </div>
      </HeroHeaderSectionV2>

      <section className="flex flex-col gap-4">
        <div
          className={`${styles.grungeContainer} relative flex flex-col md:grid md:grid-cols-2 justify-between items-center min-h-96 py-12 px-6 md:px-20 md:mx-4 md:mx-16 my-8 md:my-16 md:rounded-xl md:rounded-none`}
          style={{
            backgroundColor: COLORS.dARKMOSSGREEN,
            backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
          }}
        >
          {/* Left Section */}
          <div className="flex flex-col justify-center items-start p-2 md:px-[50px] mb-12 md:mb-0">
            <h3 className="font-['Syne'] font-semibold text-[24px] leading-[30px] text-[#F5A039] mb-4">
              What&apos;s Included?
            </h3>
            <p className="text-[#FFFFFF] font-['Poppins'] font-normal text-[14px]">
              Dining Included With Every Stay. Meals are included as part of
              your all-inclusive experience. Menu offerings may vary seasonally.
              <br />
              <br />
              AOAP dining is built around your day — easy mornings, convenient
              lunches, and sit-down dinners that bring everyone together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-16 md:gap-y-12 z-10 w-full md:w-auto">
            {FoodSectionData.map((item: foodSectionTypes, index) => (
              <div
                key={index}
                className="relative w-full min-h-[130px] rounded-[10px] border border-white/60 overflow-visible shadow-xl flex flex-col items-center justify-end pb-4 px-3"
              >
                <div className="absolute left-0 md:left-1/6 -top-12 w-[110px] h-[110px]">
                  <div className="absolute w-[40px] h-[40px] -top-7 -right-7 opacity-100">
                    <Image
                      src="/images/marker-lines.png"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-contain drop-shadow-lg rounded-xl"
                  />
                </div>
                <h4 className="text-white text-center font-['Syne'] font-medium text-[18px] leading-[1.2] max-w-[110px] whitespace-pre-line my-2 mt-12">
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Note Box */}
        <div
          className="border border-[#F4C99B] rounded-2xl p-5 max-w-4xl mx-4 md:mx-auto mt-4 md:h-24"
          style={{ backgroundColor: COLORS.creamWhite }}
        >
          <div className="flex items-start gap-4">
            <Image
              src="/images/megaphone.gif"
              alt="megaphone icon "
              width={36}
              height={36}
              className="flex-shrink-0"
            />
            <div>
              <p className="font-semibold text-sm">Please Note:</p>
              <h3 className="font-semibold text-sm leading-snug">
                Due to State laws, Alcoholic Beverages (beer, wine, standard
                cocktails) are not included in the all-inclusive package but
                still available for purchase
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section>
        {foodSections.map((section, index) => (
          <CarouselWithDescriptionCard
            key={index}
            title={section.title}
            subtitle={section.subtitle}
            description={section.description}
            hilightsTitle={section.hilightsTitle}
            highlights={section.highlights}
            images={section.images}
            carouselPosition={section.carouselPosition}
            autoScroll={section.autoScroll}
          />
        ))}
      </section>

      <section className="flex flex-col justify-center items-center py-12 md:py-20 mb-14 gap-10">
        <div
          className="border border-[#F4C99B] rounded-2xl p-5 max-w-5xl mx-4 md:mx-auto"
          style={{ backgroundColor: COLORS.creamWhite }}
        >
          <div className="flex items-start gap-4">
            <Image
              src="/images/megaphone.gif"
              alt="megaphone icon "
              width={36}
              height={36}
              className="flex-shrink-0"
            />
            <div>
              <p className="font-semibold text-sm">Please Note:</p>
              <div className="font-semibold text-sm">
                <ul className={`${styles.decimalList} space-y-2`}>
                  <li>
                    Dining hours may vary seasonally or during special events.
                    Any changes will be communicated in advance.
                  </li>
                  <li>
                    Our menus rotate on a 2 weeks basis. For updates, call us at
                    (888) 660-4620.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="relative px-4 md:px-1 w-full max-w-[1920px]">
          <div className="overflow-hidden rounded-3xl">
            <Image
              src="/images/adventure-food-images/adventrue-food-group-image.png"
              alt="Adventure Group"
              height={833}
              width={1920}
              className="object-cover min-h-[400px] md:min-h-auto"
            />
          </div>
          <div className="relative md:absolute md:-bottom-24 md:left-[30%] w-full md:w-[550px] mt-[-50px] md:mt-0 z-20 flex justify-center">
            <div className="w-[90%] md:w-full">
              {" "}
              <div className="hidden md:block">
                <Image
                  src={"/images/maps-and-directions-images/top-map-border.png"}
                  alt=""
                  width={550}
                  height={100}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-between items-center p-6 md:p-4 bg-white shadow-xl rounded-3xl md:rounded-none">
                <div className="flex-1 text-center md:text-left">
                  {" "}
                  {/* Center text on mobile */}
                  <h4 className="font-['Syne'] font-semibold text-[24px] leading-[30px] text-[#494745] mb-2">
                    Dining Hours
                    <br className="hidden md:block" /> & Location
                  </h4>
                  <p className="text-[#494745] font-['Poppins'] font-normal text-[14px]">
                    All meals are served at our main dining area.
                  </p>
                </div>
                <div className="flex-1 flex flex-col items-center md:items-start">
                  {" "}
                  {/* Center list on mobile */}
                  <div className="inline-flex items-center gap-2 bg-[#FAF9F3] px-3 py-1.5 rounded-lg mb-4">
                    <span className="text-lg">🕒</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#494745]">
                      Hours of Operation
                    </span>
                  </div>
                  <ul className="space-y-2 text-[#494745] font-['Poppins'] text-[14px] text-left">
                    <li className="flex gap-2">
                      <span>• Breakfast: 7 AM - 10 AM</span>
                    </li>
                    <li className="flex gap-2">
                      <span>• Lunch: 12 PM - 3 PM</span>
                    </li>
                    <li className="flex gap-2">
                      <span>• Dinner: 5 PM - 9 PM</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex justify-center items-center w-full pb-20">
        <div className="flex flex-col justify-center items-center gap-6 md:gap-8 max-w-[1440px] w-full px-6">
          <h3 className="font-['Syne'] font-semibold text-[32px] md:text-[70px] text-center leading-tight">
            Come <span className="text-[#F5A039]">Hungry.</span>
            <br className="md:hidden" />
            Leave <span className="text-[#F5A039]">Happy.</span>
          </h3>
          <p className="text-[#000000] font-['Poppins'] font-normal text-[14px] text-center max-w-2xl">
            Your next adventure isn&apos;t just about the ride — it&apos;s about
            the full experience. Book your stay and enjoy all-inclusive dining.
          </p>

          <div className="w-full flex items-center justify-center opacity-50 md:opacity-100">
            <Image
              src="/images/orange-line.png"
              alt=""
              width={1440}
              height={100}
              className="w-full h-auto"
            />
          </div>
          <CTAButton
            text={"Book My Experience"}
            isMobile={false}
            className="h-[48px] px-8"
          />
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
};

export default FoodSection;
