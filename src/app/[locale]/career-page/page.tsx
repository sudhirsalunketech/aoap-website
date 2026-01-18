"use client";

import HeroHeader from "@/components/common/HeroHeader";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import CarButton from "@/components/common/CarButton";

export default function CareersPage() {
  const CheckOrange = () => (
    <span className="flex items-center justify-center w-[28px] h-[28px] rounded-full  flex-shrink-0">
      <Image
        src="/images/amenities/check-orange.png"
        alt="Check"
        width={40}
        height={40}
      />
    </span>
  );

  const ArrowIcon = () => (
    <span className="w-[22px] h-[22px] rounded-full border border-[#F59A23] flex items-center justify-center">
      <Image
        src="/images/invest-with-us-images/arrow-right.png"
        alt="arrow"
        width={12}
        height={12}
        className="object-contain"
      />
    </span>
  );

  const StarIcon = () => (
    <Image
      src="/images/career-page-images/star-career.png"
      alt="experience"
      width={18}
      height={18}
      className="flex-shrink-0"
    />
  );

  return (
    <>
      <div className="relative">
        <HeroHeaderV2
          bgImage="/images/privacy-policy-images/privacy-policy-bg.png"
          vectorText="Careers at AOAP"
          heading="Join the Adventure Crew"
          description="We’re not just building a resort—we’re creating a movement in adventure travel. Come work where trails meet innovation, and where your career can be as exhilarating as our trails."
          bookingCTAText=""
          bookingCTALink=""
        />

        <div
          className="absolute left-1/2 bottom-[-98px] z-30 -translate-x-1/2 scale-[0.8]
"
        >
          <div
            onClick={() => {
              document.getElementById("open-roles")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="cursor-pointer"
          >
            <CarButton text="See Open Positions" />
          </div>
        </div>
      </div>

      <section className="w-full px-[80px] py-24">
        <div className="mx-auto max-w-[900px]">
          <h2 className="mb-4 text-[34px] font-semibold text-[#2E2E2E] text-center">
            Build the Next Great American Playground With Us!
          </h2>
          <p className="mx-auto max-w-[760px] text-[12px] leading-[1.9] text-[#6A6A6A] text-balance">
            {`At AOAP, we believe that our people are our greatest asset. We're dedicated to fostering a dynamic and inclusive environment where creativity, collaboration, and innovation thrive. Whether you're an experienced professional or just starting out, we offer exciting opportunities for growth and development across various fields.`}
          </p>
        </div>

        <div className="grid h-[520px]  mt-[60px] grid-cols-[380px_380px_380px] gap-6">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6 pt-[80px]">
            <div className="relative h-[260px] ml-auto w-[300px] overflow-hidden rounded-[24px]">
              <Image
                src="/images/amenities/resort-pool.png"
                alt="Pool"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative h-[180px] w-[180px] ml-auto mr-[15px] z-20">
              <div className="relative h-[190px] w-[190px] overflow-hidden rounded-[24px]">
                <Image
                  src="/images/career-page-images/atv-rider-experience.png"
                  alt="ATV rider"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="relative h-[620px] w-[380px] mx-auto overflow-hidden rounded-[28px]">
            <Image
              src="/images/career-page-images/off-road-racing-buggy.png"
              alt="Buggy"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* RIGHT COLUMN */}

          <div className="flex flex-col mb-[10px] gap-6 pt-[80px]">
            <div className="relative h-[190px] w-[190px] overflow-hidden rounded-[24px]">
              <Image
                src="/images/invest-with-us-images/children-sliding.png"
                alt="Play area"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative h-[260px] w-[300px] overflow-hidden rounded-[24px]">
              <Image
                src="/images/career-page-images/green-creeks.png"
                alt="Creeks"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full py-28 bg-transparent overflow-hidden">
        {/* Grunge background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/career-page-images/bg-grunge-career.png"
            alt="Background texture"
            fill
            className="object-cover opacity-90"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-10">
          {/* Section Title */}
          <h2 className="text-center text-[28px] font-semibold text-[#2E2E2E] mb-14">
            The Spirit Behind AOAP
          </h2>

          {/* Main Layout */}
          <div className="grid grid-cols-[1fr_1.5fr_1fr] gap-12 items-center">
            {/* LEFT CONTENT */}
            <div className="space-y-8 text-[13px] leading-[1.8] text-[#3F3F3F]">
              <div className="flex items-start gap-2">
                <CheckOrange />

                <div>
                  <h4 className="text-[15px] font-semibold text-[#2E2E2E] mb-1">
                    Our Mission
                  </h4>
                  <p>
                    Building America&apos;s First All-Inclusive Off-Road Resort
                    Experience. We&apos;re not just creating a place to
                    stay—we&apos;re designing the only resort in the country
                    where off-road adventure meets luxury hospitality. Our
                    mission is to deliver one-of-a-kind, unforgettable
                    experiences for guests while pioneering a new model of
                    ownership for those bold enough to invest in the wild.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CheckOrange />

                <div>
                  <h4 className="text-[15px] font-semibold text-[#2E2E2E] mb-1">
                    One-of-a-Kind, All-Inclusive Escapes
                  </h4>
                  <p>
                    From side-by-sides that fly to starlit poolside lounges,
                    every element of our resort is designed to be unforgettable.
                    Guests don&apos;t just visit—they immerse. We&apos;re
                    crafting the only resort in the country that pairs rugged
                    terrain with white-glove service, gourmet food, premium
                    cabins, and pure adrenaline.
                  </p>
                </div>
              </div>
            </div>

            {/* CENTER IMAGE */}
            <div className="relative h-[360px] rounded-[24px] overflow-hidden shadow-xl">
              <Image
                src="/images/map/panoroma-img.jpg"
                alt="AOAP Panorama"
                fill
                className="object-cover"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="space-y-8 text-[13px] leading-[1.8] text-[#3F3F3F]">
              <div className="flex items-start gap-2">
                <CheckOrange />

                <div>
                  <h4 className="text-[15px] font-semibold text-[#2E2E2E] mb-1">
                    Turning Moments Into Memories
                  </h4>
                  <p>
                    We&apos;re not in the business of bookings—we&apos;re in the
                    business of transformation. Whether it&apos;s a
                    family&apos;s first off-road adventure, a couple&apos;s
                    mountaintop toast, or a solo traveler rediscovering freedom,
                    every stay is designed to deliver moments that stick for a
                    lifetime. Our mission is to create stories worth retelling,
                    and we obsess over every detail that makes that possible.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CheckOrange />

                <div>
                  <h4 className="font-semibold text-[#2E2E2E] mb-1 text-[15px] ">
                    Built by Grit. Powered by Vision.
                  </h4>
                  <p className="text-[13.5px] leading-[1.9] text-[#3F3F3F] max-w-[360px]">
                    We hire bold thinkers, builders, marketers, and operators
                    who aren&apos;t afraid to get their hands dirty—or dream
                    big. Whether you&apos;re behind the wheel or behind the
                    scenes, you&apos;re part of a team creating something never
                    done before.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 bg-white">
        <div className="max-w-[1300px] mx-auto px-6">
          {/* Title */}
          <h2 className="text-center text-[28px] md:text-[34px] font-semibold text-[#2E2E2E] mb-3">
            Why Join the AOAP Crew?
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                icon: "/images/invest-with-us-images/leader-icon.png",
                title: "Team-First Environment",
                desc: "Join a supportive, energetic crew that works together, lifts each other up, and celebrates wins as one.",
              },
              {
                icon: "/images/invest-with-us-images/growth-icon.png",
                title: "Competitive Pay & Perks",
                desc: "Enjoy solid pay, resort discounts, and access to select AOAP experiences as part of the team.",
              },
              {
                icon: "/images/career-page-images/work-outdoor.png",
                title: "Work Outdoors",
                desc: "Trade fluorescent lights for sunshine, fresh air, and unbelievable views — every day feels like an adventure.",
              },
              {
                icon: "/images/career-page-images/culture.png",
                title: "Inclusive Culture",
                desc: "We welcome every background, every skill level, and every story. AOAP is a place where everyone belongs.",
              },
              {
                icon: "/images/career-page-images/flexible-scheduling.png",
                title: "Flexible Scheduling",
                desc: "Perfect for students, seasonal workers, and anyone looking for a role that fits their life — not the other way around.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="
  rounded-[16px]
  border border-[#F6B26B]
  p-5
  bg-white
  shadow-sm
  hover:shadow-md
  transition
  text-center
  flex
  flex-col
  items-center
  min-h-[240px]
  justify-start
"
              >
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={42}
                  height={42}
                  className="mb-4"
                />

                <h3 className="text-[15px] font-semibold text-[#2E2E2E] mb-2">
                  {item.title}
                </h3>

                <p className="text-[13px] leading-[1.6] text-[#6A6A6A]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="open-roles" className=" w-full bg-white py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          {/* Heading */}
          <h2 className="text-center text-[32px] font-semibold text-[#2E2E2E] mb-10">
            Open Positions
          </h2>

          {/* ===== Park Jobs ===== */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] text-[#2E2E2E] font-medium">
                Category
              </span>
              <span className="text-[13px] font-medium">
                <span className="text-[#F59A23]">7</span>{" "}
                <span className="text-[#2E2E2E]">Jobs</span>
              </span>
            </div>

            <h3 className="text-[18px] font-semibold text-[#F59A23]">
              Park Jobs
            </h3>

            {/* Black divider like Figma */}
            <div className="w-full h-[1px] bg-[#2E2E2E] mt-2 mb-6 opacity-20"></div>

            <div className="space-y-3">
              {[
                "Bartender",
                "Housekeeper",
                "Lifeguard",
                "Assistant Restaurant Manager",
                "Line Cook",
                "Maintenance",
                "Ticket Booth Attendant",
              ].map((job, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-[#FFF4E8] rounded-[12px] px-6 py-[20px]"
                >
                  {/* Job title */}
                  <span className="text-[15px] font-semibold text-[#2E2E2E]">
                    {job}
                  </span>

                  {/* Right info */}
                  <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2 text-[12px] text-[#6B6B6B]">
                      <Image
                        src="/images/icons/location.svg"
                        alt=""
                        width={14}
                        height={14}
                      />
                      Jay, Oklahoma
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-[#6B6B6B]">
                      <StarIcon />
                      <span>2–3 years of Experience Preferred</span>
                    </div>
                    <span className="w-[1px] h-[26px] bg-[#E6E6E6]" />

                    <button
                      className="
    flex items-center gap-[12px]
    px-[16px]
    py-[8px]
    rounded-full
    hover:bg-[#F08A00]/10
    transition
  "
                    >
                      {/* Text */}
                      <span className="text-[14px] font-semibold text-[#F08A00]">
                        Apply Now
                      </span>

                      {/* Vertical divider */}

                      {/* Arrow */}
                      <ArrowIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== Corporate Jobs ===== */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] text-[#2E2E2E] font-medium">
                Category
              </span>
              <span className="text-[13px] font-medium">
                <span className="text-[#F59A23]">2</span>{" "}
                <span className="text-[#2E2E2E]">Jobs</span>
              </span>
            </div>

            <h3 className="text-[16px] font-semibold text-[#F59A23] mb-6">
              Corporate Jobs
            </h3>

            <div className="space-y-3">
              {[
                "Travel Agent – Inbound Leads",
                "Part-time Email Copywriter – Marketing",
              ].map((job, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-[#FFF4E8] rounded-[12px] px-6 py-4"
                >
                  <span className="text-[15px] font-semibold text-[#2E2E2E]">
                    {job}
                  </span>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-[12px] text-[#2E2E2E]">
                      <Image
                        src="/images/icons/location.svg"
                        alt=""
                        width={14}
                        height={14}
                      />
                      Jay, Oklahoma
                    </div>

                    <div className="flex items-center gap-2 text-[12px] text-[#2E2E2E]">
                      <StarIcon />
                      <span>2–3 years of Experience Preferred</span>
                    </div>
                    <span className="w-[1px] h-[26px] bg-[#E6E6E6]" />

                    <button
                      className="
    flex items-center gap-[12px]
    px-[16px]
    py-[8px]
    rounded-full
    hover:bg-[#F08A00]/10
    transition
  "
                    >
                      {/* Text */}
                      <span className="text-[14px] font-semibold text-[#F08A00]">
                        Apply Now
                      </span>

                      {/* Vertical divider */}

                      {/* Arrow */}
                      <ArrowIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ScenicFooterBlock />
    </>
  );
}
