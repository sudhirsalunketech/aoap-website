"use client";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { Syne } from "next/font/google";
import Image from "next/image";
import React from "react";
import smokeAnimation from "../../../../public/icons/smoke.json";
import styles from "./about.module.scss";

const syne = Syne({ subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export default function AOAPHero() {
  return (
    <>
      <div>
        <HeroHeaderV2
          bgImage="/images/all-inclusive-experience/guided-trail-rides-1.jpg"
          vectorText="About Us"
          heading="Where Adventure Meets Unforgettable Experiences"
          description="More than just a destination, we’re a community created for thrill-seekers, nature lovers, and families who crave meaningful outdoor escapes. From peaceful moments in nature to adrenaline-filled adventures, every experience here is designed to help you reconnect, unwind, and create memories that last long after the journey ends."
          bookingCTAText="Book My Experience"
          bookingCTALink="https://www.campspot.com/book/americas-outdoor-adventure-park"
          stickyShowsNavLinks={false}
        />
      </div>

      <section className="relative w-full h-[1200px] sm:h-[1080px] overflow-hidden">
        <div
          className="absolute inset-0 w-full bg-no-repeat bg-center"
          style={{
            backgroundImage:
              "url('/images/contactus-page-images/about-back.png')",
            backgroundSize: "cover",
            backgroundPosition: "center 50px",
          }}
        />
        <div className="absolute inset-0 bg-black/10 z-[1]" />
        <div
          className="absolute top-0 left-0 w-full h-[550px] sm:h-[350px] bg-no-repeat bg-center z-[2]"
          style={{
            backgroundImage:
              "url('/images/contactus-page-images/clouds-background.png')",
            backgroundSize: "cover",
          }}
        />
        <div className="hidden sm:block absolute inset-x-0 z-[10] text-center px-12 pt-16">
          {/* <h1
              className={`${syne.className} font-extrabold text-[96px] leading-[1] text-[#494745] whitespace-nowrap`}
            >
              This is <span>AO</span>
              <span className="text-[#F5A623]">A</span>
              <span>P</span>
            </h1> */}

          <h1
            className={`${syne.className} font-bold text-[120px] leading-[0.9] whitespace-nowrap ${styles.primaryText}`}
          >
            This is <span>AO</span>
            <span className={styles.accentText}>A</span>
            <span>P</span>
          </h1>

          <div className="relative -mt-1 flex justify-center">
            <p className="text-3xl font-normal tracking-wide">
              Race Tracks, Endless Trails, And Tons of Fun
            </p>
          </div>
        </div>

        {/* Mobile Text */}
        <div className="absolute items-center justify-center z-[10] px-6 text-center sm:hidden top-1">
          <h1
            className={`${syne.className} font-bold text-[#494745] leading-[1.05] text-[65px] min-[375px]:text-[65px] min-[390px]:text-[68px] min-[412px]:text-[76px]`}
          >
            <span>This is</span>
            <span className="whitespace-nowrap inline-block">
              <span>AO</span>
              <span className="text-[#F5A623]">A</span>
              <span>P</span>
            </span>
          </h1>
          <div className="relative flex justify-center">
            <p className="text-3xl font-light tracking-wide">
              Race Tracks, Endless <br />
              Trails, And Tons of Fun
            </p>
          </div>
        </div>

        {/* ======================= DESKTOP CARDS ======================= */}
        <div className="hidden sm:block">
          {/* ======================= DESKTOP SLATE CARD ======================= */}
          <div className="absolute top-[20%] left-[8%] z-20 text-white shadow-2xl overflow-hidden">
            <div
              className="relative w-[300px] h-[310px] px-6 py-6"
              style={{
                backgroundImage: "url('/images/about-us-icons/slate-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <h3 className="text-lg font-semibold p-4">
                More than a Park, it&apos;s a Lifestyle.
              </h3>

              <p className="text-sm leading-[1.8] px-4">
                AOAP is built for those who seek thrill, leisure, and
                connection. Whether it&apos;s conquering muddy trails, roasting
                marshmallows by the fire,
                <br className="sm:block" />
                or celebrating with friends, every visit writes a new story.
                Adventure is in our DNA — and we&apos;re here to share it
                <br className="sm:block" /> with you.
              </p>
            </div>
          </div>

          <div className="absolute top-[40%] right-[8%] z-20 text-white shadow-2xl overflow-hidden">
            <div
              className="relative w-[300px] h-[310px] px-6 py-6"
              style={{
                backgroundImage: "url('/images/about-us-icons/slate-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <h3 className="text-lg font-semibold p-4">Our Mission</h3>

              <p className="text-sm leading-[1.8] px-4">
                To create the ultimate outdoor adventure experience where fun,
                relaxation, and exploration come together. We&apos;re dedicated
                to providing top-quality activities, unmatched hospitality, and
                a place where every guest feels at home in nature.
              </p>
            </div>
          </div>

          {/* Right Card */}
          <div className="absolute top-[40%] right-[8%] z-20 w-[320px] h-[310px] text-white shadow-2xl overflow-visible">
            {/* TOP BORDER (NORMAL FLOW) */}
            <Image
              src="/images/about-us-icons/top-card-border.png"
              alt="top-border"
              width={320}
              height={32}
              className="block w-full object-cover"
              priority
            />

            {/* BODY */}
            <div className="relative w-[320px] h-[250px] px-6 py-6 bg-[#494745]">
              {/* SVG TEXTURE */}
              <div className="absolute inset-0 bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat opacity-60" />

              <div className="relative z-10">
                <h3 className="text-lg font-semibold  px-3">Our Mission</h3>
                <p className="text-sm leading-[1.8] mt-4 px-3">
                  To create the ultimate outdoor adventure experience where fun,
                  relaxation, and exploration come together. We&apos;re
                  dedicated to providing top-quality activities, unmatched
                  hospitality, and a place where every guest feels at home in
                  nature.
                </p>
              </div>
            </div>

            {/* BOTTOM BORDER */}
            <Image
              src="/images/about-us-icons/bottom-card-border.png"
              alt="bottom-border"
              width={320}
              height={32}
              className="block w-full object-cover"
              priority
            />
          </div>
        </div>

        {/* ======================= MOBILE CARDS ======================= */}
        {/* Mobile View - Same code but in 2-column grid */}
        <div className="block sm:hidden px-3 relative z-[5] pt-[280px]">
          <div className="grid grid-cols-2 gap-3">
            {/* Card 1 - Lifestyle */}
            <div className="relative z-20 w-full text-white shadow-2xl overflow-visible">
              {/* TOP BORDER (NORMAL FLOW) */}
              <Image
                src="/images/about-us-icons/vector-top.png"
                alt="top-border"
                width={300}
                height={32}
                className="block w-full object-cover -mb-1"
                priority
              />

              {/* BODY */}
              <div className="relative w-full h-[310px] px-3 py-4 bg-[#494745]">
                {/* SVG TEXTURE */}
                <div className="absolute inset-0 bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat opacity-60" />

                <div className="relative z-10">
                  <h3 className="text-sm sm:text-lg font-semibold p-4">
                    More than a Park, it&apos;s a Lifestyle.
                  </h3>
                  <p className="text-xs leading-[1.6] sm:text-sm sm:leading-[1.8] font-regular px-4">
                    AOAP is built for those who seek thrill, leisure, and
                    connection. Whether it&apos;s conquering muddy trails,
                    roasting marshmallows by the fire, or celebrating with
                    friends, every visit writes a new story. Adventure is in our
                    DNA — and we&apos;re here to share it with you.
                  </p>
                </div>
              </div>

              {/* BOTTOM BORDER */}
              <Image
                src="/images/about-us-icons/vector-bottom.png"
                alt="bottom-border"
                width={320}
                height={32}
                className="block w-full object-cover -mt-1"
                priority
              />
            </div>

            {/* Card 2 - Mission */}
            <div className="relative z-20 w-full h-[310px] text-white shadow-2xl overflow-visible">
              {/* TOP BORDER (NORMAL FLOW) */}
              <Image
                src="/images/about-us-icons/vector-top.png"
                alt="top-border"
                width={320}
                height={32}
                className="block w-full object-cover -mb-1"
                priority
              />

              {/* BODY */}
              <div className="relative w-full h-[310px] px-3 py-8 bg-[#494745]">
                {/* SVG TEXTURE */}
                <div className="absolute inset-0 bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat opacity-60" />

                <div className="relative z-10">
                  <h3 className="text-sm sm:text-lg font-semibold px-3">
                    Our Mission
                  </h3>
                  <p className="text-xs leading-[1.6] sm:text-sm sm:leading-[1.8] mt-4 px-3">
                    To create the ultimate outdoor adventure experience where
                    fun, relaxation, and exploration come together. We&apos;re
                    dedicated to providing top-quality activities, unmatched
                    hospitality, and a place where every guest feels at home in
                    nature.
                  </p>
                </div>
              </div>

              {/* BOTTOM BORDER */}
              <Image
                src="/images/about-us-icons/vector-bottom.png"
                alt="bottom-border"
                width={320}
                height={32}
                className="block w-full object-cover -mt-1"
                priority
              />
            </div>
          </div>
        </div>
        {/* ======================= FEATURES GRID (Mobile) ======================= */}
        <div className="absolute bottom-[-35px] left-0 w-full z-30">
          <div className="w-full bg-gradient-to-t from-black/90 via-black/65 to-transparent pt-24 pb-16">
            <div className="mx-auto max-w-[1500px] grid grid-cols-2 sm:grid-cols-5 gap-8 sm:gap-16 px-6 sm:px-20 text-center text-white">
              {/* FEATURE ITEM */}
              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/unparalleled-outdoor-experiences.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-base sm:text-lg font-semibold">
                  Unparalleled Outdoor Experiences
                </h4>
                <p className="mt-2 text-sm text-white/90 max-w-[210px]">
                  From our RC Car Track to ATV trails, we offer the best
                  adventure-packed activities.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/luxury-meets-nature.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-base sm:text-lg font-semibold">
                  Luxury Meets Nature
                </h4>
                <p className="mt-2 text-sm text-white/90 max-w-[210px]">
                  Resort-style pools, cozy cabins, and scenic camping
                  spots.{" "}
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/community-of-adventurers.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-base sm:text-lg font-semibold">
                  A Community of Adventurers
                </h4>
                <p className="mt-2 text-sm text-white/90 max-w-[210px]">
                  Whether solo, with friends, or with family, you’ll always feel
                  welcome.{" "}
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/something-for-everyone.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-base sm:text-lg font-semibold">
                  Something for Everyone
                </h4>
                <p className="mt-2 text-sm text-white/90 max-w-[210px]">
                  Relaxation, excitement, and memories waiting to be made.
                </p>
              </div>

              <div className="flex flex-col items-center col-span-2 sm:col-span-1 justify-self-center sm:justify-self-auto">
                <Image
                  src="/images/about-us-icons/rating 1.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-base sm:text-lg font-semibold">
                  5-Star Customer Service
                </h4>
                <p className="mt-2 text-sm text-white/90 max-w-[210px]">
                  5-star Google rating backed by hundreds of happy customers
                  across USA and abroad.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hidden sm:block mx-auto mt-32 max-w-[1100px] rounded-[28px] overflow-hidden">
        {/* TOP BORDER */}
        <Image
          src="/images/about-us-icons/top-green-grunge.png"
          alt="Top Border"
          width={1100}
          height={32}
          className="w-full object-cover"
          priority
        />

        {/* CONTENT WRAPPER */}
        <div className="relative flex h-[300px] items-center bg-[#2D4937] px-20 overflow-hidden">
          {/* LINE SVG BACKGROUND */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "url('/images/svg/itineraries/lines.svg')",
              backgroundRepeat: "repeat",
              backgroundSize: "600px 460px",
            }}
          />

          <div className="relative z-10 ml-28 flex w-full items-center gap-8">
            {/* LEFT IMAGE */}
            <Image
              src="/images/about-us-icons/room.png"
              alt="Cabin Room"
              width={320}
              height={210}
              className="h-[210px] w-[320px] shrink-0 rounded-[14px] object-cover"
              priority
            />

            {/* CONTENT */}
            <div className="flex-1 text-white">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                Get Flat
              </p>

              <h2 className="mb-3 text-2xl font-semibold leading-tight">
                Visit Us & Join The Adventure!
              </h2>

              <div className="mb-2 flex items-end gap-2">
                <span className="text-4xl font-bold leading-none">10%</span>
                <span className="mb-[7px] text-xs font-semibold uppercase text-white/80">
                  OFF*
                </span>
              </div>

              <p className="mb-3 text-xs font-medium text-white/90">
                on Cabin Stays
              </p>

              <p className="mb-6 max-w-[380px] text-xs leading-[1.6] text-white/75">
                Save 10% on all Cabin Stays - Book online before Sept 30th.
                <br />
                <br />
                We can&apos;t wait to welcome you to an adventure like no other.
                Whether it&apos;s your first visit or your tenth, there&apos;s
                always something new to discover.
              </p>

              <CTAButtonV2
                text={"Book My Experience"}
                className="item-center justify-center"
                hoverAnimation={smokeAnimation}
                showAnimation
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.open(
                      "https://www.campspot.com/book/americas-outdoor-adventure-park",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* BOTTOM BORDER */}
        <Image
          src="/images/about-us-icons/bottom-green-grunge.png"
          alt="Bottom Border"
          width={1100} // match real width
          height={32}
          className="block w-full h-auto object-contain"
          priority
        />
      </div>

      {/* ======================= MOBILE PROMO CARD (IMAGE MATCH) ======================= */}

      <div className="relative sm:hidden mt-14 flex justify-center">
        <div className="w-full max-w-[395px] h-[666px]">
          <div className="relative sm:hidden px-4 ">
            {/* TOP BORDER */}
            <Image
              src="/images/about-us-icons/top-green-grunge.png"
              alt=""
              width={500}
              height={32}
              className="w-full object-contain -mb-[1px]"
            />
            <div className="overflow-hidden bg-[#2D4937] text-white shadow-[0_2.25px_7.88px_rgba(0,0,0,0.25)]">
              {/* IMAGE */}
              <div className="relative z-10 px-4 pt-4">
                <Image
                  src="/images/about-us-icons/room-2.png"
                  alt="Cabin Room"
                  width={225}
                  height={40}
                  className="w-full rounded-[20px] object-cover"
                  priority
                />
              </div>

              {/* SVG TEXTURE */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: "url('/images/svg/itineraries/lines.svg')",
                  backgroundRepeat: "repeat",
                  backgroundSize: "750px 560px",
                }}
              />

              {/* CONTENT */}
              <div className="px-6 py-6">
                <h2 className="text-2xl font-semibold leading-[28px]">
                  Visit Us & Join The Adventure!
                </h2>

                <p className="mb-4 mt-4 text-base uppercase tracking-[0.25em] text-white/80">
                  Get Flat
                </p>

                <div className="flex flex-wrap items-end gap-2 mb-1">
                  <span className="text-9xl font-bold leading-none">10</span>

                  <span className="mb-12 text-base font-semibold uppercase">
                    %OFF*
                    <p className="w-full mt-2 gap-3 text-base font-medium text-white/90">
                      on Cabin Stays
                    </p>
                  </span>
                </div>

                <p className="mb-6 text-sm leading-[1.6] text-white/85">
                  Save 10% on all Cabin Stays &ndash; Book online before Sept
                  30th.
                  <br />
                  <br />
                  We can&apos;t wait to welcome you to an adventure like no
                  other. Whether it&apos;s your first visit or your tenth,
                  there&apos;s always something new to discover.
                </p>

                <div className="flex justify-center">
                  <CTAButtonV2
                    text={"Book My Experience"}
                    className="item-center justify-center"
                    hoverAnimation={smokeAnimation}
                    showAnimation
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.open(
                          "https://www.campspot.com/book/americas-outdoor-adventure-park",
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }
                    }}
                  />
                </div>
              </div>
            </div>
            {/* BOTTOM BORDER */}
            <Image
              src="/images/about-us-icons/bottom-green-grunge.png"
              alt=""
              width={500}
              height={32}
              className="w-full object-contain -mt-[3px]"
            />
          </div>
        </div>
      </div>

      <div className="block sm:hidden mt-12"></div>
      <ScenicFooterBlock />
    </>
  );
}
