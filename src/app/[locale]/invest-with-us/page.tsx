"use client";

import React from "react";
import Image from "next/image";
import HeroHeader from "@/components/common/HeroHeader";
import CTAButton from "@/components/ui/CTAButton";
import GreenCard from "@/components/common/GreenCard";
import { useState } from "react";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { Inter } from "next/font/google";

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
        "Even with active structuring, you’ll receive a minimum income, or upside from shared revenue. Whichever one is greater.",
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
    },
    {
      title: "Custom RC Track",
      src: "/images/invest-with-us-images/custom-rc-tracks.png",
    },
    {
      title: "ATV/UTV Trails",
      src: "/images/invest-with-us-images/atv-utv-trails.png",
    },
    {
      title: "6 Stalls ATV/UTV Washbay",
      src: "/images/invest-with-us-images/utv-washbay.png",
    },
    {
      title: "Drag Strip",
      src: "/images/invest-with-us-images/drag-strip.png",
    },
    {
      title: "All-Level Race Tracks",
      src: "/images/invest-with-us-images/all-race-tracks.png",
    },

    {
      title: "General Store/Mercantile",
      src: "/images/invest-with-us-images/general-store.png",
    },
    {
      title: "Coffee Shop",
      src: "/images/invest-with-us-images/coffee-shop.png",
    },
    {
      title: "Playground",
      src: "/images/invest-with-us-images/children-sliding.png",
    },

    {
      title: "Resort Pool",
      src: "/images/invest-with-us-images/resort-pool.png",
    },
    {
      title: "Pavilion Venues & Gardens",
      src: "/images/invest-with-us-images/pavillion-and-garden.png",
    },
    {
      title: "Lodge Restaurant & Bar",
      src: "/images/invest-with-us-images/lodge-restaurant.png",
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
      desc: "Michael has been a fixture in the resort business for decades. He has purchased, developed, operated, and sold 12 resorts and 6 casinos, and has received countless awards with national and international recognition. This isn’t his first rodeo!",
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
    { question: "What’s The Minimum Investment And Who Qualifies?" },
    { question: "What’s an Accredited Investor?" },
    { question: "Is My Money Locked Up Long-Term?" },
    { question: "What Kind Of Returns Should I Expect?" },
    { question: "How fast can I start earning?" },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        relative w-full max-w-[320px]
        bg-[#737373]
         rounded-t-[18px] rounded-b-[18px]
        overflow-hidden
        shadow-lg
      "
      >
        {/* only this wrapper gets hover effect */}
        <div className="group relative">
          {/* Hover smoke effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-65 transition-opacity duration-500 mix-blend-lighten pointer-events-none z-5">
            <Image
              src="/images/invest-with-us-images/smoke-bg.png"
              alt="smoke overlay"
              fill
              className="object-cover"
            />
          </div>

          {/* portrait */}
          <div className="relative h-[300px] w-full overflow-hidden rounded-t-[18px] z-10 m-0">
            <Image
              src={member.img}
              alt={member.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* content */}
          <div className="bg-white px-6 pt-6 pb-0 leading-none">
            <h3 className="text-[17px] font-bold text-[#1A1A1A]">
              {member.name}
            </h3>
            <p className="text-[12px] uppercase tracking-wide text-gray-500">
              {member.title}
            </p>
            <p className="text-[13px] text-gray-700 mt-3 leading-relaxed mb-0">
              {member.desc}
            </p>
          </div>
        </div>

        {/* border image unaffected by overlay */}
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
    <main className="relative w-full bg-white">
      {/* HERO HEADER */}
      <HeroHeader
        bgImage="/images/invest-with-us-images/invest-with-us-bg.png"
        vectorText="Invest in AOAP"
        heading="For W2 Earners Making $400K+"
        description={`Who Want to Keep More of What They Earn\nWe Are Currently In Phase 3 of Investing`}
      />
      <section className="w-full bg-white py-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            {/* LEFT — IMAGE BLOCK */}
            <div className="relative w-full max-w-[620px]">
              <div className="relative overflow-hidden rounded-[18px]">
                <Image
                  src="/images/invest-with-us-images/tiny-home.png"
                  alt="Tiny Home"
                  width={620}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />

                {/* BADGE — FIGMA ACCURATE */}
                <div className="absolute top-[16px] left-[16px] z-20 flex items-center">
                  {/* RIBBON CUT (NOT POINTY) */}
                  <div className="relative">
                    <div
                      className="
                      w-[10px] h-[20px]
                      bg-[#F59A23]
                      skew-y-[-20deg]
                      rounded-l-[2px]
                    "
                    />
                  </div>

                  {/* ORANGE PILL */}
                  <div
                    className="
                    bg-[#F59A23]
                    text-white
                    text-[10.5px]
                    font-semibold
                    px-3
                    py-[5px]
                    rounded-r-full
                    shadow-[0_2px_6px_rgba(0,0,0,0.15)]
                    whitespace-nowrap
                  "
                  >
                    Starting at 200K: New build Units
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — CONTENT BLOCK */}
            <div className="max-w-[520px]">
              <p className="text-[14px] font-semibold text-[#1E1E1E] text-center md:text-left">
                Here’s How High-Income Professionals are using Trump’s Big
                Beautiful Bill to Slash Taxes
              </p>

              {/* ORANGE OUTLINED BOX */}
              <div className="mt-5 rounded-[14px] border border-[#F59A23] px-6 py-4 text-center">
                <p className="text-[18px] font-semibold text-[#F59A23] leading-snug">
                  By Owning a Tiny Home at our All-Inclusive Adventure Resort
                </p>
              </div>

              {/* CTA */}
              <div className="mt-6 flex flex-col items-center md:items-start">
                <div className="relative w-[300px] h-[48px]">
                  <CTAButton
                    bgColor="#FFFDF7"
                    textColor="#000000"
                    isMobile={false}
                    iconBackgroundColor="transparent"
                    iconSrc="/images/invest-with-us-images/arrow-for-button.png"
                    className="
                    !rounded-full
                    !w-[300px]
                    !h-[48px]
                    shadow-md
                    flex
                    items-center
                    justify-between
                    px-6
                  "
                  />

                  {/* CENTERED BUTTON TEXT */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-[14px] font-semibold text-black">
                      Book a Call
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-[11px] text-[#403B37] opacity-80 max-w-[380px] text-center md:text-left">
                  For W2 earners with $400K+ income & $200K+ capital. We’ll walk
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
            className="h-[80px] w-auto object-contain"
          />
          <Image
            src="/images/invest-with-us-images/logo-belt.png"
            alt=""
            width={1200}
            height={120}
            className="h-[80px] w-auto object-contain"
          />
        </div>
      </div>
      {/* STEPS SECTION */}
      <section className="w-full flex justify-center py-20 bg-white font-sans">
        <div className="w-full max-w-[1200px] px-4">
          {/* SECTION HEADING */}
          <h2 className="mb-14 text-center text-[28px] md:text-[32px] font-semibold text-[#2A2A2A]">
            Here’s How It Works in 3 Simple Steps
          </h2>

          {/* CARDS GRID */}
          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {steps.map((step) => (
              <div key={step.number} className="h-full">
                {/* CARD */}
                <div className="relative h-full min-h-[420px] bg-[#FFF1DC] px-8 pt-[50px] pb-8 flex flex-col">
                  {/* STEP ICON */}
                  <div className="absolute -top-[68px] left-2 z-40">
                    <Image
                      src={step.icon}
                      alt={`Step ${step.number} icon`}
                      width={60}
                      height={60}
                      className="w-[60px] h-auto"
                    />
                  </div>

                  {/* STEP LABEL */}
                  <p
                    className="absolute -top-[9px] left-[96px] text-xl font-semibold text-[#F59A23]
                z-30
                whitespace-nowrap font-sans
              "
                  >
                    Step {step.number}
                  </p>

                  {/* TOP BORDER */}
                  <Image
                    src="/images/invest-with-us-images/top-grunge-border.png"
                    alt=""
                    width={500}
                    height={40}
                    className="absolute top-0 left-0 w-full object-cover pointer-events-none z-20"
                  />

                  {/* BOTTOM BORDER */}
                  <Image
                    src="/images/invest-with-us-images/bottom-grunge-border.png"
                    alt=""
                    width={500}
                    height={40}
                    className="absolute bottom-0 left-0 w-full object-cover pointer-events-none"
                  />

                  {/* CONTENT */}
                  <div className="relative z-10 flex flex-col flex-grow">
                    {/* TITLE */}
                    <div className="min-h-[56px] mb-5">
                      <h3 className="text-[22px] font-semibold text-[#2A2A2A] font-sans">
                        {step.title}
                      </h3>
                    </div>

                    {/* BULLETS */}
                    <div className="space-y-3 text-[14px] font-normal text-[#403B37] leading-[1.55]">
                      {step.bullets.map((bullet, index) => (
                        <div key={index} className="flex gap-3 items-start">
                          <Image
                            src="/images/invest-with-us-images/annousement-icon.png"
                            alt=""
                            width={18}
                            height={18}
                            className="mt-1 w-[18px] h-[18px] flex-shrink-0"
                          />
                          <p>{bullet}</p>
                        </div>
                      ))}
                    </div>

                    {/* DISCLAIMER */}
                    {step.disclaimer && (
                      <p className="mt-auto pt-5 text-[11px] font-normal italic text-[#6B645F]">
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
      <section className={inter.className}>
        {/* WHY THIS WORKS heading */}
        <h2 className="text-center text-[28px] md:text-[34px] font-semibold text-[#2E4A38] leading-tight mt-32 mb-10">
          Why This Works When Traditional Strategies Don’t
        </h2>

        <div className="mx-auto max-w-[1200px] rounded-[28px] overflow-hidden mt-12">
          {/* Top grunge border */}
          <Image
            src="/images/invest-with-us-images/top-green-grunge.png"
            width={1100}
            height={60}
            className="w-full object-cover"
            priority
            alt="Top grunge border"
          />

          {/* Green content container */}
          <div
            className="
        flex flex-col md:flex-row
        min-h-[440px] md:min-h-[480px]
        items-center
        bg-[#2E4A38]
        px-6 md:px-14
      "
          >
            {/* TEXT SECTION */}
            <div className="flex-1 text-white">
              <h3 className="mb-4 text-[20px] md:text-[22px] font-semibold leading-snug text-[#F5A623]">
                Most W2 earners are boxed into one answer: “Max out your 401K.”
              </h3>

              <p className="mb-3 max-w-[560px] text-[13px] md:text-[14px] leading-[1.8] font-normal text-white/85">
                But this strategy flips the script — by combining a cash-flowing
                asset with IRS-approved equipment classification. W2
                professionals typically can&apos;t take real estate losses
                unless they become real estate professionals or manage an STR
                themselves — which kills the &quot;passive&quot; dream. Our
                approach is different.
              </p>

              <p className="mb-6 max-w-[560px] text-[13px] md:text-[14px] leading-[1.8] font-normal text-white/85">
                By leveraging a modular cabin that behaves like business
                equipment — and placing it in a real, revenue-generating resort
                — you can unlock the kind of first-year write-offs that normally
                require a full-blown business.
              </p>

              {/* CTA + helper text */}
              <div className="flex flex-row items-center gap-3 flex-nowrap">
                <div className="relative w-[300px] h-[48px]">
                  <CTAButton
                    text=""
                    bgColor="#FFFFFF"
                    textColor="#000000"
                    isMobile={false}
                    iconBackgroundColor="transparent"
                    iconSrc="/images/invest-with-us-images/arrow-for-btn.png"
                    className="!rounded-[40px] !w-[300px] !h-[48px] shadow-md flex items-center justify-between px-5"
                  />

                  {/* overlay text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[14px] font-semibold text-black">
                      Book a Call
                    </span>
                    <span className="text-[10px] font-normal opacity-70 text-black leading-tight">
                      Due Diligence Sent After Booking
                    </span>
                  </div>
                </div>

                <p className="text-[12px] leading-snug tracking-tight text-white/70 max-w-[340px]">
                  For W2 earners with $400K+ income & $200K+ capital. We’ll walk
                  you through how the strategy works, step-by-step.
                </p>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <Image
              src="/images/invest-with-us-images/modular-cabin.png"
              alt="Cabin Room Interior"
              width={380}
              height={260}
              className="w-[280px] h-[180px] md:w-[380px] md:h-[260px] shrink-0 rounded-[16px] object-cover shadow-xl"
              priority
            />
          </div>

          {/* Bottom grunge border */}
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
      <section className="w-full bg-[#FFFDF7] py-6 mt-24">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-center md:items-center gap-10">
            {/* LEFT BLOCK */}
            <div className="flex-1">
              <div className="flex items-start gap-3">
                <Image
                  src="/images/invest-with-us-images/megaphone.gif"
                  alt="Announcement Icon"
                  width={32}
                  height={32}
                  className="w-[28px] h-[28px] md:w-[32px] md:h-[32px] relative top-[1px]"
                />

                <div>
                  <h2 className="text-[22px] font-semibold text-[#2A2A2A] font-sans leading-[1.15]">
                    Congress Passes Trump’s “Big Beautiful Bill” Bringing 100%
                    Bonus Depreciation
                  </h2>

                  <p className="mt-[9px] text-[14px] md:text-[15px] font-normal text-[#494745] leading-tight">
                    URGENT for Any W2 Earner Who Wants To Take Advantage Of
                    These Cuts
                    <br />
                    Within The 2025 Tax Year
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT BLOCK */}
            <div className="flex-1 flex flex-col justify-center text-[7px] md:text-[10px] text-[#494745] leading-[1.7]">
              Thanks to the newly passed legislation, often called the “Big
              Beautiful Bill,” investors can once again immediately write off up
              to 100% of qualified equipment purchases — in the same tax year
              the purchase is made.
              <br />
              <br />
              We’ve worked with a team of lawyers and CPAs to structure this
              entire purchase as ACTIVE INCOME. You may qualify for these same
              tax benefits if your investors are filing depreciation in 2025.
              For example, if you invest $200,000 in qualified assets, you can
              potentially deduct the full $200,000 this tax year — dramatically
              lowering your tax bill or even creating a paper loss that you can
              carry forward into future tax years (depending on your individual
              tax situation).
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="mt-24 text-center mx-auto max-w-[850px] px-6">
          <h2 className="text-[30px] md:text-[34px] font-semibold text-[#2E4A38] leading-tight">
            Why High-Income W2s Love This Strategy
          </h2>
          <p className="mt-3 text-[15px] text-[#494745] opacity-70 leading-relaxed">
            This isn&apos;t just about taxes. It&apos;s about smarter
            wealth-building — without changing careers or becoming a landlord.
          </p>
        </div>

        <div className="mt-14 mx-auto max-w-[1100px] grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          {featuresData.map((item, index) => (
            <div
              key={index}
              className="rounded-[16px] border border-[#FFEBD2] py-10 px-6 text-center bg-white shadow-sm hover:shadow-md transition"
            >
              <Image
                src={item.icon}
                width={40}
                height={40}
                alt={item.title}
                className="mx-auto mb-5"
              />

              <h3 className="text-[20px] font-semibold text-[#2A2A2A] font-sans leading-[1.15]">
                {item.title}
              </h3>

              <p className="text-[14px] text-[#494745] opacity-80 mt-2 leading-relaxed max-w-[280px] mx-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="w-full mt-5 py-20 px-6 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('/images/invest-with-us-images/active-trade-bg.png')`,
        }}
      >
        <div className="max-w-[1200px] mx-auto text-center">
          {/* HEADING */}
          <h2 className="text-[#2E4A38] text-[34px] md:text-[44px] font-semibold leading-[1.25]">
            How Are You Getting Around the “Active
            <br />
            Trade or Business” Rule?
          </h2>

          {/* DESCRIPTION */}
          <p className="text-[#494745] text-[15px] mt-4 opacity-75 leading-relaxed max-w-[720px] mx-auto">
            We&apos;re not getting around it — we&apos;ve structured for it. If
            you&apos;re a high-income W2 earner looking to use this investment
            to offset active income via the 100% Bonus Depreciation from the Big
            Beautiful Bill, here&apos;s how we make that legally and
            operationally viable.
          </p>

          {/* GREEN CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {greenCardContent.map((card) => (
              <GreenCard key={card.title}>
                <div className="flex items-center w-full gap-6">
                  {/* LEFT COLUMN — IMAGE */}
                  <div className="flex items-center justify-start w-[56px]">
                    <Image
                      src={card.icon}
                      width={48}
                      height={48}
                      alt={card.title}
                      className="shrink-0"
                    />
                  </div>

                  {/* RIGHT COLUMN — CONTENT */}
                  <div className="flex-1 text-left">
                    <h3 className="text-[15px] font-semibold leading-[1.3] text-white">
                      {card.title}
                    </h3>

                    <p className="mt-2 text-[14px] leading-relaxed text-white/90">
                      {card.description}
                    </p>
                  </div>
                </div>
              </GreenCard>
            ))}
          </div>

          {/* EXPLANATION */}
          <p className="text-black text-[15px] opacity-95 mt-16 leading-relaxed max-w-[850px] mx-auto">
            Instead of a passive lease, we create a custom revenue-sharing
            management agreement — built specifically to qualify as an active
            trade or business. Your role is structured as a manager of managers,
            allowing income and expenses to be reported appropriately.
          </p>

          {/* BULLETS */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-10 mt-8 text-[15px] text-[#2E4A38] font-medium">
            {[
              "100% bonus depreciation",
              "Active income deductions",
              "Business-level write-offs",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  width={20}
                  height={20}
                  alt=""
                />
                {item}
              </div>
            ))}
          </div>

          {/* DIVIDER */}
          <div className="w-full flex justify-center mt-10">
            <div className="h-[1px] w-full bg-[#E89B2C] opacity-60"></div>
          </div>

          {/* DISCLAIMER */}
          <p className="text-[13px] opacity-70 mt-6 italic max-w-[900px] mx-auto leading-relaxed text-black">
            *Eligibility for Schedule C treatment and depreciation depends on
            your individual tax profile. We provide the structure — consult your
            CPA for tax treatment.
          </p>

          {/* CTA */}
          <div className="flex justify-center mt-12">
            <div className="relative w-[300px] h-[48px]">
              <CTAButton
                text="Book A Call"
                bgColor="#FFFFFF"
                textColor="#000000"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-for-button.png"
                className="!rounded-full !w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-semibold text-[15px] text-black">
                  Book a Call
                </span>
                <span className="text-[10px] opacity-70 leading-none text-black">
                  Due Diligence Sent After Booking
                </span>
              </div>
            </div>
          </div>

          <p className="text-[13px] opacity-70 mt-2 max-w-[700px] mx-auto leading-relaxed">
            For W2 earners with $400K+ income & $200K+ capital. We’ll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section className="w-full bg-[#FFF7EF] py-6 mt-24">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-center md:items-center gap-10">
            {/* LEFT BLOCK */}
            <div className="flex-1">
              <div className="flex items-start gap-3">
                <Image
                  src="/images/invest-with-us-images/megaphone.gif"
                  alt="Announcement Icon"
                  width={32}
                  height={32}
                  className="w-[28px] h-[28px] md:w-[32px] md:h-[32px] relative top-[1px]"
                />

                <div>
                  <h2 className="text-[20px] md:text-[22px] font-semibold text-[#2E4A38] leading-snug">
                    What You Actually Own
                  </h2>

                  <p className="mt-[6px] text-[14px] md:text-[15px] font-normal text-[#494745] leading-tight">
                    You’re not buying shares in a fund or investing in a REIT.
                    You own a beatiful, premium, new build tiny homes — located
                    directly on our fully operational, high-demand All-Inclusive
                    adventure resort.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT BLOCK */}
            <div className="flex-1 flex flex-col justify-center text-[7px] md:text-[10px] text-[#494745] leading-[1.7]">
              This is direct asset ownership — a real, cash-flowing Tiny Home
              that generates monthly income and qualifies for tax advantages
              under the Big Beautiful Bill with bonus depreciation up to 100%.
              <br />
              <br />
              We take care of the rest — including the guests, maintenance,
              insurance, and property taxes. It’s as hands-off as it gets — but
              with all the upside of asset ownership.
            </div>
          </div>
        </div>
      </section>
      <br />
      <section
        className="relative w-full bg-cover bg-top bg-no-repeat py-14 flex justify-center"
        style={{
          backgroundImage: "url('/images/invest-with-us-images/map-bg.png')",
        }}
      >
        <div className="max-w-[1100px] mx-auto text-center px-3 w-full">
          {/* Heading */}
          <h2 className="text-[28px] md:text-[34px] font-semibold text-[#2F2C28]">
            Where Is This Resort Located?
          </h2>

          <p className="mt-4 text-[#463F38] text-[14px] leading-relaxed max-w-[720px] mx-auto">
            AOAP is a 383-acre, all-inclusive Adventure resort located in Jay,
            Oklahoma between Bentonville, AR and Tulsa, OK — just 20 minutes
            from Grand Lake, one of the top outdoor destinations in the Central
            South. It’s already built. Already cash flowing. Already attracting
            thousands of guests from across 5 states — and now, you can own a
            piece of it.
          </p>

          {/* MAP container */}
          <div className="relative mx-auto max-w-[900px] rounded-[24px] overflow-hidden mt-10 h-[420px]">
            <Image
              src="/images/invest-with-us-images/map-aoap.png"
              alt="AOAP Map"
              fill
              className="object-cover"
              priority
            />

            {/* Tulsa marker */}
            <div className="absolute left-[7%] bottom-[25%]">
              <span className="bg-black text-white px-3 py-1 text-xs rounded-md block">
                Tulsa, OK
              </span>
              <span className="absolute left-[85px] top-[22px] text-white text-[11px] font-semibold">
                1H 20M
              </span>
            </div>

            {/* AOAP */}
            <div className="absolute left-[44%] bottom-[42%]">
              <span className="bg-black text-white px-3 py-1 text-xs rounded-md font-medium">
                AOAP
              </span>
            </div>

            {/* Bentonville */}
            <div className="absolute right-[7%] bottom-[27%] text-right">
              <span className="bg-black text-white px-3 py-1 text-xs rounded-md block">
                Bentonville, AR
              </span>
              <span className="absolute right-[82px] top-[22px] text-white text-[11px] font-semibold">
                45 Min
              </span>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <div className="relative w-[300px] h-[48px]">
              <CTAButton
                bgColor="#FFFFFF"
                textColor="#000000"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-white.png"
                className="!rounded-full !w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-semibold text-[15px] text-black">
                  Book a Call
                </span>
                <span className="text-[10px] opacity-70 leading-none text-black">
                  Due Diligence Sent After Booking
                </span>
              </div>
            </div>
          </div>

          <p className="mt-2 text-[11px] text-[#403B37] opacity-80 leading-snug">
            For W2 earners with $400K+ income & $200K+ capital. We’ll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section className="w-full bg-[#FFF7EF] py-6 mt-24">
        <div className="max-w-[1250px] mx-auto flex flex-col md:flex-row justify-between items-start gap-6 px-6">
          {/* ---- LEFT HEADING ---- */}
          <div className="w-full md:w-[42%]">
            <h2 className="text-[15px] md:text-[46px] font-semibold leading-tight text-[#2E2C2A]">
              We are literally the disneyland <br />
              for
              <span className="relative inline-block z-[5]">
                Moto Enthusiasts
                <Image
                  src="/images/invest-with-us-images/vector.png"
                  alt="highlight stroke"
                  width={380}
                  height={60}
                  className="
        absolute
        left-0
        bottom-[-8px]
        w-full
        h-[28px]
        z-[-1]
        object-cover
        pointer-events-none
      "
                />
              </span>
            </h2>
          </div>

          {/* ---- RIGHT CONTENT ---- */}
          <div className="w-full md:w-[48%] md:pr-10 text-[15px] leading-[1.6] text-[#5A5752]">
            <p>
              America’s Outdoor Adventure Park isn’t just an off-road park; it’s
              a one-of-a-kind all-inclusive resort designed for thrill-seekers
              and families alike.
            </p>

            <p className="mt-4">
              With 380+ acres, 8 cabins (sleeping 15 guests), four bars, a
              5-star restaurant, a sprawling pool complex, motocross, and
              extensive trail work, we offer an unparalleled experience.
            </p>

            <p className="mt-4">
              Our appeal stretches far beyond regional draw. Customers from
              coast to coast visit for our major events or indulge in our 3 or
              5-day “Ultimate Experience” all-inclusive packages.
            </p>

            <p className="mt-4">
              Everyone leaves loving the adventure-filled, family-friendly
              vacation we deliver.
            </p>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <div
              key={i}
              className="
      relative overflow-hidden rounded-xl group
      w-full max-w-[320px] h-[230px]
    "
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />

              {/* dark gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

              {/* title */}
              <p className="absolute bottom-3 w-full text-center text-white text-sm font-medium">
                {item.title}
              </p>
            </div>
          ))}
        </div>

        {/* Coming Soon Large full width card */}
        <div className="mt-10 max-w-5xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-xl group h-[300px]">
            <Image
              src="/images/invest-with-us-images/vip-launge.png"
              alt="coming-soon"
              width={1200}
              height={600}
              className="w-full h-full object-cover duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

            <p className="absolute bottom-3 w-full text-center text-white">
              Cigar and VIP Lounge - Coming Soon in 2026!
            </p>
          </div>
        </div>

        <div className="text-center mt-10">
          <div className="flex justify-center mt-8">
            <div className="relative w-[300px] h-[48px]">
              <CTAButton
                bgColor="#FFFFFF"
                textColor="#000000"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-white.png"
                className="!rounded-full !w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-semibold text-[15px] text-black">
                  Book a Call
                </span>
                <span className="text-[10px] opacity-70 leading-none text-black">
                  Due Diligence Sent After Booking
                </span>
              </div>
            </div>{" "}
          </div>

          <p className="mt-2 text-[11px] text-[#403B37] opacity-80 leading-snug">
            For W2 earners with $400K+ income & $200K+ capital. We’ll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      {/* ===================== HOW WE STACK UP SECTION ===================== */}
      <section className="bg-[#F5E8D9] py-20 w-full">
        <div className="max-w-6xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-semibold">How We Stack Up</h2>
            <p className="text-gray-500 mt-1">A Qualitative Comparison</p>
          </div>

          {/* Table */}
          <div className="grid grid-cols-3 divide-x bg-white rounded-xl shadow">
            {/* Column headings */}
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

            {/* Rows */}
            {data.map((row, index) => (
              <React.Fragment key={index}>
                <Cell text={row.oil.text} ok={row.oil.ok} />
                <Cell text={row.real.text} ok={row.real.ok} />
                <Cell text={row.aoa.text} ok={row.aoa.ok} />
              </React.Fragment>
            ))}
          </div>
          {/* CTA */}
          <div className="flex justify-center mt-12">
            <div className="relative w-[300px] h-[48px]">
              <CTAButton
                bgColor="#FFFFFF"
                textColor="#000000"
                isMobile={false}
                iconBackgroundColor="transparent"
                iconSrc="/images/invest-with-us-images/arrow-white.png"
                className="!rounded-full !w-[300px] !h-[48px] shadow-md flex items-center justify-between px-6"
              />

              {/* overlay text*/}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-semibold text-[15px] text-black">
                  Book a Call
                </span>
                <span className="text-[10px] opacity-70 leading-none text-black">
                  Due Diligence Sent After Booking
                </span>
              </div>
              <p className="text-gray-500 mt-4 text-xs leading-relaxed">
                *Return and risk metrics shown are estimates only. Consult your
                financial advisor. <br />
                **Tax treatment varies by personal situation. Consult your CPA.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] rounded-[28px] overflow-hidden mt-8">
        {/* top border */}
        <Image
          src="/images/invest-with-us-images/top-green-grunge.png"
          width={1100}
          height={60}
          className="w-full object-cover"
          alt="Top border"
          priority
        />
        {/* MAIN container */}
        <div
          className="
          relative 
          px-6 py-16
          bg-[#2E4A38]"
        >
          {/* --- TEAM SECTION CONTENT INSIDE GREEN CONTAINER --- */}

          <div className="relative z-10">
            {/* Title */}
            <h2 className="text-center text-white font-semibold text-[28px] md:text-[36px]">
              The Team Behind{" "}
              <span className="text-[#E89B2C]">
                America’s Outdoor Adventure Park
              </span>
            </h2>

            {/* GRID – 3 cards then 2 cards */}
            {/* === TEAM GRID === */}
            <div className="mt-14 flex flex-col items-center gap-10">
              {/* ⭐ ROW 1 – two cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 justify-items-center w-full">
                {members.slice(0, 2).map((m, i) => (
                  <TeamCard key={i} member={m} />
                ))}
              </div>

              {/* ⭐ ROW 2 – three cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center w-full">
                {members.slice(2).map((m, i) => (
                  <TeamCard key={i} member={m} />
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* bottom border */}
        <Image
          src="/images/invest-with-us-images/bottom-green-grunge.png"
          width={1100}
          height={40}
          className="w-full object-cover"
          alt="Bottom border"
          priority
        />
      </section>
      <section className="max-w-[950px] mx-auto px-6 py-20">
        <h2 className="text-center text-[34px] font-semibold text-[#1A1A1A]">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-500 mt-1">
          We’ve got all your answers
        </p>

        <div className="flex flex-col gap-4 mt-12">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-[#FBF0E3] rounded-[40px] py-4 px-6 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center"
              >
                {/* LEFT ICON + QUESTION */}
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/invest-with-us-images/question.png"
                    alt="question icon"
                    width={18}
                    height={18}
                    className="select-none pointer-events-none"
                  />

                  <span className="text-[15px] text-[#1A1A1A] font-medium">
                    {faq.question}
                  </span>
                </div>

                {/* RIGHT ICON */}
                {openIndex === i ? (
                  <Image
                    src="/images/invest-with-us-images/add-circle.png"
                    alt="close icon"
                    width={20}
                    height={20}
                    className="rotate-45 transition-transform duration-300"
                  />
                ) : (
                  <Image
                    src="/images/invest-with-us-images/add-circle.png"
                    alt="add icon"
                    width={20}
                    height={20}
                    className="transition-transform duration-300"
                  />
                )}
              </button>

              {openIndex === i && (
                <p className="text-[14px] text-[#222] leading-relaxed mt-4 mb-2 px-8">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
      <ScenicFooterBlock />
    </main>
  );
}
