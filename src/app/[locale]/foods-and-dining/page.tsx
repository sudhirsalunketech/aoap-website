"use client";
import { CarouselWithDescriptionCard } from "@/components/common/CarouselWithDescriptionCard";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import CTAButton from "@/components/ui/CTAButton";
import { COLORS } from "@/constants/colors";
import styles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React from "react";
import FoodSectionData, {
  foodSections,
  foodSectionTypes,
} from "./foodSections.data";

const FoodSection = () => {
  return (
    <>
      <HeroHeaderSectionV2
        bgImage="/images/adventure-food.png"
        heading="All-Inclusive Food and Dining at AOAP."
      >
        <div className="max-w-4xl mx-auto text-center bg-white p-8 rounded-t-[40px]">
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4">
            <span className="text-[#f2a94a]"> Hungry?</span> We&apos;ve got you
            covered.
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mt-3">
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
          className={`${styles.grungeContainer} relative grid grid-cols-1 md:grid-cols-2 justify-between items-center min-h-96 py-12 px-6 md:px-20 mx-4 md:mx-16 my-16`}
          style={{
            backgroundColor: COLORS.dARKMOSSGREEN,
            backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
          }}
        >
          {/* Left Section */}
          <div className="flex flex-col justify-center items-start p-2 px-[50px]">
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

          {/* Right Section */}
          <div className="grid grid-cols-3 gap-x-6 gap-y-12 z-10">
            {FoodSectionData.map((item: foodSectionTypes, index) => (
              <div
                key={index}
                // Changed h-[120px] to min-h-[130px] to accommodate wrapped text
                className="relative w-full min-h-[130px] rounded-[10px] border border-white/60 overflow-visible shadow-xl flex flex-col items-center justify-end pb-4 px-3"
              >
                {/* Image Container */}
                <div className="absolute -top-12 w-[110px] h-[110px]">
                  {/* Marker Lines */}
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
                    className="object-contain drop-shadow-lg"
                  />
                </div>

                {/* Title - Using leading-tight and pt to clear the image space */}
                <h4 className="text-white text-center font-['Syne'] font-medium text-[18px] leading-[1.2] max-w-[110px] whitespace-pre-line my-2 mt-12">
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
        <div
          className="border border-[#F4C99B] rounded-2xl p-5 max-w-4xl mx-auto mt-4 h-24"
          style={{ backgroundColor: COLORS.creamWhite }}
        >
          {/* Each booking includes */}
          <div className="flex items-start gap-3 mb-4 gap-4">
            <Image
              src="/images/megaphone.gif"
              alt="megaphone icon "
              width={36}
              height={36}
            />
            <div>
              <p className="font-semibold text-sm">Please Note:</p>
              <h3 className="font-semibold text-sm">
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
      <section className="flex flex-col justify-center items-center py-20 mb-14 gap-10">
        <div
          className="border border-[#F4C99B] rounded-2xl p-5 max-w-5xl mx-auto h-26"
          style={{ backgroundColor: COLORS.creamWhite }}
        >
          {/* Each booking includes */}
          <div className="flex items-start gap-3 mb-4 gap-4">
            <Image
              src="/images/megaphone.gif"
              alt="megaphone icon "
              width={36}
              height={36}
            />
            <div>
              <p className="font-semibold text-sm">Please Note:</p>
              <h3 className="font-semibold text-sm">
                <ul className={styles.decimalList}>
                  <li>
                    Dining hours may vary seasonally or during special events.
                    Any changes will be communicated in advance to ensure you
                    can plan accordingly.
                  </li>
                  <li>
                    Our menu&apos;s rotate on a 2 weeks basis. If you would like
                    to know our updated menu, please call us at (888) 660-4620
                  </li>
                </ul>
              </h3>
            </div>
          </div>
        </div>
        <div className="relative px-1 w-full max-w-[1920px]">
          <div className="overflow-hidden rounded-3xl">
            <Image
              src={
                "/images/adventure-food-images/adventrue-food-group-image.png"
              }
              alt="Adventrue Food Group-Image"
              height={833}
              width={1920}
            />
          </div>
          <div className="absolute -bottom-24 left-[30%] w-[550px] h-[197px]">
            <Image
              src={"/images/maps-and-directions-images/top-map-border.png"}
              alt=""
              width={550}
              height={100}
            />
            <div className=" grid grid-cols-2 gap-4 justify-between item-center p-4 bg-white shadow-sm">
              <div className="flex-1 gap-4">
                <h4 className="font-['Syne'] font-semibold text-[24px] leading-[30px] text-[#494745] mb-1">
                  Dining Hours
                  <br /> & Location
                </h4>
                <p className="text-[#494745] font-['Poppins'] font-normal text-[14px]">
                  All meals are served at our main dining area. Hours may vary
                  by season and special events.
                </p>
              </div>
              {/* Right Column: Schedule */}
              <div className="flex-1">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-[#FAF9F3] px-4 py-2 rounded-lg mb-6">
                  <span className="text-lg">🕒</span>
                  <span className="text-[12px] font-bold uppercase tracking-widest text-[#494745]">
                    Hours of Operation
                  </span>
                </div>

                {/* List */}
                <ul className="space-y-3 text-[#494745] font-['Poppins'] text-[15px]">
                  <li className="flex gap-2">
                    <span className="opacity-50">•</span>
                    <span>Breakfast: 7 AM &ndash; 10 AM</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="opacity-50">•</span>
                    <span>Lunch: 12 PM &ndash; 3 PM</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="opacity-50">•</span>
                    <span>Dinner: 5 PM &ndash; 9 PM</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flex justify-center items-center w-full">
        <div className="flex flex-col justify-center items-center gap-8 max-w-[1440px] w-full px-6">
          <h3 className="font-['Syne'] font-semibold text-[70px] text-center whitespace-nowrap">
            Come <span className="text-[#F5A039]">Hungry.</span>
            Leave <span className="text-[#F5A039]">Happy.</span>
          </h3>
          <p className="text-[#000000] font-['Poppins'] font-normal text-[14px] text-center">
            Your next adventure isn&apos;t just about the ride — it&apos;s about
            the full experience. Book your stay <br /> and enjoy all-inclusive
            dining that keeps you fueled from morning to night.
          </p>

          <div className="flex items-center justify-center mx-35">
            <Image
              src={"/images/orange-line.png"}
              alt=""
              width={1440}
              height={100}
            />
          </div>
          <CTAButton
            text={"Book My Experience"}
            isMobile={false}
            className="h-[44px] "
          />
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
};

export default FoodSection;
