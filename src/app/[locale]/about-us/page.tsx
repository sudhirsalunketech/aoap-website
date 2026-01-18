"use client";
import HeroHeader from "@/components/common/HeroHeader";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import React from "react";

export default function AOAPHero() {
  return (
    <>
      <HeroHeaderV2
        bgImage="/images/contactus-page-images/about-back.png"
        vectorText="About Us"
        heading="Where Adventure Meets Unforgettable Experiences"
        description="More than just a destination! We are a community built for thrill-seekers, nature lovers, and families looking for the perfect outdoor escape. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
        bookingCTAText="Book My Experience"
        bookingCTALink="https://www.campspot.com/book/americas-outdoor-adventure-park"
      />

      <section className="relative w-full h-[1080px] overflow-hidden">
        <div
          className="absolute inset-0 w-full bg-no-repeat bg-center"
          style={{
            backgroundImage:
              "url('/images/contactus-page-images/about-back.png')",
            backgroundSize: "100% auto",
            backgroundPosition: "center 50px",
          }}
        />

        <div className="absolute inset-0 bg-black/10 z-[1]" />

        <div
          className="absolute top-0 left-0 w-full h-[350px] bg-no-repeat bg-center z-[2]"
          style={{
            backgroundImage:
              "url('/images/contactus-page-images/clouds-background.png')",
            backgroundSize: "cover",
          }}
        />

        <div className="absolute  left-1/2 -translate-x-1/2 z-[10] text-center font-['Poppins']">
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

        <div
          className="absolute top-[30%] left-[9%] z-20 
        w-[300px] min-h-[270px] p-7 rounded-[28px]
 bg-[#1F1F1F]/75 backdrop-blur-xl text-white shadow-2xl flex flex-col justify-center"
        >
          <h3 className="text-[18px] font-semibold mb-4">
            More than a Park, it’s a Lifestyle.
          </h3>
          <p className="text-[13.5px] leading-[1.8] opacity-90">
            AOAP is built for those who seek thrill, leisure, and connection.
            Whether it’s conquering muddy trails, roasting marshmallows by the
            fire, or celebrating with friends, every visit writes a new story.
            Adventure is in our DNA — and we’re here to share it with you.
          </p>
        </div>

        <div
          className="absolute top-[30%] right-[9%] z-20 
        w-[300px] min-h-[270px]  rounded-[28px]
 bg-[#1F1F1F]/75 backdrop-blur-xl p-7 text-white shadow-2xl flex flex-col justify-center"
        >
          <h3 className="text-[18px] font-semibold mb-4">Our Mission</h3>
          <p className="text-[13.5px] leading-[1.8] opacity-90">
            To create the ultimate outdoor adventure experience where fun,
            relaxation, and exploration come together. We’re dedicated to
            providing top-quality activities, unmatched hospitality, and a place
            where every guest feels at home in nature.
          </p>
        </div>

        <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 z-20 rounded-[16px] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.35)]">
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

        <div className="absolute bottom-[-35px] left-0 w-full z-30">
          <div
            className="w-full bg-gradient-to-t
      from-black/90 via-black/65 to-transparent
pt-28 pb-16"
          >
            <div
              className="mx-auto max-w-[1500px]
grid grid-cols-5 gap-16 px-20
        text-center text-white"
            >
              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/unparalleled-outdoor-experiences.png"
                  alt="Outdoor Experiences"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[17px] font-semibold leading-snug">
                  Unparalleled Outdoor Experiences
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  From RC tracks to ATV trails, enjoy unmatched adrenaline
                  rides.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/luxury-meets-nature.png"
                  alt="Luxury Meets Nature"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[17px] font-semibold leading-snug">
                  Luxury Meets Nature
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  Premium pools, cozy cabins, and scenic lake-side camping.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/community-of-adventurers.png"
                  alt="Community"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[17px] font-semibold leading-snug">
                  A Community of Adventurers
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  Connect with people who share your passion for exploration.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/something-for-everyone.png"
                  alt="Something For Everyone"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[17px] font-semibold leading-snug">
                  Something for Everyone
                </h4>
                <p className="mt-3 max-w-[210px] text-[13.5px] leading-[1.65] text-white/90">
                  Adventure, relaxation, family fun, and celebration – all in
                  one.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/about-us-icons/rating 1.png"
                  alt="5 Star Service"
                  width={50}
                  height={50}
                />
                <h4 className="mt-5 text-[17px] font-semibold leading-snug">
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

      <div className="mx-auto mt-32 max-w-[1100px] rounded-[28px] overflow-hidden">
        <Image
          src="/images/about-us-icons/top-border.png"
          alt="Top Border"
          width={1100}
          height={32}
          className="w-full object-cover"
          priority
        />

        <div className="flex h-[300px] items-center bg-[#4A4846] px-20">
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
                Save 10% on all Cabin Stays – Book online before Sept 30th.
                Whether it’s your first visit or your tenth, there’s always
                something new to discover.
              </p>

              <a
                href="https://www.campspot.com/book/americas-outdoor-adventure-park"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-3 rounded-full bg-[#F5A623] px-5 py-[7px] text-[11px] font-semibold text-black shadow-md hover:brightness-110 transition"
              >
                Book My Experience
                <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-black text-[10px]">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        <Image
          src="/images/about-us-icons/bottom-border.png"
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
