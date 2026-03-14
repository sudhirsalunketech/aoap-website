"use client";

import CarButton from "@/components/common/CarButton";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { COLORS } from "@/constants/colors";
import Image from "next/image";
import CareerForm from "../../../components/ui/CareerForm";

export default function CareersPage() {
  const CheckOrange = () => (
    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full">
      <Image
        src="/images/amenities/check-orange.png"
        alt="Check"
        width={40}
        height={40}
      />
    </span>
  );

  const ArrowIcon = () => (
    <span
      className="flex h-5 w-5 items-center justify-center rounded-full border"
      style={{ borderColor: COLORS.brandOrangeLight }}
    >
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

  const LocationIcon = () => (
    <Image src="/images/icons/location.svg" alt="" width={14} height={14} />
  );

  return (
    <>
      <div className="relative">
        <HeroHeaderV2
          bgImage="/images/privacy-policy-images/privacy-policy-bg.png"
          vectorText="Careers at AOAP"
          heading="Join the Adventure Crew"
          description="We're not just building a resort—we're creating a movement in adventure travel. Come work where trails meet innovation, and where your career can be as exhilarating as our trails."
        />
      </div>

      {/* Intro Section */}
      <section className="w-full px-3 md:px-5">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-center text-3xl font-semibold md:text-3xl text-[var(--brand-black)]">
            Build the Next Great American Playground With Us!
          </h2>
          <p
            className="mx-auto px-2 md:px-0 md:w-[85%] mt-2 text-center text-sm md:text-xs"
            style={{ color: COLORS.textMuted }}
          >
            {`At AOAP, we believe that our people are our greatest asset. We're dedicated to fostering a dynamic and inclusive environment where creativity, collaboration, and innovation thrive. Whether you're an experienced professional or just starting out, we offer exciting opportunities for growth and development across various fields.`}
          </p>
        </div>

        {/* Container: Stacked on Mobile, Centered Flex on Desktop */}
        <div className="mt-6 flex flex-col items-center gap-6 md:mx-auto md:mt-16 md:max-w-6xl md:flex-row md:justify-center md:h-[38rem]">
          {/* Left Column - Desktop: Bottom-aligned | Mobile: Simple Stack */}
          <div className="flex w-full flex-row gap-4 items-center md:w-auto md:flex-col md:items-end md:self-stretch md:pb-12">
            <div className="relative h-40 w-1/2 md:h-64 md:w-72 overflow-hidden rounded-2xl md:rounded-3xl">
              <Image
                src="/images/amenities/resort-pool.webp"
                alt="Pool"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-32 w-1/2 md:h-48 md:w-48 overflow-hidden rounded-2xl md:rounded-3xl md:mr-4">
              <Image
                src="/images/career-page-images/atv-rider-experience.png"
                alt="ATV rider"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Center Column - Hero Image */}
          <div className="relative h-64 w-full overflow-hidden rounded-2xl md:h-full md:w-[30rem] md:rounded-[2.5rem]">
            <Image
              src="/images/career-page-images/off-road-racing-buggy.png"
              alt="Buggy"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Right Column - Desktop: Top-aligned | Mobile: Simple Stack */}
          <div className="flex w-full flex-row gap-4 items-center md:w-auto md:flex-col md:items-start md:self-stretch md:pt-12">
            <div className="relative h-32 w-1/2 md:h-48 md:w-48 overflow-hidden rounded-2xl md:rounded-3xl">
              <Image
                src="/images/invest-with-us-images/children-sliding.png"
                alt="Play area"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-40 w-1/2 md:h-64 md:w-72 overflow-hidden rounded-2xl md:rounded-3xl">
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

      {/* Mission Section */}
      <section className="relative w-full overflow-hidden py-16 md:py-28">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/career-page-images/bg-grunge-career.png"
            alt="Background"
            fill
            className="object-cover opacity-90"
          />
        </div>

        <div className="relative w-full z-10 mx-auto max-w-7xl px-6 md:px-10">
          <h2
            className="mb-10 md:mb-14 text-center text-2xl md:text-3xl font-semibold p-4"
            style={{ color: COLORS.textMain }}
          >
            The Spirit Behind AOAP
          </h2>

          <div className="flex flex-col md:grid md:grid-cols-[1fr_1.5fr_1fr] items-center gap-8 md:gap-12">
            {/* Mission Items 1 & 2 */}
            <div
              className="space-y-6 md:space-y-8 text-sm leading-relaxed md:leading-loose"
              style={{ color: COLORS.textDark }}
            >
              {[
                {
                  title: "Our Mission",
                  text: "Building America’s First All-Inclusive Off-Road Resort Experience\nWe’re not just creating a place to stay—we’re designing the only resort in the country where off-road adventure meets luxury hospitality.\nOur mission is to deliver one-of-a-kind, unforgettable experiences for guests while pioneering a new model of ownership for those bold enough to invest in the wild.",
                },
                {
                  title: "One-of-a-Kind, All-Inclusive Escapes",
                  text: "From side-by-sides that fly to starlit poolside lounges, every element of our resort is designed to be unforgettable. Guests don’t just visit—they immerse. We’re crafting the only resort in the country that pairs rugged terrain with white-glove service, gourmet food, premium cabins, and pure adrenaline.",
                },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex gap-2 items-start">
                    <Image
                      src="/icons/orange-tick.svg"
                      alt="Background"
                      width={24}
                      height={24}
                      className="object-cover opacity-90 flex-shrink-0"
                    />
                    <h4
                      className="mb-1 text-md font-semibold"
                      style={{ color: COLORS.textMain }}
                    >
                      {item.title}
                    </h4>
                  </div>
                  <div>
                    <p className="text-xs">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature Image */}
            <div className="relative w-full h-56 md:h-96 overflow-hidden rounded-2xl md:rounded-3xl shadow-lg">
              <Image
                src="/images/map/panoroma-img.jpg"
                alt="AOAP Panorama"
                fill
                className="object-cover"
              />
            </div>

            {/* Mission Items 3 & 4 */}
            <div
              className="space-y-6 md:space-y-8 text-sm leading-relaxed md:leading-loose"
              style={{ color: COLORS.textDark }}
            >
              {[
                {
                  title: "Turning Moments Into Memories",
                  text: "We're not in the business of bookings—we're in the business of transformation. Whether it's a family's first off-road adventure, a couple's mountaintop toast, or a solo traveler rediscovering freedom, every stay is designed to deliver moments that stick for a lifetime. Our mission is to create stories worth retelling, and we obsess over every detail that makes that possible.",
                },
                {
                  title: "Built by Grit. Powered by Vision.",
                  text: "We hire bold thinkers, builders, marketers, and operators who aren't afraid to get their hands dirty—or dream big. Whether you're behind the wheel or behind the scenes, you're part of a team creating something never done before: a scalable resort brand built on land, lifestyle, and legacy.",
                },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex gap-2 items-start">
                    <Image
                      src="/icons/orange-tick.svg"
                      alt="Background"
                      width={24}
                      height={24}
                      className="object-cover opacity-90 flex-shrink-0"
                    />
                    <h4
                      className="mb-1 text-md font-semibold"
                      style={{ color: COLORS.textMain }}
                    >
                      {item.title}
                    </h4>
                  </div>
                  <div>
                    <p className="text-xs">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full" style={{ backgroundColor: COLORS.white }}>
        <div className="mx-auto max-w-[80rem] px-6">
          <h2
            className="mb-8 text-center text-2xl md:text-3xl"
            style={{ color: COLORS.textMain }}
          >
            Why Join the AOAP Crew?
          </h2>

          <div className=" mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {[
              {
                icon: "/images/invest-with-us-images/leader-icon.webp",
                title: "Team-First Environment",
                desc: "Join a supportive, energetic crew that works together, lifts each other up, and celebrates wins as one.",
              },
              {
                icon: "/images/invest-with-us-images/growth-icon.webp",
                title: "Competitive Pay & Perks",
                desc: "Enjoy solid pay, resort discounts, and access to select AOAP experiences as part of the team.",
              },
              {
                icon: "/images/career-page-images/work-outdoor.png",
                title: "Work Outdoors",
                desc: "Trade fluorescent lights for sunshine, fresh air, and unbeatable views — every day feels like an adventure.",
              },
              {
                icon: "/images/career-page-images/culture.png",
                title: "Inclusive Culture",
                desc: "We welcome every background, every skill level, and every story. AOAP is a place where everyone belongs and has a voice.",
              },
              {
                icon: "/images/career-page-images/flexible-scheduling.png",
                title: "Flexible Scheduling",
                desc: "Perfect for students, seasonal workers, and anyone looking for a role that fits their life — not the other way around.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-start rounded-2xl border p-2 md:p-5 shadow-sm transition hover:shadow-md text-center"
                style={{
                  borderColor: COLORS.borderOrange,
                  backgroundColor: COLORS.white,
                }}
              >
                <div className="h-10 md:h-12 flex items-center justify-center mb-3 md:mb-4">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={36}
                    height={36}
                  />
                </div>
                <p
                  className="mb-2 text-sm md:text-base font-bold"
                  style={{ color: COLORS.textMain }}
                >
                  {item.title}
                </p>
                <p className="text-xs" style={{ color: COLORS.textMuted }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section - Optimized for Mobile Stack */}
      <section
        id="open-roles"
        className="w-full hidden py-12 md:py-20"
        style={{ backgroundColor: COLORS.white }}
      >
        <div className="mx-auto max-w-5xl px-6">
          <h2
            className="mb-8 text-center text-2xl md:text-3xl font-semibold"
            style={{ color: COLORS.textMain }}
          >
            Open Positions
          </h2>

          <div className="mb-12">
            <div
              className="mb-4 flex items-center justify-between border-b pb-4"
              style={{ borderColor: "rgba(0,0,0,0.1)" }}
            >
              <h3
                className="text-base md:text-lg font-semibold"
                style={{ color: COLORS.brandOrangeLight }}
              >
                Park Jobs
              </h3>
              <div className="text-sm font-medium">
                <span style={{ color: COLORS.brandOrangeLight }}>7</span>{" "}
                <span style={{ color: COLORS.textMain }}>Jobs</span>
              </div>
            </div>

            <div className="space-y-4">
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
                  className="flex flex-col md:flex-row md:items-center justify-between rounded-2xl p-5 md:px-6 md:py-5 space-y-4 md:space-y-0"
                  style={{ backgroundColor: COLORS.bgOrangeLight }}
                >
                  <div className="space-y-1">
                    <span
                      className="text-base font-semibold block"
                      style={{ color: COLORS.textMain }}
                    >
                      {job}
                    </span>
                    <div className="flex flex-col md:flex-row gap-2 md:gap-8">
                      <div
                        className="flex items-center gap-2 text-xs"
                        style={{ color: COLORS.textMutedLight }}
                      >
                        <LocationIcon /> Jay, Oklahoma
                      </div>
                      <div
                        className="flex items-center gap-2 text-xs"
                        style={{ color: COLORS.textMutedLight }}
                      >
                        <StarIcon />{" "}
                        <span>2&ndash;3 years of Experience Preferred</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 pt-4 md:pt-0"
                    style={{ borderColor: "rgba(0,0,0,0.05)" }}
                  >
                    <button className="flex items-center gap-2 transition hover:opacity-70">
                      <span
                        className="text-sm font-semibold"
                        style={{ color: COLORS.brandOrangeDark }}
                      >
                        Apply Now
                      </span>
                      <ArrowIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Application Form */}
      <CareerForm />

      <ScenicFooterBlock />
    </>
  );
}
