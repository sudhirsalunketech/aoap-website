"use client";
import ActivityCard from "@/components/amenities/ActivityCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import grundeBorderStyle from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React from "react";
import {
  categories,
  CategoryTypes,
  faqData,
  FeatureCard,
  featureData,
  provenAtScaleData,
} from "./data";
import styles from "./groupbooking.module.scss";
import RequestProposalSection from "./RequestProposalForm";

const GroupBooking = () => {
  return (
    <>
      <HeroHeaderSectionV2
        bgImage="/images/group-booking-image.png"
        heading="Corporate Events at AOAP"
      >
        {/* Optional: Add the specific orange sketch effect if HeroHeadderSection supports children */}
        <div className="max-w-4xl mx-auto text-center bg-white p-6 md:p-8 rounded-t-[30px] md:rounded-t-[40px]">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`text-3xl md:text-2xl font-semibold  mb-4 ${styles.brandBlackText}`}
              >
                The All-Inclusive{" "}
                <span className="text-[var(--brand-orange-200)]">
                  Corporate Event
                </span>{" "}
                Destination
              </h2>
              <p
                className={`text-base md:text-md leading-relaxed mt-3 px-2 ${styles.brandBlackText}`}
              >
                Take your team beyond the boardroom. AOAP offers a one-of-a-kind
                corporate event experience where outdoor adventure meets
                resort-level comfort — with all-inclusive dining, premium
                amenities, and experiences built to energize, connect, and
                inspire.
              </p>
            </div>
            <div>
              <CTAButtonV2
                text={"Request a Proposal"}
                onClick={() => {
                  const section = document.getElementById(
                    "RequestProposalSection"
                  );
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              />
            </div>
          </div>
        </div>
      </HeroHeaderSectionV2>

      <section
        className={`relative min-h-screen bg-cover bg-no-repeat w-full bg-[#2D4739] my-10 p-6 ${grundeBorderStyle.grungeContainer}`}
        style={{
          backgroundImage: `url('/images/svg/itineraries/lines.svg')`,
        }}
      >
        <div className="flex flex-col max-w-full mx-auto">
          <div className="flex flex-col gap-4 max-w-4xl mx-auto">
            <h2 className="text-white text-center font-['Syne'] font-medium text-3xl">
              Why AOAP for Corporate Events?
            </h2>
            <p className="text-white text-center text-sm max-w-lg">
              Whether you&apos;re hosting a leadership retreat, team-building
              day, or client experience, AOAP makes planning effortless — with
              immersive activities, elevated hospitality, and a setting that
              feels like a true escape.
            </p>
          </div>
          {/* Grid Container Adjusted for Figma Fidelity and Responsiveness */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-6 mt-16 px-4  mx-auto justify-items-center">
            {featureData.map((item: FeatureCard, index) => (
              <div
                key={index}
                className="w-full max-w-[420px] xl:max-w-[480px] flex flex-col items-center"
              >
                <ActivityCard
                  image={item.imageUrl}
                  title={item.title}
                  description={item.description}
                  hideSubtitleAndCTA={true}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="RequestProposalSection">
        <RequestProposalSection />
      </section>

      <section>
        <div className="flex flex-col items-center text-center max-w-[90%] mx-auto">
          <h3 className={styles["perfect-for-section-heading"]}>Perfect For</h3>
          <p className={`text-sm ${styles.blackbg}`}>
            Whether you&apos;re planning for 10 people or 200+, AOAP makes it
            seamless.
          </p>
          <div
            className={` mt-14 mx-auto grid grid-cols-3 md:grid-cols-5 gap-8 px-6 ${styles.container}`}
          >
            {categories.map((category: CategoryTypes, index) => (
              <div key={index} className={styles.card}>
                <Image
                  src={category.image}
                  width={40}
                  height={40}
                  alt={category.title}
                  className="mx-auto mb-5"
                />
                <h3 className={styles["perfect-for-heading"]}>
                  {category.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
        <div className="relative w-[85%] mx-auto p-8 py-14 my-14 bg-[url('/images/perfect-for-image.png')] bg-cover bg-center rounded-xl">
          <div className={styles.sidebarGrunge}>
            <h3 className={styles.sidebarTitle}>Proven at Scale</h3>

            <div className="space-y-8 relative z-10">
              {provenAtScaleData.map((data, index) => {
                return (
                  <div key={index} className={styles.itemStat}>
                    <h4>{data.value}</h4>
                    <p className="text-sm opacity-80">{data.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="w-full max-w-7xl mx-auto py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold">Frequently Asked Questions</h2>
          <p className="text-[var(--$black-overlay-70)] mt-2">
            Here are the details to ensure your experience goes smoothly.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <AccordionFAQ items={faqData} />
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
};

export default GroupBooking;
