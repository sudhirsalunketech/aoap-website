"use client";
import ActivityCard from "@/components/amenities/ActivityCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import HeroHeadderSection from "@/components/common/HeroHeadderSection";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import React from "react";
import { FeatureCard, featureData } from "./data";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";

const GroupBooking = () => {
  return (
    <>
      <HeroHeaderSectionV2
        bgImage="/images/group-booking-image.png"
        heading="Corporate Retreats with Unforgettable Moments"
      >
        {/* Optional: Add the specific orange sketch effect if HeroHeadderSection supports children */}
        <div className="flex gap-4 w-[965px] mx-auto text-center bg-white p-8 rounded-t-[40px] ">
          <div>
            <h2 className="text-[42px] mb-4 whitespace-nowrap mr-10">
              The All-Inclusive{" "}
              <span className="text-[#E48109]">Corporate Event</span>{" "}
              Destination
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mt-3">
              Take your team beyond the boardroom. AOAP offers a one-of-a-kind
              corporate event experience where outdoor adventure meets
              resort-level comfort — with all-inclusive dining, premium
              amenities, and experiences built to energize, connect, and
              inspire.
            </p>
            <CTAButtonV2 text={"Book MY Experience"} />
          </div>
        </div>
      </HeroHeaderSectionV2>
      <section
        className="relative min-h-screen bg-cover bg-no-repeat w-full bg-[#2D4739] my-10 p-6 w-[1920]"
        style={{
          backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
        }}
      >
        <div className="absolute -top-10 left-0">
          <Image
            src={"/images/svg/itineraries/green-border.svg"}
            width={1920}
            height={100}
            alt=""
          />
        </div>
        <div className="flex flex-col justify-center max-w-5xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-white text-center font-['Syne'] font-medium text-[42px]">
              Why AOAP for Corporate Events?
            </h2>
            <p className="text-white text-center font-['poppins'] text-[14px]">
              Whether you&apos;re hosting a leadership retreat, team-building
              day, or client experience, AOAP makes planning effortless — with
              immersive activities, elevated hospitality, and a setting that
              feels like a true escape.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            {featureData.map((item: FeatureCard, index) => (
              <div key={index} className="mt-6">
                <ActivityCard
                  image={item.imageUrl}
                  title={item.title}
                  subtitle={""}
                  description={item.description}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-10 left-0 rotate-180">
          <Image
            src={"/images/svg/itineraries/green-border.svg"}
            width={1920}
            height={100}
            alt=""
          />
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
};

export default GroupBooking;
