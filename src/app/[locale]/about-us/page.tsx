"use client";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import HeroHeader from "@/components/common/HeroHeader";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import React from "react";

export default function AOAPHero() {
  return (
    <>
      <div className="hidden sm:block">
        <HeroHeaderV2
          bgImage="/images/contactus-page-images/about-back.png"
          vectorText="About Us"
          heading="Where Adventure Meets Unforgettable Experiences"
          description="More than just a destination! We are a community built for thrill-seekers, nature lovers, and families looking for the perfect outdoor escape. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
          bookingCTAText="Book My Experience"
          bookingCTALink="https://www.campspot.com/book/americas-outdoor-adventure-park"
        />
      </div>

      {/* MOBILE HEADER */}
      <div className="sm:hidden ">
        <HeroHeaderV2
          bgImage="/images/about-us-icons/about-page-bg.png"
          vectorText="About Us"
          heading="Where Adventure Meets Unforgettable Experiences"
          description="More than just a destination! We are a community built for thrill-seekers, nature lovers, and families looking for the perfect outdoor escape. Lorem ipsum dolor sit amet."
          bookingCTAText="Book My Experience"
          bookingCTALink="https://www.campspot.com/book/americas-outdoor-adventure-park"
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
          className="absolute top-0 left-0 w-full h-[458px] sm:h-[350px] bg-no-repeat bg-center z-[2]"
          style={{
            backgroundImage:
              "url('/images/contactus-page-images/clouds-background.png')",
            backgroundSize: "cover",
          }}
        />
        <div className="hidden sm:block absolute  left-1/2 -translate-x-1/2 z-[10] text-center font-['Poppins']">
          <h1 className="whitespace-nowrap font-extrabold tracking-tight text-[#494745] text-[150px] leading-[0.88]">
            This is <span>AO</span>
            <span className="text-[#F5A623]">A</span>
            <span>P</span>
          </h1>

          <div className="relative mt-4 flex justify-center">
            <p className="text-[28px] font-normal tracking-wide">
              Race Tracks, Endless Trails, And Tons of Fun
            </p>
          </div>
        </div>

        {/* Mobile Text */}
        <div
          className="absolute  left-1/2 -translate-x-1/2 z-[10] text-center font-['Poppins'] w-[90%] md:w-auto
    max-w-[700px] md:max-w-none sm:hidden"
        >
          <h1 className="whitespace-nowrap font-extrabold text-[90px] tracking-tight text-[#494745] md:text-[150px] leading-[0.88]">
            This is <br />
            <span>AO</span>
            <span className="text-[#F5A623]">A</span>
            <span>P</span>
          </h1>
          <div className="relative mt-4 flex justify-center">
            <p className="text-[28px] font-normal tracking-wide">
              Race Tracks, Endless Trails, And Tons of Fun
            </p>
          </div>
        </div>

        {/* ======================= DESKTOP CARDS ======================= */}
        <div className="hidden sm:block">
          {/* LEFT CARD */}
          <div
            className="absolute top-[30%] left-[9%] z-20 
    w-[300px] min-h-[270px] p-7 rounded-[28px]
    bg-[#1F1F1F]/75 backdrop-blur-xl text-white shadow-2xl 
    flex flex-col justify-center"
          >
            <h3 className="text-[18px] font-semibold mb-4">
              More than a Park, it&apos;s a Lifestyle.
            </h3>
            <p className="text-[13.5px] leading-[1.8] opacity-90">
              AOAP is built for those who seek thrill, leisure, and connection.
              Whether it&apos;s conquering muddy trails, roasting marshmallows
              by the fire, or celebrating with friends, every visit writes a new
              story. Adventure is in our DNA — and we&apos;re here to share it
              with you.
            </p>
          </div>

          {/* RIGHT CARD */}
          <div
            className="absolute top-[30%] right-[9%] z-20 
    w-[300px] min-h-[270px] p-7 rounded-[28px]
    bg-[#1F1F1F]/75 backdrop-blur-xl text-white shadow-2xl 
    flex flex-col justify-center"
          >
            <h3 className="text-[18px] font-semibold mb-4">Our Mission</h3>
            <p className="text-[13.5px] leading-[1.8] opacity-90">
              To create the ultimate outdoor adventure experience where fun,
              relaxation, and exploration come together. We&apos;re dedicated to
              providing top-quality activities, unmatched hospitality, and a
              place where every guest feels at home in nature.
            </p>
          </div>
        </div>

        {/* Middle Racing IMG for Desktop */}
        <div className="hidden sm:block absolute bottom-[20%] left-1/2 -translate-x-1/2 z-20 rounded-[16px] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.35)]">
          <Image
            src="/images/contactus-page-images/race-in-bg.png"
            alt="Off-road racing action"
            width={480}
            height={290}
            className="w-[480px] h-[290px]
object-cover rounded-[16px]"
            priority
          />
        </div>

        {/* ======================= MOBILE CARDS &ndash; IMAGE BORDER STYLE ======================= */}

        <div className="sm:hidden relative z-20 mt-[280px] px-3">
          <div className="grid grid-cols-2 gap-3">
            {/* CARD 1 */}
            {/* TOP BORDER */}
            <Image
              src="/images/about-us-icons/top-border.png"
              alt=""
              width={500}
              height={32}
              className="w-full absolute mb-[3px] left-0 top-0"
            />
            <div className="relative bg-[#494745]/90 text-white shadow-xl overflow-hidden">
              {/* SVG TEXTURE */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: "url('/images/svg/itineraries/lines.svg')",
                  backgroundRepeat: "repeat",
                  zIndex: 0,
                }}
              />

              {/* CONTENT */}
              <div className="relative z-10 px-4 py-5 pb-8">
                <h3 className="text-[14px] font-semibold mb-2 leading-snug">
                  More than a Park, it&apos;s a Lifestyle.
                </h3>

                <p className="text-[12px] leading-[1.6] mt-4 text-white/90">
                  AOAP is built for those who seek thrill, leisure, and
                  connection. Whether it&apos;s conquering a muddy trail,
                  roasting marshmallows by the fire, or celebrating with
                  friends, every visit writes a new story. Adventure is in our
                  DNA — and we&apos;re here to share it with you.
                </p>
              </div>

              {/* BOTTOM BORDER */}
              <Image
                src="/images/about-us-icons/bottom-border.png"
                alt=""
                width={500}
                height={32}
                className="block w-full object-contain absolute bottom-0 left-0 z-20"
              />
            </div>

            {/* CARD 2 */}
            <div className="relative bg-[#494745]/90 text-white shadow-xl overflow-hidden">
              {/* SVG TEXTURE */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: "url('/images/svg/itineraries/lines.svg')",
                  backgroundRepeat: "repeat",
                  backgroundSize: "280px 160px",
                  opacity: 0.25,
                  zIndex: 0,
                }}
              />

              {/* TOP BORDER */}
              <Image
                src="/images/about-us-icons/top-border.png"
                alt=""
                width={500}
                height={32}
                className="block w-full object-contain -mb-[1px]"
              />

              {/* CONTENT */}
              <div className="relative z-10 px-4 py-5">
                <h3 className="text-[14px] font-semibold mb-2 leading-snug">
                  Our Mission
                </h3>

                <p className="text-[12px] leading-[1.6] mt-4 text-white/90">
                  To create the ultimate outdoor adventure experience where fun,
                  relaxation, and exploration come together. We&apos;re
                  dedicated to providing top-quality activities, unmatched
                  hospitality, and a place where every guest feels at home in
                  nature.
                </p>
              </div>

              {/* BOTTOM BORDER */}
              <Image
                src="/images/about-us-icons/bottom-border.png"
                alt=""
                width={500}
                height={32}
                className="block w-full object-contain absolute bottom-0 left-0 z-20"
              />
            </div>
          </div>
        </div>

        {/* ======================= FEATURES GRID (Mobile) ======================= */}
        <div className="absolute bottom-[-35px] left-0 w-full z-30">
          <div className="w-full bg-gradient-to-t from-black/90 via-black/65 to-transparent pt-24 pb-16">
            <div
              className="
        mx-auto max-w-[1500px]
        grid grid-cols-2 sm:grid-cols-5
        gap-8 sm:gap-16
        px-6 sm:px-20
        text-center text-white
      "
            >
              {/* FEATURE ITEM */}
              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/unparalleled-outdoor-experiences.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-[15px] sm:text-[17px] font-semibold">
                  Unparalleled Outdoor Experiences
                </h4>
                <p className="mt-2 text-[13px] text-white/90 max-w-[210px]">
                  From RC tracks to ATV trails, enjoy unmatched adrenaline
                  rides.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/luxury-meets-nature.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-[15px] sm:text-[17px] font-semibold">
                  Luxury Meets Nature
                </h4>
                <p className="mt-2 text-[13px] text-white/90 max-w-[210px]">
                  Premium pools, cozy cabins, and scenic lake-side camping.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/community-of-adventurers.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-[15px] sm:text-[17px] font-semibold">
                  A Community of Adventurers
                </h4>
                <p className="mt-2 text-[13px] text-white/90 max-w-[210px]">
                  Connect with people who share your passion for exploration.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/something-for-everyone.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-[15px] sm:text-[17px] font-semibold">
                  Something for Everyone
                </h4>
                <p className="mt-2 text-[13px] text-white/90 max-w-[210px]">
                  Adventure, relaxation, family fun, and celebration &ndash; all
                  in one.
                </p>
              </div>

              <div
                className="flex flex-col items-center col-span-2 sm:col-span-1
    justify-self-center sm:justify-self-auto"
              >
                <Image
                  src="/images/about-us-icons/rating 1.png"
                  alt=""
                  width={50}
                  height={50}
                />
                <h4 className="mt-4 text-[15px] sm:text-[17px] font-semibold">
                  5-Star Customer Service
                </h4>
                <p className="mt-2 text-[13px] text-white/90 max-w-[210px]">
                  Hospitality trusted by thousands worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hidden sm:block mx-auto mt-32 max-w-[1100px] rounded-[28px] overflow-hidden">
        <Image
          src="/images/about-us-icons/top-green-grunge.png"
          alt="Top Border"
          width={1100}
          height={32}
          className="w-full object-cover"
          priority
        />

        <div className="flex h-[300px] items-center bg-[#2E4A38] px-20">
          <div className="ml-28 flex w-full items-center gap-8">
            {/* LEFT IMAGE */}
            <Image
              src="/images/about-us-icons/room.png"
              alt="Cabin Room"
              width={320}
              height={210}
              className="h-[210px] w-[320px] shrink-0 rounded-[14px] object-cover"
              priority
            />

            <div className="flex-1 text-white">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                Get Flat
              </p>

              <h2 className="mb-3 text-[24px] font-semibold leading-tight">
                Visit Us & Join The Adventure!
              </h2>

              <div className="mb-2 flex items-end gap-2">
                <span className="text-[40px] font-bold leading-none">10%</span>
                <span className="mb-[7px] text-[10px] font-semibold uppercase text-white/80">
                  OFF*
                </span>
              </div>

              <p className="mb-3 text-[12px] font-medium text-white/90">
                on Cabin Stays
              </p>

              <p className="mb-6 max-w-[380px] text-[12px] leading-[1.6] text-white/75">
                Save 10% on all Cabin Stays - Book online before Sept 30th.
                Whether it&apos;s your first visit or your tenth, there&apos;s
                always something new to discover.
              </p>
              <CTAButtonV2 text={"Book My Experience"} />
            </div>
          </div>
        </div>

        <Image
          src="/images/about-us-icons/bottom-green-grunge.png"
          alt="Bottom Border"
          width={100}
          height={32}
          className="w-full object-cover"
          priority
        />
      </div>

      {/* =======================
   MOBILE PROMO CARD (IMAGE MATCH)
======================= */}
      <div className="relative sm:hidden w-[395px] h-[666px] item-center justify-center mt-16 px-4">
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
          <div className="px-4 pt-4">
            <Image
              src="/images/about-us-icons/room.png"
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
              backgroundSize: "580px 360px",
              opacity: 0.9,
              zIndex: 1,
            }}
          />

          {/* CONTENT */}
          <div className="px-6 py-6">
            <h2 className="mb-3 text-[22px] font-semibold leading-[28px]">
              Visit Us & Join The Adventure!
            </h2>

            <p className="mb-1 text-[11px] uppercase tracking-[0.25em] text-white/80">
              Get Flat
            </p>

            <div className="flex items-end gap-2 mb-1">
              <span className="text-[48px] font-bold leading-none">10%</span>
              <span className="mb-[8px] text-[12px] font-semibold uppercase">
                OFF*
              </span>
            </div>

            <p className="mb-3 text-[13px] font-medium text-white/90">
              on Cabin Stays
            </p>

            <p className="mb-6 text-[13px] leading-[1.6] text-white/85">
              Save 10% on all Cabin Stays &ndash; Book online before Sept 30th.
              We can&apos;t wait to welcome you to an adventure like no other.
              Whether it&apos;s your first visit or your tenth, there&apos;s
              always something new to discover.
            </p>

            {/* CTA */}
            <a
              href="https://www.campspot.com/book/americas-outdoor-adventure-park"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto flex w-fit items-center gap-3 rounded-full bg-[#F5A623] px-6 py-3 text-[13px] font-semibold text-black shadow-md"
            >
              Book My Experience
              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white text-black text-[12px]">
                →
              </span>
            </a>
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
      <ScenicFooterBlock />
    </>
  );
}
