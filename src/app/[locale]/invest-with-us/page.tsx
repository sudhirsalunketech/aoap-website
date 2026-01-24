/* eslint-disable react/no-unescaped-entities */
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/ui/CTAButton";
import GreenCard from "@/components/common/GreenCard";
import { useState } from "react";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { Inter } from "next/font/google";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function InvestWithUsPage() {
  const steps = [
    {
      number: 1,
      icon: "/images/invest-with-us-images/one-icon.png",
      title: "Choose Your Cabin",
      bullets: [
        "Select from our 3 new build cabin design, we will manage them and place them in our high-demand off-road adventure resort.",
        "You own the cabin outright. No shares. No REITs. Just direct ownership of a premium, income-producing asset.",
      ],
    },
    {
      number: 2,
      icon: "/images/invest-with-us-images/two-icon.png",
      title: "Contracting — You Get the Income",
      bullets: [
        "We sign a long term management agreement with you to manage the property for a revenue split and minimum payout.",
        "Under our current structure, this includes a contractual minimum monthly payment of $1,700–$2,400 — depending on the specific cabin and contract terms.",
        "This means you earn predictable monthly income — with none of the operational headaches.",
      ],
      disclaimer:
        "*Minimum income is subject to the terms of the executed agreement. Actual figures depend on final contract selection and investor accreditation verification.",
    },
    {
      number: 3,
      icon: "/images/invest-with-us-images/three-icon.png",
      title: "We Manage Everything",
      bullets: [
        "Because our tiny homes are fully movable and placed on RV-rated utility pedestals — not permanent foundations — they may be classified as tangible personal property. When used in a qualifying active business, this may make them eligible for first-year bonus depreciation up to 100% under the Big Beautiful Bill.",
      ],
      disclaimer:
        "*Please consult your CPA to determine how your participation and income profile affect deductibility.",
    },
  ];
  const featuresData = [
    {
      icon: "/images/invest-with-us-images/leader-icon.png",
      title: "Major Tax Savings",
      description:
        "Use the Big Beautiful Bill to potentially offset active income — which may include income generated through this asset, if structured properly.",
    },
    {
      icon: "/images/invest-with-us-images/growth-icon.png",
      title: "Real Ownership, Real Cash Flow",
      description:
        "You own a luxury cabin placed at a booming resort — not shares, not syndicates. Just real income and direct ownership.",
    },
    {
      icon: "/images/invest-with-us-images/low-management-icon.png",
      title: "Low Management",
      description:
        "We handle everything. The guests, the bookings, the operations. You collect income and just oversee our work.",
    },
  ];

  const greenCardContent = [
    {
      icon: "/images/invest-with-us-images/leader-icon.png",
      title: "Manager of Managers Role",
      description:
        "We define your position in the management contract as an active participant — with clear oversight responsibilities.",
    },
    {
      icon: "/images/invest-with-us-images/leader-icon.png",
      title: "Minimum Monthly Payment",
      description:
        "Even with active structuring, you&apos;ll receive a minimum income, or upside from shared revenue. Whichever one is greater.",
    },
    {
      icon: "/images/invest-with-us-images/leader-icon.png",
      title: "The Big Beautiful Bill",
      description:
        "You may be able to file as an active business — unlocking 100% bonus depreciation and business deductions.",
    },
  ];

  const features = [
    {
      title: "Trail-accessible Creeks & Springs",
      src: "/images/invest-with-us-images/creeks-and-springs.png",
      slug: "trails",
    },
    {
      title: "Custom RC Track",
      src: "/images/invest-with-us-images/custom-rc-tracks.png",
      slug: "rc-track",
    },
    {
      title: "ATV/UTV Trails",
      src: "/images/invest-with-us-images/atv-utv-trails.png",
      slug: "atv-utv-trails",
    },
    {
      title: "6 Stalls ATV/UTV Washbay",
      src: "/images/invest-with-us-images/utv-washbay.png",
      slug: "washbay",
    },
    {
      title: "Drag Strip",
      src: "/images/invest-with-us-images/drag-strip.png",
      slug: "drag-strip",
    },
    {
      title: "All-Level Race Tracks",
      src: "/images/invest-with-us-images/all-race-tracks.png",
      slug: "race-tracks",
    },
    {
      title: "General Store/Mercantile",
      src: "/images/invest-with-us-images/general-store.png",
      slug: "store",
    },
    {
      title: "Coffee Shop",
      src: "/images/invest-with-us-images/coffee-shop.png",
      slug: "store",
    },
    {
      title: "Playground",
      src: "/images/invest-with-us-images/children-sliding.png",
      slug: "playground",
    },
    {
      title: "Resort Pool",
      src: "/images/invest-with-us-images/resort-pool.png",
      slug: "resort-pool",
    },
    {
      title: "Pavilion Venues & Gardens",
      src: "/images/invest-with-us-images/pavillion-and-garden.png",
      slug: "pavilion",
    },
    {
      title: "Lodge Restaurant & Bar",
      src: "/images/invest-with-us-images/lodge-restaurant.png",
      slug: "restaurant",
    },
  ];
  const data = [
    {
      oil: { text: "Return: 10-15%", ok: true },
      real: { text: "Return: 10-15%", ok: true },
      aoa: { text: "Target Return: 14%*", ok: true },
    },
    {
      oil: { text: "Risk: ~80%", ok: false },
      real: { text: "Risk: ~10%", ok: true },
      aoa: { text: "Target Risk: ~10%*", ok: true },
    },
    {
      oil: { text: "Appreciation: Minimal", ok: false },
      real: { text: "Appreciation: 3–4% Yearly", ok: true },
      aoa: { text: "Appreciation: 3–4% Yearly*", ok: true },
    },
    {
      oil: { text: "Management: Low", ok: true },
      real: { text: "Management: High", ok: false },
      aoa: { text: "Management: Low", ok: true },
    },
    {
      oil: { text: "Yearly cashflow: 12–13%", ok: true },
      real: { text: "Yearly cashflow: 5–7%", ok: false },
      aoa: { text: "Yearly cashflow: 10%*", ok: true },
    },
    {
      oil: { text: "Tax benefits: Active Income Deductions", ok: true },
      real: { text: "Tax benefits: Passive Income Deductions", ok: true },
      aoa: { text: "Tax benefits: Active Income Deductions**", ok: true },
    },
  ];

  const members = [
    {
      name: "Michael Hyams",
      title: "Co-Founder",
      img: "/images/invest-with-us-images/michael-pic.png",
      desc: "Michael has been a fixture in the resort business for decades. He has purchased, developed, operated, and sold 12 resorts and 6 casinos, and has received countless awards with national and international recognition. This isn&apos;t his first rodeo!",
    },
    {
      name: "Lorenzo Ayres",
      title: "Co-Founder",
      img: "/images/invest-with-us-images/lorenzo-pic.png",
      desc: "Lorenzo has experience raising millions of dollars in investments in the unique toy space, as well as founding and consulting multiple companies that have scaled to millions of dollars through strong direct-response style digital advertising.",
    },
    {
      name: "Jonathan Strong",
      title: "Chief Marketing Officer",
      img: "/images/invest-with-us-images/jonathan.png",
      desc: "$200M+ ad spend history...",
    },
    {
      name: "Jessica Kanemann",
      title: "Finance Director",
      img: "/images/invest-with-us-images/jessica.png",
      desc: "FP&A",
    },
    {
      name: "Bryan Dutson",
      title: "Investor Relations Advocate",
      img: "/images/invest-with-us-images/bryan.png",
      desc: "Investor Relations Advocate",
    },
  ];

  const faqs = [
    { question: "How Can You Write Off 100% Off Of Your Active Income?" },
    { question: "What Makes This Investment Less Risky?" },
    { question: "How Are We Using Your Funds?" },
    { question: "What&apos;s The Minimum Investment And Who Qualifies?" },
    { question: "What&apos;s an Accredited Investor?" },
    { question: "Is My Money Locked Up Long-Term?" },
    { question: "What Kind Of Returns Should I Expect?" },
    { question: "How fast can I start earning?" },
  ];

  const faqItems = faqs.map((faq) => ({
    question: faq.question,
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  }));

  interface TeamMember {
    name: string;
    title: string;
    img: string;
    desc: string;
  }

  function TeamCard({ member }: { member: TeamMember }) {
    return (
      <div
        className="
        relative w-full max-w-[320px] md:max-w-[320px]
        bg-[#737373]
         rounded-t-[18px] rounded-b-[18px]
        overflow-hidden
        shadow-lg
      "
      >
        <div className="group relative">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-65 transition-opacity duration-500 mix-blend-lighten pointer-events-none z-5">
            <Image
              src="/images/invest-with-us-images/smoke-bg.png"
              alt="smoke overlay"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-[220px] md:h-[300px] w-full overflow-hidden rounded-t-[18px] z-10 m-0">
            <Image
              src={member.img}
              alt={member.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="bg-white px-4 md:px-6 pt-4 md:pt-6 pb-0 leading-none">
            <h3 className="text-[15px] md:text-[17px] font-bold text-[#1A1A1A]">
              {member.name}
            </h3>
            <p className="text-[11px] md:text-[12px] uppercase tracking-wide text-gray-500">
              {member.title}
            </p>
            <p className="text-[12px] md:text-[13px] text-gray-700 mt-2 md:mt-3 leading-relaxed mb-0">
              {member.desc}
            </p>
          </div>
        </div>

        <Image
          src="/images/invest-with-us-images/card-img-border.png"
          alt="bottom border"
          width={600}
          height={40}
          className="
          w-full
          block
          pointer-events-none select-none
          -mt-[8px]
          mix-blend-screen
        "
        />
      </div>
    );
  }

  function Cell({ text, ok }: { text: string; ok: boolean }) {
    return (
      <div className="p-4 border border-gray-200  flex items-center gap-2">
        <Image
          src={
            ok
              ? "/images/invest-with-us-images/correct.png"
              : "/images/invest-with-us-images/cancel.png"
          }
          alt={ok ? "correct icon" : "cancel icon"}
          width={18}
          height={18}
          className="w-[18px] h-[18px]"
        />
        <span>{text}</span>
      </div>
    );
  }

  return (
    <main className="relative w-full bg-white overflow-x-hidden">
      <HeroHeaderV2
        bgImage="/images/invest-with-us-images/invest-with-us-bg.png"
        vectorText="Invest in AOAP"
        heading="For W2 Earners Making $400K+"
        description={`Who Want to Keep More of What They Earn\nWe Are Currently In Phase 3 of Investing`}
      />
      <section className="w-full bg-white py-6 md:py-14 px-4">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center">
            {/* Image Section */}
            <div className="relative w-full max-w-full md:max-w-[620px] mx-auto md:mx-0 order-1 md:order-1">
              <div className="relative overflow-hidden rounded-[18px] md:rounded-[18px]">
                <Image
                  src="/images/invest-with-us-images/tiny-home-invest.png"
                  alt="Tiny Home"
                  width={620}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />

                <div className="absolute top-[15px] md:top-[18px] left-[12px] md:left-0 z-20">
                  <Image
                    src="/images/invest-with-us-images/starting-units.png"
                    alt="Starting at 200K: New build Units"
                    width={200}
                    height={40}
                    className="w-auto h-[28px] md:h-[32px] object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="max-w-[520px] mx-auto order-2 md:order-2 flex flex-col md:block">
              {/* Headline Card - Mobile: White card with orange border, Desktop: Just text */}
              <div className="md:hidden bg-white rounded-[14px] border border-[#F59A23] px-4 py-4 mt-6">
                <p className="text-[12px] font-semibold text-[#1E1E1E] text-center leading-tight">
                  Here&apos;s How High-Income Professionals are using
                  Trump&apos;s Big Beautiful Bill to Slash Taxes
                </p>
              </div>

              {/* Desktop headline */}
              <p className="hidden md:block text-[12px] md:text-[14px] font-semibold text-[#1E1E1E] text-center">
                Here&apos;s How High-Income Professionals are using Trump&apos;s
                Big Beautiful Bill to Slash Taxes
              </p>

              <div className="mt-4 md:mt-5 rounded-[14px] border border-[#F59A23] px-4 md:px-6 py-3 md:py-4 text-center">
                <p className="text-[14px] md:text-[18px] font-semibold text-[#F59A23] leading-snug">
                  By Owning a Tiny Home at our All-Inclusive Adventure Resort
                </p>
              </div>

              {/* CTA Button Section */}
              <div className="mt-5 md:mt-6 flex flex-col items-center">
                <div className="relative w-full md:max-w-[300px] md:w-[300px] h-[44px] md:h-[48px]">
                  <CTAButton
                    text=" "
                    bgColor="#FFFFFF"
                    textColor="#000000"
                    isMobile={false}
                    iconBackgroundColor="transparent"
                    iconSrc="/images/invest-with-us-images/arrow-white.png"
                    className="!rounded-full !w-full md:!w-[300px] !h-[44px] md:!h-[48px] shadow-md flex items-center justify-between px-6"
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[13px] md:text-[14px] font-semibold text-black">
                      Book a Call
                    </span>

                    <span className="text-[9px] md:text-[10px] font-normal opacity-70 text-black leading-tight">
                      Due Diligence Sent After Booking
                    </span>
                  </div>
                </div>

                <p className="mt-3 md:mt-4 text-[10px] md:text-[11px] text-[#403B37] opacity-80 max-w-[380px] text-center">
                  For W2 earners with $400K+ income & $200K+ capital. We'll walk
                  you through how the strategy works, step-by-step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-logo-scroll">
          <Image
            src="/images/invest-with-us-images/logo-belt.png"
            alt="Partner logos"
            width={1200}
            height={120}
            className="h-[60px] md:h-[80px] w-auto object-contain"
          />
          <Image
            src="/images/invest-with-us-images/logo-belt.png"
            alt=""
            width={1200}
            height={120}
            className="h-[60px] md:h-[80px] w-auto object-contain"
          />
        </div>
      </div>
      <section className="w-full flex justify-center py-8 md:py-14 bg-white font-sans overflow-visible">
        <div className="w-full max-w-[1200px] px-4 overflow-visible">
          <h2 className="mb-8 md:mb-10 text-center text-[16px] md:text-[26px] font-semibold text-[#2A2A2A]">
            Here's How It Works in 3 Simple Steps
          </h2>

          <div className="mt-12 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6 items-stretch overflow-visible">
            {steps.map((step) => (
              <div
                key={step.number}
                className="h-full mt-[60px] md:mt-0 overflow-visible relative"
              >
                {/* Large faded background step number */}
                <div className="absolute top-[10px] md:top-[0px] left-1/2 -translate-x-1/2 z-0 pointer-events-none">
                  <span className="text-[140px] md:text-[200px] font-bold text-[#F59A23] opacity-[0.12] md:opacity-[0.10] leading-none select-none">
                    {step.number}
                  </span>
                </div>

                <div className="relative h-full min-h-[280px] md:min-h-[340px] bg-[#FFF1DC] md:bg-[#FFF1DC] px-4 md:px-6 pt-[32px] md:pt-[36px] pb-5 md:pb-6 flex flex-col rounded-lg md:rounded-none overflow-visible z-10">
                  <div className="absolute -top-[50px] md:-top-[96px] left-4 md:left-2 z-40">
                    <Image
                      src={step.icon}
                      alt={`Step ${step.number} icon`}
                      width={60}
                      height={60}
                      className="w-[48px] md:w-[60px] h-auto"
                    />
                  </div>

                  <p
                    className="absolute -top-[2px] md:-top-[6px] left-[56px] md:left-[72px] text-[11px] md:text-sm font-semibold text-[#F59A23]
                z-30
                whitespace-nowrap font-sans
              "
                  >
                    Step {step.number}
                  </p>

                  <Image
                    src="/images/invest-with-us-images/top-grunge-border.png"
                    alt=""
                    width={500}
                    height={40}
                    className="absolute top-0 left-0 w-full object-cover pointer-events-none z-20"
                  />

                  <Image
                    src="/images/invest-with-us-images/bottom-grunge-border.png"
                    alt=""
                    width={500}
                    height={40}
                    className="absolute bottom-0 left-0 w-full object-cover pointer-events-none"
                  />

                  <div className="relative z-10 flex flex-col flex-grow">
                    <div className="mb-4 md:mb-3">
                      <h3 className="text-[16px] md:text-[18px] font-semibold text-[#2A2A2A] font-sans leading-tight">
                        {step.title}
                      </h3>
                    </div>

                    <div className="space-y-3 md:space-y-2 text-[12px] md:text-[13px] font-normal text-[#403B37] leading-[1.5] md:leading-[1.45]">
                      {step.bullets.map((bullet, index) => (
                        <div
                          key={index}
                          className="flex gap-2.5 md:gap-3 items-start"
                        >
                          <Image
                            src="/images/amenities/replaced-bullet.png"
                            alt="bullet-icon"
                            width={18}
                            height={18}
                            className="mt-0.5 md:mt-1 w-[16px] md:w-[18px] h-[16px] md:h-[18px] flex-shrink-0"
                          />
                          <p className="flex-1">{bullet}</p>
                        </div>
                      ))}
                    </div>

                    {step.disclaimer && (
                      <p className="mt-4 md:mt-auto text-[9px] md:text-[10px] font-normal italic text-[#6B645F] leading-relaxed">
                        {step.disclaimer}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`${inter.className} overflow-visible pt-8 md:pt-0`}>
        <h2 className="text-center text-[18px] md:text-[34px] font-semibold text-[#2E4A38] leading-tight mt-0 md:mt-32 mb-8 md:mb-10 px-4">
          Why This Works When Traditional Strategies Don't
        </h2>

        <div className="mx-auto max-w-[1200px] rounded-[28px] overflow-hidden mt-8 md:mt-12 px-4 md:px-0">
          <Image
            src="/images/invest-with-us-images/top-green-grunge.png"
            width={1100}
            height={60}
            className="w-full object-cover"
            priority
            alt="Top grunge border"
          />

          <div
            className="
        flex flex-col md:flex-row
        min-h-[auto] md:min-h-[520px]
        items-center md:items-center
        bg-[#2E4A38]
        px-6 md:px-16
        py-10 md:py-12
        relative
        overflow-hidden
        "
          >
            {/* Vector Background Pattern */}
            <div className="absolute inset-0 opacity-50 pointer-events-none">
              <Image
                src="/images/gearhead-section-images/vector.png"
                alt=""
                fill
                className="object-cover"
              />
            </div>
            {/* Text Content - Left Column */}
            <div className="flex-1 text-white w-full md:w-auto md:pr-10 flex flex-col justify-center relative z-10">
              <h3 className="mb-6 md:mb-7 text-[16px] md:text-[24px] font-bold leading-[1.2] md:leading-[1.15] text-[#F5A623]">
                Most W2 earners are boxed into one answer: "Max out your 401K."
              </h3>

              <p className="mb-5 md:mb-6 max-w-[560px] text-[13px] md:text-[14px] leading-[1.7] md:leading-[1.7] font-normal text-white">
                But this strategy flips the script — by combining a cash-flowing
                asset with IRS-approved equipment classification. W2
                professionals typically can&apos;t take real estate losses
                unless they become real estate professionals or manage an STR
                themselves — which kills the &quot;passive&quot; dream. Our
                approach is different.
              </p>

              <p className="mb-8 md:mb-10 max-w-[560px] text-[13px] md:text-[14px] leading-[1.7] md:leading-[1.7] font-normal text-white">
                By leveraging a modular cabin that behaves like business
                equipment — and placing it in a real, revenue-generating resort
                — you can unlock the kind of first-year write-offs that normally
                require a full-blown business.
              </p>

              {/* CTA Row - Button and Supporting Text Side by Side */}
              <div className="flex flex-col md:flex-row items-stretch md:items-start gap-4 md:gap-5">
                <div className="relative w-full md:w-auto md:flex-shrink-0">
                  <div className="relative w-full md:w-[300px] h-[48px]">
                    <CTAButton
                      text=" "
                      bgColor="#FFFFFF"
                      textColor="#000000"
                      isMobile={false}
                      iconBackgroundColor="transparent"
                      iconSrc="/images/invest-with-us-images/arrow-white.png"
                      className="!rounded-full !w-full !h-[48px] flex items-center justify-between px-6 border border-gray-200"
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-[14px] font-semibold text-black">
                        Book a Call
                      </span>
                      <span className="text-[10px] font-normal opacity-70 text-black leading-tight">
                        Due Diligence Sent After Booking
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[12px] md:text-[13px] leading-[1.5] text-white/90 max-w-[360px] text-center md:text-left mx-auto md:mx-0 md:flex-1 md:self-start">
                  For W2 earners with $400K+ income & $200K+ capital. We'll walk
                  you through how the strategy works, step-by-step.
                </p>
              </div>
            </div>

            {/* Image - Right Column */}
            <div className="w-full md:w-auto md:flex-shrink-0 mt-8 md:mt-0 flex items-center justify-center md:pl-4 relative z-10">
              <div className="relative w-full md:w-[480px] h-auto md:h-[350px] rounded-[20px] overflow-hidden">
                <Image
                  src="/images/invest-with-us-images/modular-cabin.png"
                  alt="Cabin Room Interior"
                  width={480}
                  height={350}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <Image
            src="/images/invest-with-us-images/bottom-green-grunge.png"
            width={1100}
            height={32}
            className="w-full object-cover"
            priority
            alt="Bottom grunge border"
          />
        </div>
      </section>
      <section className="w-full bg-[#FFFDF7] py-6 md:py-6 mt-16 md:mt-24">
        <div className="mx-auto max-w-[1300px] px-4 md:px-10">
          <div className="bg-[#FFF1DC] rounded-3xl md:rounded-none p-6 md:p-0 md:bg-transparent">
            <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-10">
              <div className="flex-1 w-full md:w-auto">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/invest-with-us-images/megaphone.gif"
                    alt="Announcement Icon"
                    width={32}
                    height={32}
                    className="w-[24px] h-[24px] md:w-[32px] md:h-[32px] relative top-[2px] md:top-[1px] flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h2 className="text-[18px] md:text-[22px] font-semibold text-[#2A2A2A] font-sans leading-[1.3] md:leading-[1.15]">
                      Congress Passes Trump&apos;s &quot;Big Beautiful
                      Bill&quot; Bringing 100% Bonus Depreciation
                    </h2>

                    <p className="mt-4 md:mt-[9px] text-[14px] md:text-[15px] font-semibold text-[#2A2A2A] leading-[1.4] md:leading-tight">
                      URGENT for Any W2 Earner Who Wants To Take Advantage Of
                      These Cuts
                      <br />
                      Within The 2025 Tax Year
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center text-[14px] md:text-[10px] text-[#494745] leading-[1.65] md:leading-[1.7] w-full md:w-auto max-w-full">
                <p className="mb-4 md:mb-0">
                  Thanks to the newly passed legislation, often called the
                  &quot;Big Beautiful Bill,&quot; investors can once again
                  immediately write off up to{" "}
                  <strong className="font-semibold">
                    100% of qualified equipment purchases
                  </strong>{" "}
                  — in the same tax year the purchase is made.
                </p>
                <p className="mb-4 md:mb-0">
                  We&apos;ve worked with a team of lawyers and CPAs to structure
                  this entire purchase as{" "}
                  <strong className="font-semibold">ACTIVE INCOME</strong> (see
                  below). You may qualify for these same tax benefits our other
                  investors are taking advantage of in 2025.
                </p>
                <p>
                  For example, if you invest{" "}
                  <strong className="font-semibold">$200,000</strong> in
                  qualified assets, you can potentially deduct the full{" "}
                  <strong className="font-semibold">$200,000</strong> this tax
                  year — dramatically lowering your tax bill, or even creating a
                  paper loss that you can carry forward into future tax years
                  (depending on your individual tax situation).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="mt-16 md:mt-24 text-center mx-auto max-w-[850px] px-4 md:px-6">
          <h2 className="text-[22px] md:text-[34px] font-semibold text-[#2E4A38] md:text-[#2E4A38] leading-tight">
            Why High-Income W2s Love This Strategy
          </h2>
          <p className="mt-3 text-[14px] md:text-[15px] text-[#494745] opacity-70 leading-relaxed">
            This isn&apos;t just about taxes. It&apos;s about smarter
            wealth-building — without changing careers or becoming a landlord.
          </p>
        </div>

        <div className="mt-10 md:mt-14 mx-auto max-w-[1100px] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-4 md:px-6">
          {featuresData.map((item, index) => (
            <div
              key={index}
              className="rounded-[16px] border border-[#FFEBD2] py-8 md:py-10 px-5 md:px-6 text-center bg-white shadow-sm hover:shadow-md transition"
            >
              <Image
                src={item.icon}
                width={40}
                height={40}
                alt={item.title}
                className="mx-auto mb-4 md:mb-5 w-[40px] h-[40px]"
              />

              <h3 className="text-[18px] md:text-[20px] font-semibold text-[#2A2A2A] font-sans leading-[1.2] md:leading-[1.15]">
                {item.title}
              </h3>

              <p className="text-[13px] md:text-[14px] text-[#494745] opacity-80 mt-3 md:mt-2 leading-[1.6] md:leading-relaxed max-w-[280px] mx-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="w-full mt-5 py-12 md:py-20 px-4 md:px-6 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('/images/invest-with-us-images/active-trade-bg.png')`,
        }}
      >
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-[#2E4A38] text-[22px] md:text-[44px] font-semibold leading-[1.3] md:leading-[1.25] px-2">
            How Are You Getting Around the "Active
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>Trade or Business" Rule?
          </h2>

          <p className="text-[#494745] text-[14px] md:text-[15px] mt-4 md:mt-4 opacity-75 leading-[1.6] md:leading-relaxed max-w-[720px] mx-auto text-left md:text-center px-2">
            We&apos;re not getting around it — we&apos;ve structured for it. If
            you&apos;re a high-income W2 earner looking to use this investment
            to offset active income via the 100% Bonus Depreciation from the Big
            Beautiful Bill, here&apos;s how we make that legally and
            operationally viable.
          </p>

          <div className="mt-8 md:mt-14">
            <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {greenCardContent.map((card) => (
                <div
                  key={card.title}
                  className="flex-shrink-0 w-[85vw] md:w-auto"
                >
                  <GreenCard>
                    <div className="flex items-center w-full gap-4 md:gap-6">
                      <div className="flex items-center justify-start w-[48px] md:w-[56px] flex-shrink-0">
                        <Image
                          src={card.icon}
                          width={48}
                          height={48}
                          alt={card.title}
                          className="shrink-0 w-[40px] h-[40px] md:w-[48px] md:h-[48px]"
                        />
                      </div>

                      <div className="flex-1 text-left">
                        <h3 className="text-[14px] md:text-[15px] font-semibold leading-[1.3] text-white">
                          {card.title}
                        </h3>

                        <p className="mt-2 text-[13px] md:text-[14px] leading-[1.5] md:leading-relaxed text-white/90">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </GreenCard>
                </div>
              ))}
            </div>
          </div>

          <p className="text-black text-[14px] md:text-[15px] opacity-95 mt-10 md:mt-16 leading-[1.6] md:leading-relaxed max-w-[850px] mx-auto text-left md:text-center px-2">
            Instead of a passive lease, we create a custom revenue-sharing
            management agreement — built specifically to qualify as an active
            trade or business. Your role is structured as a manager of managers,
            which allows the income and expenses to be reported on Schedule C.
            That opens the door to:
          </p>

          <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-3 md:gap-10 mt-6 md:mt-8 text-[14px] md:text-[15px] text-[#2E4A38] font-medium px-2">
            {[
              "100% bonus depreciation from the Big Beautiful Bill",
              "Active income deductions",
              "Write-offs typically reserved for business owners",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 md:items-center md:gap-2 w-full md:w-auto"
              >
                <Image
                  src="/images/amenities/replaced-bullet.png"
                  width={18}
                  height={18}
                  alt="Checkmark"
                  className="w-[18px] h-[18px] flex-shrink-0 mt-0.5 md:mt-0"
                />
                <span className="text-left flex-1">{item}</span>
              </div>
            ))}
          </div>

          <p className="text-black text-[14px] md:text-[15px] opacity-95 mt-6 leading-[1.6] md:leading-relaxed max-w-[850px] mx-auto text-left md:text-center px-2">
            All without quitting your W2 job — and with hands-off operations
            fully managed by our team.
          </p>

          <div className="w-full flex justify-center mt-8 md:mt-10">
            <div className="h-[1px] w-full bg-[#E89B2C] opacity-60"></div>
          </div>

          <p className="text-[12px] md:text-[13px] opacity-70 mt-5 md:mt-6 italic max-w-[900px] mx-auto leading-[1.5] md:leading-relaxed text-black text-left md:text-center px-2">
            *Your eligibility to deduct income or expense this investment on
            Schedule C depends on your tax profile. We provide custom contracts
            and structure — your CPA determines treatment.
          </p>

          <div className="flex justify-center mt-8 md:mt-12 px-2 md:px-4">
            <div className="relative w-full max-w-full md:max-w-[300px] md:w-[300px] h-[48px]">
              <CTAButton
                text=" "
                bgColor="#FFFFFF"
                textColor="#000000"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-white.png"
                className="!rounded-full !w-full md:!w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[14px] font-semibold text-black">
                  Book a Call
                </span>
                <span className="text-[10px] font-normal opacity-70 text-black leading-tight">
                  Due Diligence Sent After Booking
                </span>
              </div>
            </div>
          </div>

          <p className="text-[12px] md:text-[13px] opacity-70 mt-4 md:mt-2 max-w-[700px] mx-auto leading-[1.5] md:leading-relaxed text-left md:text-center px-2">
            For W2 earners with $400K+ income & $200K+ capital. We'll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section className="w-full bg-[#FFF7EF] py-6 mt-16 md:mt-24">
        <div className="mx-auto max-w-[1300px] px-4 md:px-10">
          {/* Mobile card wrapper (desktop unchanged) */}
          <div className="bg-[#FFF1DC] rounded-3xl md:rounded-none p-6 md:p-0 md:bg-transparent">
            <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-10 text-center md:text-left">
              <div className="flex-1 w-full md:w-auto">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/invest-with-us-images/megaphone.gif"
                    alt="Announcement Icon"
                    width={32}
                    height={32}
                    className="w-[24px] h-[24px] md:w-[32px] md:h-[32px] relative top-[2px] md:top-[1px] flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h2 className="text-[18px] md:text-[22px] font-semibold text-[#2E4A38] leading-snug">
                      What You Actually Own
                    </h2>

                    <p className="mt-3 md:mt-[6px] text-[15px] md:text-[15px] font-normal text-[#494745] leading-[1.5] md:leading-tight">
                      You&apos;re not buying shares in a fund or investing in a
                      REIT. You own a beautiful, premium, new build tiny homes —
                      located directly on our fully operational, high-demand
                      All-Inclusive adventure resort.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center text-[13px] md:text-[10px] text-[#494745] leading-[1.65] md:leading-[1.7] w-full md:w-auto max-w-full">
                <p className="mt-4 md:mt-0">
                  This is direct asset ownership — a real, cash-flowing Tiny
                  Home that generates monthly income and qualifies for tax
                  advantages under the Big Beautiful Bill with bonus
                  depreciation up to 100%.
                </p>
                <p className="mt-4">
                  We take care of the rest — including the guests, maintenance,
                  insurance, and property taxes. It&apos;s as hands-off as it
                  gets — but with all the upside of asset ownership.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <br />
      <section
        className="relative w-full bg-cover bg-top bg-no-repeat py-10 md:py-14 flex justify-center"
        style={{
          backgroundImage: "url('/images/invest-with-us-images/map-bg.png')",
        }}
      >
        <div className="max-w-[1100px] mx-auto text-center px-4 md:px-3 w-full">
          <h2 className="text-[22px] md:text-[34px] font-semibold text-[#2F2C28]">
            Where Is This Resort Located?
          </h2>

          <div className="mt-4 md:mt-4 space-y-3 md:space-y-0">
            <p className="text-[#463F38] text-[14px] md:text-[14px] leading-[1.6] md:leading-relaxed max-w-[720px] mx-auto">
              AOAP is a 383-acre, all-inclusive Adventure resort located in Jay,
              Oklahoma between Bentonville, AR and Tulsa, OK — just 20 minutes
              from Grand Lake, one of the top outdoor destinations in the
              Central South.
            </p>
            <p className="text-[#463F38] text-[14px] md:text-[14px] leading-[1.6] md:leading-relaxed max-w-[720px] mx-auto">
              It&apos;s already built. Already cash flowing. Already attracting
              thousands of guests from across 5 states — and now, you can own a
              piece of it.
            </p>
          </div>

          <div className="relative mx-auto max-w-[900px] rounded-[20px] md:rounded-[24px] overflow-hidden mt-8 md:mt-10 h-[280px] md:h-[420px] w-full">
            <a
              href="https://www.google.com/maps?q=36.4368,-94.8090"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-0"
              aria-label="Open AOAP location on Google Maps"
            >
              <Image
                src="/images/invest-with-us-images/map-aoap.png"
                alt="AOAP Map – Open in Google Maps"
                fill
                className="object-cover cursor-pointer"
                priority
              />
            </a>

            <div className="absolute left-[5%] md:left-[7%] bottom-[25%]">
              <a
                href="https://www.google.com/maps?q=Tulsa,OK"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-20 bg-black text-white px-2 md:px-3 py-1 text-[10px] md:text-xs rounded-md block hover:bg-[#222]"
              >
                Tulsa, OK
              </a>

              <span className="absolute left-[70px] md:left-[85px] top-[20px] md:top-[22px] text-white text-[10px] md:text-[11px] font-semibold">
                1H 20M
              </span>
            </div>

            <div className="absolute left-[42%] md:left-[44%] bottom-[40%] md:bottom-[42%]">
              <a
                href="https://www.google.com/maps?q=36.4368,-94.8090"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-20 bg-black text-white px-2 md:px-3 py-1 text-[10px] md:text-xs rounded-md font-medium hover:bg-[#222]"
              >
                AOAP
              </a>
            </div>

            <div className="absolute right-[5%] md:right-[7%] bottom-[25%] md:bottom-[27%] text-right">
              <a
                href="https://www.google.com/maps?q=Bentonville,AR"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-20 bg-black text-white px-2 md:px-3 py-1 text-[10px] md:text-xs rounded-md block hover:bg-[#222]"
              >
                Bentonville, AR
              </a>

              <span className="absolute right-[65px] md:right-[82px] top-[20px] md:top-[22px] text-white text-[10px] md:text-[11px] font-semibold">
                45 Min
              </span>
            </div>
          </div>

          <div className="flex justify-center mt-6 md:mt-8 px-4 md:px-0">
            <div className="relative w-full max-w-full md:max-w-[300px] md:w-[300px] h-[48px]">
              <CTAButton
                text=" "
                bgColor="#FFFFFF"
                textColor="#000000"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-white.png"
                className="!rounded-full !w-full md:!w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-semibold text-[14px] md:text-[15px] text-black">
                  Book a Call
                </span>
                <span className="text-[10px] opacity-70 leading-tight md:leading-none text-black">
                  Due Diligence Sent After Booking
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 md:mt-2 text-[12px] md:text-[11px] text-[#403B37] opacity-80 leading-[1.4] md:leading-snug px-4 md:px-0">
            For W2 earners with $400K+ income & $200K+ capital. We'll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section className="w-full bg-[#FFF7EF] py-8 md:py-6 mt-16 md:mt-24">
        <div className="max-w-[1250px] mx-auto flex flex-col md:flex-row justify-between items-start gap-6 px-4 md:px-6">
          <div className="w-full md:w-[42%] text-center md:text-left">
            <h2 className="text-[20px] md:text-[46px] font-semibold leading-[1.3] md:leading-tight text-[#2E2C2A]">
              We are literally the Disneyland <br className="hidden md:block" />
              <span className="md:hidden"> </span>for
              <span className="relative inline-block z-[5]">
                Moto Enthusiasts
                <Image
                  src="/images/invest-with-us-images/vector.png"
                  alt="highlight stroke"
                  width={380}
                  height={60}
                  className="
        absolute
        left-1/2
        -translate-x-1/2
        md:left-0
        md:translate-x-0
        bottom-[-6px] md:bottom-[-8px]
        w-full
        h-[24px] md:h-[28px]
        z-[-1]
        object-cover
        pointer-events-none
      "
                />
              </span>
            </h2>
          </div>

          <div className="w-full md:w-[48%] md:pr-10 text-[14px] md:text-[15px] leading-[1.6] text-[#5A5752] text-center md:text-left space-y-4 md:space-y-0 max-w-full md:max-w-none">
            <p className="md:mt-0">
              America's Outdoor Adventure Park isn't just an off-road park; it's
              a one-of-a-kind all-inclusive resort designed for thrill-seekers
              and families alike.
            </p>

            <p className="md:mt-4">
              With 380 RV spots, 31 cabins (totaling 55 units), four bars, a 5
              star restaurant, a sprawling pool complex, racetracks, and
              extensive trails, we offer an unparalleled experience. Our appeal
              stretches far beyond a regional draw. Customers from coast to
              coast visit for our major events or indulge in our 3 or 5 day
              "Ultimate Experience" all-inclusive packages.
            </p>

            <p className="md:mt-4">
              Everyone leaves loving the adrenaline-filled, family-friendly
              vacation we deliver.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-[20px] md:text-[28px] font-semibold text-[#2A2A2A] md:text-white mb-6 md:mb-8">
            Just take a look at our amenities
          </h2>

          <div className="mt-6 md:mt-0 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {features.map((item, i) => (
              <Link
                key={i}
                href={`/en/all-inclusive-experience/${item.slug}`}
                className="
      relative overflow-hidden rounded-xl group
      flex-shrink-0 w-[85vw] md:w-full h-[200px] md:h-[280px] block
    "
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <p className="absolute bottom-4 left-0 right-0 text-center text-white text-sm md:text-base font-medium px-3">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden md:block mt-12 max-w-7xl mx-auto px-4">
          <Link
            href="/en/all-inclusive-experience/cigar-and-vip-lounge"
            className="block cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-xl group h-[320px]">
              <Image
                src="/images/invest-with-us-images/vip-launge.png"
                alt="coming-soon"
                width={1200}
                height={600}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <p className="absolute bottom-6 left-0 right-0 text-center text-white text-base md:text-lg font-medium">
                Cigar and VIP Lounge - Coming Soon in 2026!
              </p>
            </div>
          </Link>
        </div>

        <div className="text-center mt-8 md:mt-12 px-4">
          <div className="flex justify-center">
            <div className="relative w-full max-w-full md:max-w-[300px] md:w-[300px] h-[48px]">
              <CTAButton
                text=" "
                bgColor="#F59A23"
                textColor="#FFFFFF"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-white.png"
                className="!rounded-full !w-full md:!w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-semibold text-[14px] md:text-[15px] text-white">
                  Book a Call
                </span>
                <span className="text-[10px] opacity-90 leading-tight md:leading-none text-white">
                  Due Diligence Sent After Booking
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 md:mt-3 text-[12px] md:text-[11px] text-[#403B37] md:text-white opacity-80 leading-[1.4] md:leading-snug text-center">
            For W2 earners with $400K+ income & $200K+ capital. We'll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section className="bg-[#F5E8D9] py-12 md:py-20 w-full">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-[24px] md:text-4xl font-semibold">
              How We Stack Up
            </h2>
            <p className="text-gray-500 mt-1 text-[14px] md:text-base">
              A Qualitative Comparison
            </p>
          </div>

          {/* Mobile: Vertical Stack */}
          <div className="flex flex-col md:hidden gap-4">
            {/* Oil & Gas Card */}
            <div className="bg-white rounded-xl shadow overflow-hidden">
              <div className="p-4 text-center bg-neutral-200 font-semibold border-b border-gray-200">
                Oil & Gas
              </div>
              <div className="divide-y divide-gray-200">
                {data.map((row, index) => (
                  <div key={index} className="p-4 flex items-center gap-3">
                    <Image
                      src={
                        row.oil.ok
                          ? "/images/invest-with-us-images/correct.png"
                          : "/images/invest-with-us-images/cancel.png"
                      }
                      alt={row.oil.ok ? "correct icon" : "cancel icon"}
                      width={18}
                      height={18}
                      className="w-[18px] h-[18px] flex-shrink-0"
                    />
                    <span className="text-[14px] text-gray-800">
                      {row.oil.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Estate Card */}
            <div className="bg-white rounded-xl shadow overflow-hidden">
              <div className="p-4 text-center bg-neutral-200 font-semibold border-b border-gray-200">
                Real Estate
              </div>
              <div className="divide-y divide-gray-200">
                {data.map((row, index) => (
                  <div key={index} className="p-4 flex items-center gap-3">
                    <Image
                      src={
                        row.real.ok
                          ? "/images/invest-with-us-images/correct.png"
                          : "/images/invest-with-us-images/cancel.png"
                      }
                      alt={row.real.ok ? "correct icon" : "cancel icon"}
                      width={18}
                      height={18}
                      className="w-[18px] h-[18px] flex-shrink-0"
                    />
                    <span className="text-[14px] text-gray-800">
                      {row.real.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* AOA's Investment Card */}
            <div className="bg-white rounded-xl shadow overflow-hidden relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-md text-sm font-semibold shadow-md z-10">
                Best Value
              </div>
              <div className="p-4 text-center font-semibold bg-orange-50 border-b border-gray-200 pt-6">
                AOA&apos;s Investment
              </div>
              <div className="divide-y divide-gray-200">
                {data.map((row, index) => (
                  <div key={index} className="p-4 flex items-center gap-3">
                    <Image
                      src={
                        row.aoa.ok
                          ? "/images/invest-with-us-images/correct.png"
                          : "/images/invest-with-us-images/cancel.png"
                      }
                      alt={row.aoa.ok ? "correct icon" : "cancel icon"}
                      width={18}
                      height={18}
                      className="w-[18px] h-[18px] flex-shrink-0"
                    />
                    <span className="text-[14px] text-gray-800">
                      {row.aoa.text}
                    </span>
                  </div>
                ))}
              </div>
              <div className="p-4 space-y-2 border-t border-gray-200">
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  *Return and risk metrics are based on what management believes
                  can be achievable results may vary. Please consult your
                  financial advisor.
                </p>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  **Tax treatment may vary based on your personal situation.
                  Please consult with your CPA
                </p>
              </div>
            </div>
          </div>

          {/* Desktop: Original Grid Layout */}
          <div className="hidden md:grid grid-cols-3 divide-x bg-white rounded-xl shadow">
            <div
              className="p-4 text-center bg-neutral-200 font-semibold
  border border-gray-200 shadow-[0_0_6px_rgba(0,0,0,0.12)]"
            >
              Oil & Gas
            </div>

            <div
              className="p-4 text-center bg-neutral-200 font-semibold
  border border-gray-200 shadow-[0_0_6px_rgba(0,0,0,0.12)]"
            >
              Real Estate
            </div>

            <div
              className="relative p-4 text-center font-semibold bg-orange-50
  border border-gray-200 shadow-[0_0_6px_rgba(0,0,0,0.12)]"
            >
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-md text-sm shadow">
                Best Value
              </span>
              AOA&apos;s Investment
            </div>

            {data.map((row, index) => (
              <React.Fragment key={index}>
                <Cell text={row.oil.text} ok={row.oil.ok} />
                <Cell text={row.real.text} ok={row.real.ok} />
                <Cell text={row.aoa.text} ok={row.aoa.ok} />
              </React.Fragment>
            ))}
          </div>

          <div className="flex justify-center mt-8 md:mt-12 px-4 md:px-0">
            <div className="relative w-full max-w-full md:max-w-[300px] md:w-[300px] h-[48px]">
              <CTAButton
                text=" "
                bgColor="#F59A23"
                textColor="#FFFFFF"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-white.png"
                className="!rounded-full !w-full md:!w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-semibold text-[14px] md:text-[15px] text-white">
                  Book a Call
                </span>
                <span className="text-[10px] opacity-90 leading-tight md:leading-none text-white">
                  Due Diligence Sent After Booking
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 md:mt-3 text-[12px] md:text-[11px] leading-[1.4] md:leading-tight text-center text-[#6b6b6b] max-w-full break-words whitespace-normal px-4 md:px-0">
            For W2 earners with $400K+ income & $200K+ capital. We'll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] rounded-[28px] overflow-hidden mt-8">
        <Image
          src="/images/invest-with-us-images/top-green-grunge.png"
          width={1100}
          height={60}
          className="w-full object-cover"
          alt="Top border"
          priority
        />
        <div
          className="
          relative
          px-4 md:px-6 py-12 md:py-16
          bg-[#2E4A38]"
        >
          <div className="relative z-10">
            <h2 className="text-center text-white font-semibold text-[22px] md:text-[36px] leading-tight">
              The Team Behind <br className="md:hidden" />
              <span className="text-[#E89B2C] block md:inline">
                America&apos;s Outdoor
                <br className="md:hidden" />
                <span className="md:hidden"> </span>Adventure Park
              </span>
            </h2>

            <div className="mt-10 md:mt-14 flex flex-col items-center gap-6 md:gap-10">
              <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-2 justify-items-center w-full max-w-full">
                {members.slice(0, 2).map((m, i) => (
                  <TeamCard key={i} member={m} />
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 justify-items-center w-full max-w-full">
                {members.slice(2).map((m, i) => (
                  <TeamCard key={i} member={m} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <Image
          src="/images/invest-with-us-images/bottom-green-grunge.png"
          width={1100}
          height={40}
          className="w-full object-cover"
          alt="Bottom border"
          priority
        />
      </section>
      <section className="max-w-[950px] mx-auto px-4 md:px-6 py-12 md:py-20">
        <h2 className="text-center text-[24px] md:text-[34px] font-semibold text-[#1A1A1A]">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-500 mt-1 text-[14px] md:text-base">
          We've got all your answers
        </p>

        <AccordionFAQ items={faqItems} />
      </section>
      <ScenicFooterBlock />
    </main>
  );
}
