"use client";
import { CarouselWithDescriptionCard } from "@/components/common/CarouselWithDescriptionCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import { COLORS } from "@/constants/colors";
import { useMobile } from "@/hooks/useMobile";
import styles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import smokeAnimation from "../../../../public/icons/smoke.json";
import FoodSectionData, {
  foodSections,
  foodSectionTypes,
} from "./foodSections.data";

const FoodSection = () => {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const onClick = () => {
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
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <HeroHeaderSectionV2
        bgImage="/images/adventure-food.png"
        heading="All-Inclusive Food and Dining at AOAP."
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      >
        <div className="max-w-4xl mx-auto text-center bg-white p-6 md:p-8 rounded-t-[30px] md:rounded-t-[40px]">
          <h2
            className={`text-3xl md:text-2xl font-semibold  mb-4 ${styles.brandBlackText}`}
          >
            <span className={styles.brandOrange200Text}> Hungry?</span>{" "}
            We&apos;ve got you covered.
          </h2>
          <p
            className={`text-base md:text-md leading-relaxed mt-3 px-2 ${styles.brandBlackText}`}
          >
            At America&apos;s Outdoor Adventure Park, food is part of the
            experience. Whether you&apos;re gearing up for a full-throttle day
            or winding down after the ride, our all-inclusive dining keeps you
            fueled, refreshed, and ready for what&apos;s next — from easy
            mornings to sit-down dinners worth savoring.
          </p>
        </div>
      </HeroHeaderSectionV2>

      <section className="flex flex-col justify-between gap-4">
        <div
          className={`${styles.grungeContainer} relative flex flex-col md:grid md:grid-cols-2 justify-center items-center py-8 md:py-12 px-6 md:px-20 md:mx-4 md:mx-16 my-8 md:my-16 !md:rounded-xl gap-6`}
          style={{
            backgroundColor: COLORS.dARKMOSSGREEN,
            backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
          }}
        >
          {/* Left Section - Tighter margins and removed justify-between */}
          <div className="flex flex-col items-start gap-4 p-4 mb-8 md:mb-0">
            <h3
              className={`font-['Syne'] font-semibold text-2xl leading-[30px] ${styles.brandOrangeText}`}
            >
              What&apos;s Included?
            </h3>
            <div
              className={`flex flex-col gap-4 ${styles.whiteText} font-['Poppins'] font-light text-sm`}
            >
              Your all-inclusive rate covers:
              <ul className={`font-semibold ${styles.decimalList}`}>
                <li> Daily breakfast, lunch, and dinner</li>
                <li> Standard non-alcoholic beverages</li>
                <li> Snacks and grab-and-go options</li>
              </ul>
              <p className="max-w-md">
                We focus on variety, quality, and flexibility—so whether
                you&apos;re heading out for a full day of riding or winding down
                in the evening, there&apos;s always something available.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-16 md:gap-y-12 z-10 w-full md:w-auto">
            {FoodSectionData.map((item: foodSectionTypes, index) => (
              <div
                key={index}
                className="relative w-full md:min-h-34 min-h-14 rounded-md border border-white/60 overflow-visible shadow-xl flex flex-col items-center justify-end pb-4 px-3"
              >
                <div className="absolute left-0 md:left-1/6 -top-12 w-22 h-20 md:w-28 md:h-28">
                  <div className="absolute w-14 h-14 -top-8 -right-8">
                    <Image
                      src="/images/marker-lines-2.gif"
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
                <h4
                  className={`${styles.whiteText} text-center font-['Syne'] font-medium text-lg leading-tight my-2 md:mt-12`}
                >
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Note Area 1: Dining Information */}
        <div className={`${styles.noteBox}`}>
          <div className="flex items-start gap-4">
            <Image
              src="/images/megaphone.gif"
              alt="megaphone icon"
              width={36}
              height={36}
              className="flex-shrink-0 mt-1"
            />
            <div className={`${styles.text} !font-semibold`}>
              <h3 className={`!text-lg`}>Please Note:</h3>
              <p className="font-semibold">
                Due to State laws, Alcoholic Beverages (beer, wine, standard
                cocktails) are not included in the all-inclusive package but
                still available for purchase.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        {foodSections.map((section, index) => (
          <div className="mt-8 md:mb-0" key={index}>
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
            />{" "}
          </div>
        ))}
      </section>

      <section className="flex flex-col justify-center items-center py-12 md:py-20 mb-14 gap-10">
        {/* Note Area 2: Dining Information */}
        <div className={`${styles.noteBox} !font-semibold`}>
          <Image
            src="/images/megaphone.gif"
            alt="megaphone icon"
            width={40}
            height={40}
            className="flex-shrink-0"
          />
          <div className={`font-bold ${styles.text}`}>
            <h3 className={styles.strong}>Please Note:</h3>
            <ul className={styles.decimalList}>
              <li>
                Dining hours may vary seasonally or during special events. Any
                changes will be communicated in advance to ensure you can plan
                accordingly.
              </li>
              <li>
                Our menus rotate on a 2 weeks basis. If you would like to know
                our updated menu, please call us at{" "}
                <span className="font-semibold"> (888) 660-4620 .</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative px-4 md:px-1 w-full max-w-[1920px]">
          <div className="overflow-hidden rounded-3xl">
            <Image
              src="/images/adventure-food-images/adventrue-food-group-image.bmp"
              alt="Adventure Group"
              height={833}
              width={1920}
              className="object-cover min-h-[400px] md:min-h-auto"
            />
          </div>
          <div className="relative md:absolute md:-bottom-24 md:left-[30%] w-full md:w-[550px] mt-[-50px] md:mt-0 z-20 flex justify-center md:items-center">
            <div className=" relative w-[90%] md:w-full">
              <div className="absolute top-0 left-0 w-full -translate-y-[95%] pointer-events-none">
                <Image
                  src="/images/maps-and-directions-images/top-map-border.png"
                  alt=""
                  width={550}
                  height={100}
                  className="w-full h-auto block"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 justify-between items-center p-6 md:px-12 md:py-8 bg-white shadow-xl">
                {/* Left Side: Text Content */}
                <div className="text-center md:text-left">
                  <h4
                    className={`font-['Syne'] font-semibold text-2xl leading-tight mb-2 ${styles.brandBlackText}`}
                  >
                    Dining Hours
                    <br className="hidden md:block" /> & Location
                  </h4>
                  <p
                    className={`font-normal text-sm leading-relaxed ${styles.brandBlackText}`}
                  >
                    All meals are served at our main dining area.
                  </p>
                </div>

                {/* Right Side: Hours List */}
                <div className="flex flex-col items-start">
                  <div
                    className={`inline-flex items-center gap-2 bg-[#FAF9F3] px-3 py-1.5 rounded-lg mb-3 w-full ${styles.gradient}`}
                  >
                    <span className="text-base">🕒</span>
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${styles.brandBlackText}`}
                    >
                      Hours of Operation
                    </span>
                  </div>

                  <ul className={`${styles.decimalList}`}>
                    <li> Breakfast: 8 AM &ndash; 10 AM </li>
                    <li> Lunch: Grab and Go starting at 10 am </li>
                    <li> Dinner: 6 PM &ndash; 9 PM </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex justify-center items-center w-full pb-20">
        <div className="flex flex-col justify-center items-center gap-6 md:gap-8 max-w-[1440px] w-full px-6">
          <h3 className="font-['Syne'] font-semibold text-3xl md:text-7xl text-center leading-tight">
            Come <span className={styles.brandOrange200Text}>Hungry.</span>
            <br className="md:hidden" />
            Leave <span className={styles.brandOrange200Text}>Happy.</span>
          </h3>
          <p
            className={`font-normal text-sm text-center max-w-2xl ${styles.blackText}`}
          >
            Your next adventure isn&apos;t just about the ride — it&apos;s about
            the full experience. Book your stay and enjoy all-inclusive dining.
          </p>

          <div className="w-full flex items-center justify-center opacity-50 md:opacity-100 ">
            <Image
              src="/images/orange-line.png"
              alt=""
              width={1440}
              height={100}
              className="w-full h-auto"
            />
          </div>
          <CTAButtonV2
            text={"Book My Experience"}
            hoverAnimation={smokeAnimation}
            showAnimation
            className="h-[48px] px-8"
            onClick={onClick}
          />
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
};

export default FoodSection;
