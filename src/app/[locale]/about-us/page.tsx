// AOAP ABOUT US PAGE COMPLETE
"use client";
import HeroHeader from "@/components/common/HeroHeader";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import React from "react";

export default function AOAPHero() {
  return (
    <>
      <HeroHeader />
      {/* ========================================================= */}
      {/* ======================= HERO SECTION =================== */}
      {/* ========================================================= */}

      <section className="relative w-full h-[1080px] overflow-hidden">
        {/* ================= MAIN BACKGROUND IMAGE ================= */}
        <div
          className="absolute inset-0 w-full bg-no-repeat bg-center"
          style={{
            backgroundImage:
              "url('/Images/contactus-page-images/about-back.png')",
            backgroundSize: "100% auto",
            backgroundPosition: "center 50px",
          }}
        />

        {/* SUBTLE DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/10 z-[1]" />

        {/* ================= CLOUD BACKGROUND STRIP ================= */}
        <div
          className="absolute top-0 left-0 w-full h-[350px] bg-no-repeat bg-center z-[2]"
          style={{
            backgroundImage:
              "url('/Images/contactus-page-images/clouds-background.png')",
            backgroundSize: "cover",
          }}
        />

        {/* ================= AOAP HEADING ================= */}
        <div className="absolute top-[10px] left-1/2 -translate-x-1/2 z-[10] text-center font-['Poppins']">
          <h1 className="whitespace-nowrap font-extrabold tracking-tight leading-[0.95] text-[#494745] text-[150px]">
            This is <span>AO</span>
            <span className="text-[#F5A623]">A</span>
            <span>P</span>
          </h1>

          <div className="relative mt-6 flex justify-center">
            <p className="text-[30px] font-normal text-black">
              Race Tracks, Endless Trails, And Tons of Fun
            </p>
          </div>
        </div>

        {/* ================= LEFT GLASS CARD ================= */}
        <div className="absolute top-[32%] left-[11%] z-20 w-[260px] min-h-[240px] bg-[#1F1F1F]/75 backdrop-blur-xl rounded-[24px] p-6 text-white shadow-2xl flex flex-col justify-center">
          <h3 className="text-[18px] font-semibold mb-4">
            More than a Park, it is a Lifestyle.
          </h3>
          <p className="text-[14px] leading-relaxed opacity-95">
            AOAP is built for those who seek thrill, leisure, and connection.
            Whether it is conquering muddy trails or celebrating with friends,
            every visit becomes a story.
          </p>
        </div>

        {/* ================= RIGHT GLASS CARD ================= */}
        <div className="absolute top-[35%] right-[10%] z-20 w-[260px] min-h-[240px] bg-[#1F1F1F]/75 backdrop-blur-xl rounded-[24px] p-6 text-white shadow-2xl flex flex-col justify-center">
          <h3 className="text-[18px] font-semibold mb-4">Our Mission</h3>
          <p className="text-[14px] leading-relaxed opacity-95">
            To create the ultimate outdoor adventure experience where fun,
            relaxation, and exploration come together.
          </p>
        </div>

        {/* ================= CENTER IMAGE ================= */}
        <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 z-20 rounded-[16px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.30)]">
          <Image
            src="/Images/contactus-page-images/race-in-bg.png"
            alt="Off-road racing action"
            width={450}
            height={260}
            className="w-[450px] h-[260px] object-cover rounded-[16px]"
            priority
          />
        </div>

        {/* ================= FEATURE STRIP ================= */}
        <div className="absolute bottom-[-35px] left-0 w-full z-30">
          <div
            className="w-full bg-gradient-to-t
      from-black/80 via-black/55 to-transparent
      pt-20 pb-10"
          >
            <div
              className="mx-auto max-w-[1500px]
        grid grid-cols-5 gap-12 px-14
        text-center text-white"
            >
              {/* Feature 1 */}
              <div className="flex flex-col items-center">
                <Image
                  src="/Images/about-us-icons/unparalleled-outdoor-experiences.png"
                  alt="Outdoor Experiences"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[16px] font-semibold leading-snug">
                  Unparalleled Outdoor Experiences
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  From RC tracks to ATV trails, enjoy unmatched adrenaline
                  rides.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-center">
                <Image
                  src="/Images/about-us-icons/luxury-meets-nature.png"
                  alt="Luxury Meets Nature"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[16px] font-semibold leading-snug">
                  Luxury Meets Nature
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  Premium pools, cozy cabins, and scenic lake-side camping.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-center">
                <Image
                  src="/Images/about-us-icons/community-of-adventurers.png"
                  alt="Community"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[16px] font-semibold leading-snug">
                  A Community of Adventurers
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  Connect with people who share your passion for exploration.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="flex flex-col items-center">
                <Image
                  src="/Images/about-us-icons/something-for-everyone.png"
                  alt="Something For Everyone"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[16px] font-semibold leading-snug">
                  Something for Everyone
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  Adventure, relaxation, family fun, and celebration – all in
                  one.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="flex flex-col items-center">
                <Image
                  src="/Images/about-us-icons/rating 1.png"
                  alt="5 Star Service"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[16px] font-semibold leading-snug">
                  5-Star Customer Service
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  Hospitality trusted by thousands of satisfied guests
                  worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* =================== PROMO CARD SECTION ================= */}
      {/* ========================================================= */}

      <div className="mx-auto mt-32 max-w-[1100px] rounded-[28px] overflow-hidden">
        {/* TOP BORDER */}
        <Image
          src="/Images/about-us-icons/top-border.png"
          alt="Top Border"
          width={1100}
          height={32}
          className="w-full object-cover"
          priority
        />

        {/* MAIN PROMO CARD */}
        <div className="flex h-[300px] items-center bg-[#4A4846] px-20">
          <div className="ml-28 flex w-full items-center gap-8">
            {/* LEFT IMAGE */}
            <Image
              src="/Images/about-us-icons/room.png"
              alt="Cabin Room"
              width={320}
              height={210}
              className="h-[210px] w-[320px] shrink-0 rounded-[14px] object-cover"
              priority
            />

            {/* RIGHT CONTENT */}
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
                Save 10% on all Cabin Stays – Book online before Sept 30th.
                Whether it’s your first visit or your tenth, there’s always
                something new to discover.
              </p>

              <button className="flex w-fit items-center gap-3 rounded-full bg-[#F5A623] px-5 py-[7px] text-[11px] font-semibold text-black shadow-md hover:brightness-110 transition">
                Book My Experience
                <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-black text-[10px]">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM BORDER */}
        <Image
          src="/Images/about-us-icons/bottom-border.png"
          alt="Bottom Border"
          width={1100}
          height={32}
          className="w-full object-cover"
          priority
        />
      </div>
      <ScenicFooterBlock />
    </>
  );
}
