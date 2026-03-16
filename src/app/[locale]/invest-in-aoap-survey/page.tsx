/* eslint-disable react/no-unescaped-entities */
"use client";

import BookCallCTA from "@/components/common/BookCallCTA";
import GreenCard from "@/components/common/GreenCard";
import InvestmentHeaderCompact from "@/components/common/InvestmentHeaderCompact";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { COLORS } from "@/constants/colors";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import React from "react";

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
      icon: "/images/invest-with-us-images/leader-icon.webp",
      title: "Major Tax Savings",
      description:
        "Use the Big Beautiful Bill to potentially offset active income — which may include income generated through this asset, if structured properly.",
    },
    {
      icon: "/images/invest-with-us-images/growth-icon.webp",
      title: "Real Ownership, Real Cash Flow",
      description:
        "You own a luxury cabin placed at a booming resort — not shares, not syndicates. Just real income and direct ownership.",
    },
    {
      icon: "/images/invest-with-us-images/low-management-icon.webp",
      title: "Low Management",
      description:
        "We handle everything. The guests, the bookings, the operations. You collect income and just oversee our work.",
    },
  ];

  const greenCardContent = [
    {
      icon: "/images/invest-with-us-images/leader-icon.webp",
      title: "Manager of Managers Role",
      description:
        "We define your position in the management contract as an active participant — with clear oversight responsibilities.",
    },
    {
      icon: "/images/invest-with-us-images/leader-icon.webp",
      title: "Minimum Monthly Payment",
      description:
        "Even with active structuring, you'll receive a minimum income, or upside from shared revenue. Whichever one is greater.",
    },
    {
      icon: "/images/invest-with-us-images/leader-icon.webp",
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
    {
      question: "What Makes This Investment Lower Risk?",
      answer: (
        <p>
          In this structure, your investment is backed by{" "}
          <strong>real, tangible collateral</strong> because you own the{" "}
          <strong>entire cabin</strong>, not a small percentage of a syndication
          or a fund. That means your capital isn't just tied to someone else's
          balance sheet; it's tied to an{" "}
          <strong>asset you can sell, transfer, or recover if needed</strong>.
          Most equity and bond investments are essentially{" "}
          <strong>unsecured</strong> you're relying on management performance
          and market conditions with{" "}
          <strong>no direct claim to a specific asset</strong>. Here, you have{" "}
          <strong>direct ownership</strong>, a{" "}
          <strong>clearer path to getting your principal back</strong>, and a{" "}
          <strong>defined exit timeline</strong>, which makes the payback period
          simple and efficient.
        </p>
      ),
    },
    {
      question: "How Are We Using Your Funds?",
      answer: (
        <p>
          <strong>Cabin Expansion:</strong> Your capital will go directly to our
          expansion of <strong>new family cabins</strong> on the resort (the one
          you would own). We have seen <strong>high demand</strong> for families
          wanting to book with us and we are{" "}
          <strong>increasing our bandwidth</strong> to meet the demand.
        </p>
      ),
    },
    {
      question: "What's The Minimum Investment And Who Qualifies?",
      answer: (
        <p>
          Minimum investment is <strong>$225,000</strong> for one family cabin
          and this offer is for <strong>accredited investors</strong> per{" "}
          <strong>SEC regulations</strong>.
        </p>
      ),
    },
    {
      question: "What is an Accredited Investor?",
      answer: (
        <div className="space-y-3">
          <p>
            <strong>a. Income:</strong> Having an individual income exceeding
            <strong> $200,000</strong> in each of the two most recent years, or
            a joint income with a spouse exceeding <strong>$300,000</strong> for
            those years, and a reasonable expectation of reaching the same
            income level in the current year.
          </p>
          <p>
            <strong>b. Net Worth:</strong> Having a net worth exceeding{" "}
            <strong>$1 million</strong>, either individually or jointly with a
            spouse, excluding the value of their primary residence.
          </p>
          <p>
            <strong>c. Professional Certifications and Designations:</strong>{" "}
            Holding in good standing certain professional certifications,
            designations, or credentials that demonstrate financial
            sophistication (e.g.,{" "}
            <strong>Series 7, Series 65, Series 82</strong> licenses).
          </p>
        </div>
      ),
    },
    {
      question: "Is My Money Locked Up Long-Term?",
      answer: (
        <p>
          No. You'll have <strong>100% liquidity</strong> starting{" "}
          <strong>after year 2</strong>, with{" "}
          <strong>flexible exit options</strong> depending on your investment
          agreement.
        </p>
      ),
    },
    {
      question: "What Kind Of Returns Should I Expect?",
      answer: (
        <p>
          <strong>10.7-12.2% Annual Cash flow</strong> and{" "}
          <strong>IRR of 12-16%</strong> depending on the terms you select.
        </p>
      ),
    },
    {
      question: "How Soon Do I start Earning?",
      answer: (
        <p>
          Once you complete your investment, your payments begin{" "}
          <strong>immediately</strong>.{" "}
          <strong>Cash flow begins with your first payment</strong>, and you'll
          receive all{" "}
          <strong>agreements, proformas, and tax documentation up front</strong>{" "}
          during the due diligence process.
        </p>
      ),
    },
  ];

  const faqItems = faqs.map((faq) => ({
    question: faq.question,
    answer: faq.answer,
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
        className="relative w-full max-w-[320px] md:max-w-[320px] rounded-t-[18px] rounded-b-[18px] overflow-hidden shadow-lg"
        style={{ backgroundColor: COLORS.gray700 }}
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
            <h3
              className="text-sm md:text-base font-bold"
              style={{ color: COLORS.textMain }}
            >
              {member.name}
            </h3>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              {member.title}
            </p>
            <p className="text-xs md:text-sm text-gray-700 mt-2 md:mt-3 leading-relaxed mb-0">
              {member.desc}
            </p>
          </div>
        </div>

        <Image
          src="/images/invest-with-us-images/card-img-border.png"
          alt="bottom border"
          width={600}
          height={40}
          className="w-full block pointer-events-none select-none -mt-2 mix-blend-screen"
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
        heading="For W2 Earners Making $400K+  Who Want to Keep More of What They Earn"
        description={`We Are Currently In Phase 3 of investing`}
      />
      <section className="w-full bg-white py-6 md:py-14 px-4">
        <div className="mx-auto max-w-[90%]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center">
            <div className="relative w-full max-w-full md:max-w-[620px] mx-auto md:mx-0 order-1 md:order-1">
              {/* Badge Text */}
              <div
                style={{ backgroundColor: COLORS.brandOrangeLight }}
                className="text-white absolute top-6 -left-3 z-10 text-sm font-medium px-4 py-2 shadow-md"
              >
                Starting at 200K: New build Units
              </div>

              {/* Vector Badge */}
              <div className="absolute mt-15 -left-3  z-20">
                <Image
                  src="/images/invest-with-us-images/home-vector.png"
                  alt="Starting at 200K Badge"
                  width={220}
                  height={60}
                  className="h-10 w-auto"
                  priority
                />
              </div>

              {/* Hero Image */}
              <div className="relative w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/invest-with-us-images/tiny-home.png"
                  alt="New Build Tiny Home"
                  width={794}
                  height={425}
                  className="w-full h-auto object-cover"
                  priority
                />

                {/* Dot Slider */}
                <div
                  className="absolute bottom-4 left-1/2 
                    -translate-x-1/2 flex gap-2 z-20"
                >
                  <span className="w-2 h-2 rounded-full bg-white/40"></span>
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  <span className="w-2 h-2 rounded-full bg-white/40"></span>
                  <span className="w-2 h-2 rounded-full bg-white/40"></span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="max-w-[520px] mx-auto order-2 md:order-2 flex flex-col md:block">
              {/* Headline Card - Mobile: White card with orange border, Desktop: Just text */}

              <p
                className="block sm:hidden text-lg font-semibold text-center leading-tight mt-2"
                style={{ color: COLORS.textMain }}
              >
                Here&apos;s How High-Income <br /> Professionals are using
                Trump&apos;s Big <br /> Beautiful Bill to Slash Taxes
              </p>

              {/* Desktop headline */}
              <p
                className="hidden md:block text-xs md:text-xl font-semibold text-center"
                style={{ color: COLORS.textMain }}
              >
                Here&apos;s How High-Income Professionals are using Trump&apos;s
                Big Beautiful Bill to Slash Taxes
              </p>

              <div
                style={{ borderColor: COLORS.brandOrangeLight }}
                className="mt-4 md:mt-5 rounded-[14px] border px-4 md:px-6 py-3 md:py-4 text-center"
              >
                <p
                  className="text-3xl md:text-3xl font-semibold leading-snug"
                  style={{ color: COLORS.brandOrangeLight }}
                >
                  By Owning a Tiny Home <br className="block sm:hidden" />
                  at our All-Inclusive Adventure Resort
                </p>
              </div>

              {/* CTA Button Section */}
              <div className="mt-5 md:mt-6 flex flex-col items-center">
                <BookCallCTA />

                <p
                  className="mt-3 md:mt-4 text-sm text-center"
                  style={{ color: COLORS.brandBlack }}
                >
                  For W2 earners with $400K+ income & $200K+{" "}
                  <br className="block sm:hidden" />
                  capital. We'll walk you through{" "}
                  <br className="hidden sm:block" /> how the strategy{" "}
                  <br className="block sm:hidden" />
                  works, step-by-step.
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
      <section className="relative w-full py-10 md:py-16">
        <div className="max-w-[1200px] md:px-10 mx-auto px-4">
          <h2
            className="text-center text-xl md:text-4xl font-semibold md:mb-24 leading-[4]"
            style={{ color: COLORS.textMain }}
          >
            Here's How It Works in 3 Simple Steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mt-12 sm:mt-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col mt-8 md:mt-0 "
              >
                <div className="absolute -top-12 left-0 z-20 mb-3">
                  <Image
                    src={step.icon}
                    alt={`Step ${step.number}`}
                    width={42}
                    height={42}
                  />
                </div>

                <div className="absolute top-[-12px] left-26 -translate-x-1/2 z-20">
                  <span
                    className="text-2xl font-semibold font-[syne]"
                    style={{ color: COLORS.brandOrange200 }}
                  >
                    Step {step.number}
                  </span>
                </div>

                <Image
                  src="/images/invest-with-us-images/top-grunge-border.png"
                  alt=""
                  width={420}
                  height={56}
                  className="absolute top-0 left-0 w-full z-10 pointer-events-none"
                />

                <div
                  className="relative h-full min-h-[280px] md:min-h-[450px] px-4 md:px-6 pt-[36px] pb-6 flex flex-col"
                  style={{ backgroundColor: COLORS.lightOrange200 }}
                >
                  <h3
                    className="text-base md:text-xl font-bold font-sans leading-tight"
                    style={{ color: COLORS.textMain }}
                  >
                    {step.title}
                  </h3>

                  <div className="space-y-4 text-base leading-relaxed mt-8 text-black font-regular">
                    {step.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-start gap-1">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <Image
                              src="/icons/orange-tick.svg"
                              alt=""
                              width={40}
                              height={40}
                              className="object-contain w-[28px] h-[26px]"
                            />
                          </div>
                        </div>

                        <p className="text-sm flex-1">{bullet}</p>
                      </div>
                    ))}
                  </div>

                  {step.disclaimer && (
                    <p className="mt-4 text-black md:mt-auto mb-6 text-[9px] md:text-sm font-regular italic leading-relaxed">
                      {step.disclaimer}
                    </p>
                  )}
                </div>

                <Image
                  src="/images/invest-with-us-images/bottom-grunge-border.png"
                  alt=""
                  width={420}
                  height={56}
                  className="absolute bottom-0 left-0 w-full z-10 pointer-events-none"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${inter.className} overflow-visible pt-8 md:pt-0`}>
        <h2
          className="text-center text-2xl md:text-4xl font-semibold leading-tight mt-0 md:mt-32 mb-8 md:mb-10 px-4"
          style={{ color: COLORS.dARKMOSSGREEN }}
        >
          Why This Works When Traditional Strategies Don't
        </h2>

        <div className="mx-auto max-w-[1200px] sm:rounded-[28px] overflow-hidden mt-8 md:mt-12">
          <Image
            src="/images/invest-with-us-images/top-green-grunge.png"
            width={1100}
            height={60}
            className="w-full object-cover"
            priority
            alt="Top grunge border"
          />

          <div
            className="flex flex-col md:flex-row min-h-[auto] md:min-h-[400px] items-center md:items-center px-6 md:px-16 py-10 md:py-12 relative overflow-hidden"
            style={{ backgroundColor: COLORS.dARKMOSSGREEN }}
          >
            <div className="absolute inset-0 opacity-50 pointer-events-none">
              <Image
                src="/images/gearhead-section-images/vector.png"
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <div className="flex text-white w-full md:pr-10 flex flex-col justify-center relative z-10">
              <h3
                className="text-xl md:text-xl font-semibold leading-[1.2] md:leading-[1.15]"
                style={{ color: COLORS.brandOrangeLight }}
              >
                Most W2 earners are boxed into one answer: "Max out your 401K."
              </h3>

              <p className="mt-4 md:mt-4 text-sm font-normal text-white">
                But this strategy flips the script — by combining a cash-flowing
                asset with IRS-approved equipment classification. W2
                professionals typically can&apos;t take real estate losses
                unless they become real estate professionals or manage an STR
                themselves — which kills the &quot;passive&quot; dream. Our
                approach is different.
              </p>

              <p className="mt-4 md:mt-6 text-sm leading-[1.7] font-normal text-white">
                By leveraging a modular cabin that behaves like business
                equipment — and placing it in a real, revenue-generating resort
                — you can unlock the kind of first-year write-offs that normally
                require a full-blown business.
              </p>

              <div className="flex flex-col md:flex-row mt-6 items-stretch md:items-start gap-4 md:gap-5">
                {/* Left CTA */}
                <div className="relative w-full pl-8 md:w-auto md:flex-shrink-0">
                  <div className="relative w-full md:w-[300px] h-12">
                    <div className="relative w-full max-w-full md:w-[300px] h-12">
                      <BookCallCTA />
                    </div>
                  </div>
                </div>

                {/* Text */}
                <p className="text-xs md:text-[10px] leading-relaxed text-white/90 text-center md:text-left mx-auto md:mx-0 md:flex-1 md:self-start">
                  For W2 earners with $400K+ income & $200K+ capital. We'll walk
                  you through how the strategy works, step-by-step.
                </p>
              </div>
            </div>

            {/* Image - Right Column */}
            <div className="w-full md:w-auto md:flex-shrink-0 mt-8 md:mt-0 flex items-center justify-center md:-mr-12 relative z-10">
              <div className="relative w-full md:w-[480px] h-auto  md:h-[350px] rounded-[20px] overflow-hidden">
                <Image
                  src="/images/invest-with-us-images/modular-cabin.png"
                  alt="Cabin Room Interior"
                  width={564}
                  height={356}
                  className="object-cover"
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
      <section
        className="w-full py-px md:py-px mt-16 md:mt-24"
        style={{ backgroundColor: COLORS.lightOrange200 }}
      >
        <div className="mx-auto max-w-[1300px]">
          <div
            className="md:rounded-none p-6 md:p-0 md:bg-transparent"
            style={{ backgroundColor: COLORS.surfaceBg1 }}
          >
            <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-10 md:px-10">
              <div className="flex-1 w-full md:w-auto ">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/megaphone-v2.gif"
                    alt="Announcement Icon"
                    width={32}
                    height={32}
                    className="w-18 h-18 md:w-8 md:h-8 relative top-0.5 md:top-px flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0 ">
                    <h2
                      className="text-lg md:text-xl font-semibold font-sans leading-[1.3] md:leading-[1.15]"
                      style={{ color: COLORS.textMain }}
                    >
                      Congress Passes Trump&apos;s &quot;Big Beautiful
                      Bill&quot; Bringing 100% Bonus Depreciation
                    </h2>

                    <p
                      className="mt-4 md:mt-[9px] text-base md:text-sm font-normal leading-[1.4] md:leading-tight"
                      style={{ color: COLORS.textMain }}
                    >
                      URGENT for Any W2 Earner Who Wants To Take Advantage Of
                      These Cuts
                      <br />
                      Within The 2025 Tax Year
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="flex-1 flex flex-col justify-center text-xs md:text-[10px] leading-[1.65] md:leading-[1.7] w-full md:w-auto max-w-full"
                style={{ color: COLORS.brandBlack }}
              >
                <p className="mb-4 md:mb-0">
                  Thanks to the newly passed legislation, often called the
                  &quot;Big Beautiful Bill,&quot; investors can once again
                  immediately write off up to
                  <strong className="font-semibold">
                    100% of qualified equipment purchases
                  </strong>
                  — in the same tax year the purchase is made.
                </p>
                <p className="mb-4 md:mb-0">
                  We&apos;ve worked with a team of lawyers and CPAs to structure
                  this entire purchase as
                  <strong className="font-semibold">ACTIVE INCOME</strong> (see
                  below). You may qualify for these same tax benefits our other
                  investors are taking advantage of in 2025.
                </p>
                <p>
                  For example, if you invest
                  <strong className="font-semibold">$200,000</strong> in
                  qualified assets, you can potentially deduct the full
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
          <h2
            className="text-3xl md:text-4xl font-semibold leading-tight"
            style={{ color: COLORS.dARKMOSSGREEN }}
          >
            Why High-Income W2s Love This Strategy
          </h2>
          <p
            className="mt-3 text-base md:text-sm leading-relaxed"
            style={{ color: COLORS.brandBlack }}
          >
            This isn&apos;t just about taxes. It&apos;s about smarter
            wealth-building — without changing careers or becoming a landlord.
          </p>
        </div>

        <div className="mt-10 md:mt-14 mx-auto max-w-[1100px] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-4 md:px-6">
          {featuresData.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border py-8 md:py-10 px-5 md:px-6 text-center bg-white shadow-sm hover:shadow-md transition"
              style={{ borderColor: COLORS.lightOrange200 }}
            >
              <Image
                src={item.icon}
                width={40}
                height={40}
                alt={item.title}
                className="mx-auto mb-4 md:mb-5 w-10 h-10"
              />

              <h3
                className="text-lg md:text-xl font-semibold font-sans leading-[1.2] md:leading-[1.15]"
                style={{ color: COLORS.textMain }}
              >
                {item.title}
              </h3>

              <p
                className="text-sm opacity-80 mt-3 md:mt-2 leading-relaxed max-w-[280px] mx-auto"
                style={{ color: COLORS.brandBlack }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full md:mt-5 py-12 md:px-8">
        <div className="max-w-[1200px] mx-auto text-center">
          <div
            className="relative rounded-[24px] bg-cover bg-center bg-no-repeat px-6 md:px-10 py-12 md:py-20"
            style={{
              backgroundImage: `url('/images/invest-with-us-images/active-trade-bg.png')`,
            }}
          >
            {/* ✅ PUT ALL EXIST reminder content here */}

            <h2
              className="pt-12 md:pt-0 text-3xl md:text-4xl font-semibold leading-[1.3] md:leading-[1.25] px-2"
              style={{ color: COLORS.dARKMOSSGREEN }}
            >
              How Are You Getting Around the "Active
              <br className="hidden md:block" />
              <span className="md:hidden"> </span>Trade or Business" Rule?
            </h2>

            <p
              className="text-sm mt-4 md:mt-4 leading-relaxed max-w-[720px] mx-auto text-left md:text-center px-2"
              style={{ color: COLORS.brandBlack }}
            >
              We&apos;re not getting around it — we&apos;ve structured for it.{" "}
              <br />
              If you&apos;re a high-income W2 earner looking to use this
              investment to offset active income via the 100% Bonus Depreciation
              from the Big Beautiful Bill, here&apos;s how we make that legally
              and operationally viable.
            </p>

            <div className="mt-12 md:mt-20">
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
                          <h3 className="text-[14px] md:text-xl font-semibold leading-[1.3] text-white">
                            {card.title}
                          </h3>

                          <p className="mt-2 text-[13px] md:text-xs leading-[1.5] md:leading-relaxed text-white/90">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    </GreenCard>
                  </div>
                ))}
              </div>
            </div>

            <p
              className="text-sm opacity-95 mt-10 md:mt-16 leading-relaxed max-w-[850px] mx-auto text-left md:text-center px-2"
              style={{ color: COLORS.black }}
            >
              Instead of a passive lease, we create a custom revenue-sharing
              management agreement — built specifically to qualify as an active
              trade or business. Your role is structured as a manager of
              managers, which allows the income{" "}
              <br className="hidden sm:block" />
              and expenses to be reported on Schedule C. That opens the door to:
            </p>

            <div
              className="flex flex-col md:flex-row justify-center items-start md:items-start gap-4 md:gap-10 mt-6 text-base font-medium"
              style={{ color: COLORS.dARKMOSSGREEN }}
            >
              {[
                "100% bonus depreciation from the Big Beautiful Bill",
                "Active income deductions",
                "Write-offs typically reserved for business owners",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 md:gap-2.5 max-w-[260px] md:max-w-[280px]"
                >
                  <Image
                    src="/images/amenities/replaced-bullet.webp"
                    width={18}
                    height={18}
                    alt="Checkmark"
                    className="w-[30px] h-[29px] flex-shrink-0 mt-[2px]"
                  />
                  <span className="text-left leading-[1.4]">{item}</span>
                </div>
              ))}
            </div>

            <div className="w-full flex justify-center mt-8 md:mt-10">
              <div
                className="h-px w-full opacity-60"
                style={{ backgroundColor: COLORS.brandOrangeLight }}
              ></div>
            </div>
            <p
              className="text-lg mt-6 leading-relaxed max-w-[850px] mx-auto text-left md:text-center px-2"
              style={{ color: COLORS.black }}
            >
              All without quitting your W2 job — and with hands-off operations
              fully managed by our team.
            </p>
            <p
              className="text-xs md:text-sm mt-5 md:mt-6 max-w-[900px] mx-auto leading-relaxed text-left md:text-center px-2"
              style={{ color: COLORS.black }}
            >
              *Your eligibility to deduct income or expense this investment on
              Schedule C depends on your tax profile. We provide custom
              contracts and structure — your CPA determines treatment.
            </p>

            <div className="flex justify-center mt-8 md:mt-12 px-2 md:px-4">
              <BookCallCTA />
            </div>

            <p
              className="text-xs md:text-sm mt-4 md:mt-2 max-w-[700px] mx-auto leading-relaxed text-left md:text-center px-2"
              style={{ color: COLORS.black }}
            >
              For W2 earners with $400K+ income & $200K+ capital. We'll walk you
              through <br className="hidden sm:block" />
              how the strategy works, step-by-step.
            </p>
          </div>
        </div>
      </section>
      <section
        className="w-full py-px"
        style={{ backgroundColor: COLORS.lightOrange200 }}
      >
        <div className="mx-auto max-w-[1300px]">
          {/* Mobile card wrapper (desktop unchanged) */}
          <div
            className="md:rounded-none p-6 md:p-0 md:bg-transparent"
            style={{ backgroundColor: COLORS.surfaceBg1 }}
          >
            <div className="flex flex-col md:flex-row items-center md:px-12 md:items-center gap-6 md:gap-10 text-left md:h-[130px]">
              <div className="flex-1 w-full md:w-auto">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/megaphone-v2.gif"
                    alt="Announcement Icon"
                    width={32}
                    height={32}
                    className="w-18 h-18 md:w-8 md:h-8 relative top-0.5 md:top-px flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h2
                      className="text-base md:text-2xl font-semibold leading-snug"
                      style={{ color: COLORS.dARKMOSSGREEN }}
                    >
                      What You Actually Own
                    </h2>

                    <p
                      className="mt-3 md:mt-[6px] text-base font-normal leading-relaxed md:leading-tight"
                      style={{ color: COLORS.brandBlack }}
                    >
                      You&apos;re not buying shares in a fund or investing in a
                      REIT. You own a beautiful, premium, new build tiny homes —
                      located directly on our fully operational, high-demand
                      All-Inclusive adventure resort.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="flex-1 flex flex-col justify-center text-sm md:text-[10px] leading-[1.65] md:leading-[1.7] w-full md:w-auto max-w-full"
                style={{ color: COLORS.brandBlack }}
              >
                <p className="mt-4 md:mt-0">
                  This is direct asset ownership — a real, cash-flowing Tiny
                  Home that generates monthly income and qualifies for tax
                  advantages under the Big Beautiful Bill with bonus
                  depreciation up to 100%.
                </p>
                <p className="mt-2">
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
          <h2
            className="text-4xl md:text-3xl font-semibold"
            style={{ color: COLORS.textMain }}
          >
            Where Is This Resort Located?
          </h2>

          <div className="mt-4 md:mt-4 space-y-3 md:space-y-0">
            <p
              className="text-sm leading-relaxed max-w-[720px] mx-auto"
              style={{ color: COLORS.brandBlack }}
            >
              AOAP is a 383-acre, all-inclusive Adventure resort located in Jay,
              Oklahoma between Bentonville, AR and Tulsa, OK — just 20 minutes
              from Grand Lake, one of the top outdoor destinations in the
              Central South.
            </p>
            <p
              className="text-sm leading-relaxed max-w-[720px] mx-auto"
              style={{ color: COLORS.brandBlack }}
            >
              It&apos;s already built. Already cash flowing. Already attracting
              thousands of guests from across 5 states — and now, you can own a
              piece of it.
            </p>
          </div>

          <div className="relative mx-auto max-w-[900px] rounded-[20px] md:rounded-[24px] overflow-hidden mt-4 md:mt-4 h-[280px] md:h-[420px] w-full">
            <a
              href="https://www.google.com/maps?q=36.4368,-94.8090"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-0"
              aria-label="Open AOAP location on Google Maps"
            >
              <Image
                src="/images/invest-with-us-images/live-map-invest.png"
                alt="AOAP Map – Open in Google Maps"
                fill
                className="object-cover cursor-pointer"
                priority
              />
            </a>

            <div className="absolute left-[5%] md:left-[16%] bottom-[32%] md:bottom-[34%]">
              <a
                href="https://www.google.com/maps?q=Tulsa,OK"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Tulsa location on Google Maps"
                className="block w-[90px] h-[40px] cursor-pointer bg-transparent"
              >
                {/* accessibility text only */}
                <span className="sr-only">Tulsa, OK – 1 hour 20 minutes</span>
              </a>
            </div>

            <div className="absolute right-[6%] md:right-[7%] bottom-[32%] md:bottom-[34%]">
              <a
                href="https://www.google.com/maps?q=Bentonville,AR"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Bentonville location on Google Maps"
                className="block w-[100px] h-[40px] cursor-pointer bg-transparent"
              >
                <span className="sr-only">
                  Bentonville, Arkansas – 45 minutes
                </span>
              </a>
            </div>
          </div>

          <div className="flex justify-center mt-6 md:mt-8 px-4 md:px-0">
            <BookCallCTA />
          </div>

          <p
            className="mt-4 md:mt-2 text-sm leading-snug px-4 md:px-0"
            style={{ color: COLORS.brandBlack }}
          >
            For W2 earners with $400K+ income & $200K+ capital. We'll walk you
            through <br className="hidden sm:block" />
            how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section
        className="w-full py-8 md:py-6 mt-16 md:mt-24 px-12"
        // style={{ backgroundColor: COLORS.creamWhite }}
      >
        {/* <div className="max-w-[1250px] mx-auto flex flex-col md:flex-row justify-between items-start gap-6 px-4 md:px-6"> */}
        <div
          className="max-w-[1250px] mx-auto flex flex-col md:flex-row 
                justify-between gap-6 md:gap-10 px-4 md:px-6"
        >
          <div className="w-full md:w-[42%] text-center md:text-left">
            <h2
              className="text-3xl md:text-5xl font-semibold leading-[1.3] md:leading-tight"
              style={{ color: COLORS.textMain }}
            >
              We are literally the Disneyland <br className="hidden md:block" />
              <span className="md:hidden"> </span>for
              <span className="relative inline-block z-[5]">
                Moto Enthusiasts
                <Image
                  src="/images/invest-with-us-images/vector.png"
                  alt="highlight stroke"
                  width={380}
                  height={60}
                  className="absolute  left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 bottom-[-6px] md:bottom-[-8px] w-full h-6 md:h-7 z-[-1] object-cover pointer-events-none"
                />
              </span>
            </h2>
          </div>

          <div
            className="w-full md:w-[48%] md:pr-10 text-xs leading-relaxed text-center md:text-left space-y-4 md:space-y-0 max-w-full md:max-w-none"
            style={{ color: COLORS.brandBlack }}
          >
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
          <h2
            className="text-center text-2xl md:text-2xl font-semibold mb-6 md:mb-8"
            style={{ color: COLORS.textMain }}
          >
            Just take a look at our amenities
          </h2>

          <div className="mt-9 md:mt-3 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {features.map((item, i) => (
              <Link
                key={i}
                href={`/amenities/${item.slug}`}
                className="relative overflow-hidden rounded-xl group flex-shrink-0 w-[85vw] md:w-full h-[200px] md:h-[280px] block"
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
            href="/amenities/cigar-and-vip-lounge"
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
            <BookCallCTA />
          </div>

          <p
            className="mt-4 md:mt-3 text-xs opacity-80 leading-snug text-center"
            style={{ color: COLORS.brandBlack }}
          >
            For W2 earners with $400K+ income & $200K+ capital. We'll walk you
            through <br className="hidden sm:block" />
            how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      <section
        className="py-12 md:py-20 md:mx-24"
        style={{ backgroundColor: COLORS.tableHeaderBg }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-semibold">
              How We Stack Up
            </h2>
            <p className="text-gray-500 mt-1 text-sm md:text-base">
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

            <div className="relative bg-white rounded-xl shadow overflow-visible pt-16">
              <InvestmentHeaderCompact />

              {/* Comparison Rows */}
              <div className="divide-y divide-gray-200 mt-2">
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

              {/* Footnotes */}
              <div className="p-4 space-y-2 border-t border-gray-200">
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  *Return and risk metrics are based on what management believes
                  can be achievable. Results may vary.
                </p>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  **Tax treatment may vary based on your personal situation.
                </p>
              </div>
            </div>
          </div>

          {/* Desktop: Original Grid Layout */}
          <div className="hidden md:grid grid-cols-3 divide-x bg-white rounded-xl shadow overflow-visible">
            <div className="p-4 text-center bg-neutral-200 font-semibold border border-gray-200 shadow-[0_0_6px_rgba(0,0,0,0.12)]">
              Oil & Gas
            </div>

            <div className="p-4 text-center bg-neutral-200 font-semibold border border-gray-200 shadow-[0_0_6px_rgba(0,0,0,0.12)]">
              Real Estate
            </div>

            <div
              className="relative p-4 pt-14 text-center font-semibold border border-gray-200 overflow-visible"
              style={{ backgroundColor: COLORS.lightOrange200 }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-full flex justify-center">
                <InvestmentHeaderCompact />
              </div>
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
            <BookCallCTA />
          </div>

          <p
            className="mt-4 md:mt-3 text-sm md:text-xs leading-tight text-center max-w-full break-words whitespace-normal px-4 md:px-0"
            // style={{ color: COLORS.textMutedLight }}
          >
            For W2 earners with $400K+ income & $200K+{" "}
            <br className="block sm:hidden" />
            capital. We'll walk you through <br className="hidden sm:block" />{" "}
            how the strategy <br className="block sm:hidden" />
            works, step-by-step.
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
          className="relative px-4 md:px-6 py-12 md:py-16"
          style={{ backgroundColor: COLORS.dARKMOSSGREEN }}
        >
          <div className="relative z-10">
            <h2 className="text-center text-white font-semibold text-3xl md:text-4xl leading-tight">
              The Team Behind <br className="md:hidden" />
              <span
                className="block md:inline"
                style={{ color: COLORS.brandOrangeLight }}
              >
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
        <h2
          className="text-center text-3xl md:text-3xl font-semibold"
          style={{ color: COLORS.textMain }}
        >
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-500 mt-1 text-base md:text-base">
          We've got all your answers
        </p>

        <AccordionFAQ items={faqItems} />
      </section>
      <ScenicFooterBlock />
    </main>
  );
}
