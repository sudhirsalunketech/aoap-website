"use client";
import React from "react";
import ActivityCardWithHover from "@/components/activities/ActivityCardWithHover";
import { CardData } from "@/lib/constants/activitiesData";
import Image from "next/image";
import Link from "next/link";
import { COLORS } from "@/constants/colors";
import { useMobile } from "@/hooks/useMobile";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { useRouter } from "@/i18n/navigation";
import smokeAnimation from "../../../public/icons/smoke.json";

type InfoCard = {
  iconSrc: string;
  iconAlt: string;
  title: string;
  description: string;
};

const DineLikePro = () => {
  const isMobile = useMobile();
  const router = useRouter();

  const downloadUrl = `${process.env.NEXT_PUBLIC_S3_BASE_URL}/food_menu.pdf`;

  // Shared divider style to ensure consistency
  const dividerStyle = {
    width: "1.5px",
    minWidth: "1.5px",
    maxWidth: "1.5px",
    flexShrink: 0,
    boxSizing: "border-box" as const,
    background: `linear-gradient(to bottom, ${COLORS.lightOrange200}, ${COLORS.brandOrange}, ${COLORS.lightOrange200})`,
  };

  const foodCards: CardData[] = [
    {
      image: "/images/food-section-images/image-1.jpg",
      title: "Fuel Up",
      optionalLine: "(Breakfast)",
      subtitle: "Easy Morning Starts",
      description:
        "A fresh continental spread featuring pastries, bagels, fruit, and yogurt to power your first adventure of the day.",
      hideSubtitleAndCTA: false,
      hideCTA: true,
    },
    {
      image: "/images/food-section-images/image-2.png",
      title: "Stay Moving",
      optionalLine: "(To-Go Lunch)",
      subtitle: "Trail-Ready Nutrition",
      description:
        "Adventure doesn't pause—and neither do we. Enjoy fresh wraps and bowls packed daily to go wherever the trail takes you.",
      hideSubtitleAndCTA: false,
      hideCTA: true,
    },
    {
      image: "/images/food-section-images/image-3.png",
      title: "Reward the Ride",
      optionalLine: "(3-Course Dinner)",
      subtitle: "Signature Sit-Down Experience",
      description:
        "Unwind with a rotating, chef-inspired menu featuring comfort classics and seasonal flavors in a relaxed, welcoming atmosphere.",
      hideSubtitleAndCTA: false,
      hideCTA: true,
    },
  ];

  const infoCards: InfoCard[] = [
    {
      iconSrc: "/icons/rotating-menu.svg",
      iconAlt: "Menu",
      title: "Rotating Menus",
      description:
        "Our menus rotate every 2 weeks to ensure variety and seasonal freshness.",
    },
    {
      iconSrc: "/icons/dietary-options.svg",
      iconAlt: "Dietary Options",
      title: "Dietary Options",
      description:
        "Vegetarian-friendly and health-conscious choices are always available upon request.",
    },
    {
      iconSrc: "/icons/dining-hours.svg",
      iconAlt: "Dining Hours",
      title: "Dining Hours",
      description: "Breakfast (7-10 AM), Lunch (12-3 PM), and Dinner (5-9 PM).",
    },
    {
      iconSrc: "/icons/refreshment-center.svg",
      iconAlt: "Refreshment Center",
      title: "Refreshment Center",
      description:
        "All meals and standard drinks are included; alcoholic beverages are available for separate purchase.",
    },
  ];

  return (
    <section className="w-screen">
      <div
        className={`py-8 sm:py-12 lg:py-16 px-4 sm:px-6 ${isMobile ? "" : "pl-90"} mx-auto`}
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[var(--brand-black)] pb-3 text-center">
          Dine Like a Pro, Ride Like a Legend
        </h2>
        <p className="text-xs sm:text-sm mx-auto pb-6 sm:pb-8 text-center px-4 sm:px-0">
          At AOAP, food is part of the adventure. Your stay includes unlimited
          breakfast, lunch, and{" "}
          <span className="hidden sm:inline">
            <br />
          </span>{" "}
          signature 3-course dinners crafted to keep you at peak performance and
          reward you after
          <span className="hidden sm:inline">
            <br />
          </span>{" "}
          a day on the trails.
        </p>

        {/* Food Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-x-8 gap-y-6 px-4 sm:px-6 lg:px-10">
          {foodCards.map((card, index) => (
            <ActivityCardWithHover
              key={index}
              card={card}
              cardId={`food-card-${index}`}
            />
          ))}
        </div>

        {/* Plan Your Plate Section */}
        <div className="mt-8 sm:mt-12 lg:mt-16 px-4 sm:px-8 lg:px-20">
          <div className="flex flex-col lg:grid lg:grid-cols-[1.2fr_auto_3fr] gap-6 lg:items-stretch">
            {/* Left Section - Plan Your Plate */}
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl text-[var(--brand-black)]">
                Plan Your Plate
              </h3>
              <p className="text-xs sm:text-sm text-[var(--brand-black)]">
                Want a closer look at what&apos;s cooking? Download our current
                rotating menu to see our selection of breakfast favorites,
                trail-ready lunches, and 3-course dinners.
              </p>
              <Link
                href={downloadUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 mt-2 w-fit mx-auto sm:mx-0 cursor-pointer font-medium text-black"
              >
                <Image
                  src="/icons/download-file.svg"
                  alt="Download"
                  width={20}
                  height={20}
                />
                Download Current Menus
              </Link>
            </div>

            {/* Vertical Divider - Only show on desktop */}
            <div
              className="hidden lg:block self-stretch flex-shrink-0"
              style={dividerStyle}
            />

            {/* Right Section - Information Cards */}
            <div className="grid grid-cols-2 lg:flex lg:gap-6 gap-4 sm:gap-6">
              {infoCards.map((card, index) => (
                <React.Fragment key={index}>
                  <div className="flex flex-col items-center text-center gap-3 sm:gap-4 lg:flex-1">
                    <Image
                      src={card.iconSrc}
                      alt={card.iconAlt}
                      width={40}
                      height={40}
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-[var(--brand-black)] mb-1">
                        {card.title}
                      </h4>
                      <p className="text-[10px] sm:text-xs text-[var(--gray-333)] mt-1">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  {/* Vertical dividers - only show on desktop */}
                  {index < infoCards.length - 1 && (
                    <div
                      className="hidden lg:block self-stretch flex-shrink-0"
                      style={dividerStyle}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="relative w-screen md:mt-8">
        <Image
          src="/images/activities/food-and-dining.png"
          alt="Food and Dining"
          width={1920}
          height={1080}
          className="w-full h-auto object-cover object-top max-h-[400px] sm:max-h-[500px] lg:max-h-[500px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0.17deg, rgba(0, 0, 0, 0.2) 12.01%, rgba(0, 0, 0, 0.3) 23.66%, rgba(0, 0, 0, 0.4) 35.39%, rgba(0, 0, 0, 0.7) 54.51%, rgba(23, 31, 31, 0.5) 68.11%, rgba(0, 0, 0, 0.3) 79.47%, rgba(0, 0, 0, 0.2) 89.69%)",
          }}
        />
        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col gap-2 items-center justify-center text-center px-4 sm:px-6 lg:px-8 z-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
            Where Adventure Stories Get Shared
          </h2>
          <p className="text-sm text-white w-full mx-auto px-10 md:w-[40%]">
            Dining at AOAP is about more than just a meal; it&apos;s where you
            swap trail stories and recharge for tomorrow&apos;s thrills.
          </p>
          <CTAButtonV2
            text="View the Full Dining Experience"
            variant="white"
            iconSrc="/images/svg/car.svg"
            showAnimation={true}
            hoverAnimation={smokeAnimation}
            className="!text-xs !min-h-[10px] !pl-4 !bg-white !text-[var(--brand-black)] hover:!bg-[var(--brand-black)] hover:!text-white !border !border-[var(--brand-orange)]"
            onClick={() => {
              router.push("/foods-and-dining");
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default DineLikePro;
