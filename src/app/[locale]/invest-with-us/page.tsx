"use client";

import React from "react";
import Image from "next/image";
import HeroHeader from "@/components/common/HeroHeader";
import CTAButton from "@/components/ui/CTAButton";
import GreenCard from "@/components/common/GreenCard";

export default function InvestWithUsPage(): JSX.Element {
  const steps = [
    {
      number: 1,
      title: "Choose Your Cabin",
      bullets: [
        "Select from our 3 new cabin designs. We manage them and place them in our high-demand off-road adventure resort.",
        "You own the cabin outright. No shares. No REITs. Just direct ownership of a premium, income-producing asset.",
      ],
    },
    {
      number: 2,
      title: "Contracting — You Get the Income",
      bullets: [
        "We create a management contract to operate your cabin.",
        "You receive revenue from bookings minus management/operations expense.",
      ],
    },
    {
      number: 3,
      title: "We Manage Everything",
      bullets: [
        "We manage property, marketing, maintenance, and reservations.",
        "You earn passive income without workload.",
      ],
    },
  ];

  return (
    <main className="relative w-full bg-white">
      {/* HERO HEADER */}
      <HeroHeader
        bgImage="/images/invest-with-us-images/invest-with-us-bg.png"
        vectorText="Invest in AOAP"
        heading="For W2 Earners Making $400K+"
        description={`Who Want to Keep More of What They Earn\nWe Are Currently In Phase 3 of Investing`}
      />

      {/* STEPS SECTION */}
      <section className="mx-auto max-w-[1200px] py-12 px-4 mt-24">
        <h2 className="mb-14 text-center text-[28px] font-semibold leading-tight text-[#2A2A2A]">
          Here’s How It Works in 3 Simple Steps
        </h2>

        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-6 items-start">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative w-full max-w-[380px] flex flex-col items-center"
            >
              {/* step number */}
              <span
                aria-hidden="true"
                className="absolute -top-16 left-0 z-30 text-[118px] leading-[90px] tracking-[-3px] font-bold text-[#FDE7C8]"
              >
                {step.number}
              </span>

              {/* top border */}
              <div className="relative z-20 h-10 w-full">
                <Image
                  src="/images/invest-with-us-images/top-grunge-border.png"
                  alt=""
                  fill
                  priority
                  className="object-cover"
                />

                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[15px] font-semibold tracking-wide text-[#F59E0B]">
                  Step {step.number}
                </span>
              </div>

              {/* card body */}
              <div className="relative z-10 bg-[#FFF1DC] rounded-b-2xl px-5 pt-5 pb-10 min-h-[250px] flex flex-col w-full">
                <h3 className="mb-3 text-lg font-semibold text-[#2A2A2A]">
                  {step.title}
                </h3>

                {step.bullets.map((text, index) => (
                  <div key={index} className="flex gap-2 mb-3 items-start">
                    <Image
                      src="/images/invest-with-us-images/annousement-icon.png"
                      alt="bullet icon"
                      width={26}
                      height={26}
                      className="mt-1"
                    />
                    <p className="text-[14px] leading-[20px] tracking-wide text-[#333333]">
                      {text}
                    </p>
                  </div>
                ))}

                {/* bottom border */}
                <div className="absolute bottom-0 left-0 h-8 w-full">
                  <Image
                    src="/images/invest-with-us-images/bottom-grunge-border.png"
                    alt=""
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* WHY THIS WORKS heading */}
      <h2 className="text-center text-[26px] md:text-[32px] font-semibold text-[#2E4A38] leading-tight mt-24">
        Why This Works When Traditional Strategies Don’t
      </h2>

      <div className="mx-auto max-w-[1200px] rounded-[28px] overflow-hidden mt-8">
        <Image
          src="/images/invest-with-us-images/top-green-grunge.png"
          width={1100}
          height={60}
          className="w-full object-cover"
          priority
          alt="Top grunge border"
        />

        <div className="flex flex-col md:flex-row min-h-[380px] items-center bg-[#2E4A38] px-4 md:px-8">
          {/* TEXT SECTION */}
          <div className="flex-1 text-white">
            <h3 className="mb-4 text-[18px] md:text-[20px] font-semibold leading-snug text-[#F5A623]">
              Most W2 earners are boxed into one answer: “Max out your 401K.”
            </h3>

            <p className="mb-3 max-w-[520px] text-[13px] md:text-[14px] leading-[1.8] text-white/85">
              But this strategy flips the script — by combining a cash-flowing
              asset with IRS-approved equipment classification. W2 professionals
              typically can't take real estate losses unless they become real
              estate professionals or manage an STR themselves — which kills the
              “passive” dream. Our approach is different.
            </p>

            <p className="mb-6 max-w-[520px] text-[13px] md:text-[14px] leading-[1.8] text-white/85">
              By leveraging a modular cabin that behaves like business equipment
              — and placing it in a real, revenue-generating resort — you can
              unlock the kind of first-year write-offs that normally require a
              full-blown business.
            </p>

            {/* CTA BUTTON + helper text */}
            <div className="flex flex-row items-center gap-2 md:gap-3 flex-nowrap">
              <div className="relative w-[300px] h-[44px]">
                <CTAButton
                  bgColor="#FFFFFF"
                  textColor="#000000"
                  isMobile={false}
                  iconBackgroundColor="transparent"
                  iconSrc="/images/invest-with-us-images/arrow-right.png"
                  className="!rounded-[40px] !w-[300px] !h-[48px] shadow-md flex items-center justify-between px-5"
                />

                {/* overlay text center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[14px] font-semibold text-black">
                    Book a Call
                  </span>
                  <span className="text-[10px] opacity-70 text-black leading-tight">
                    Due Diligence Sent After Booking
                  </span>
                </div>
              </div>

              <p className="text-[11px] leading-tight tracking-tight text-white/70 max-w-[310px]">
                For W2 earners with $400K+ income & $200K+ capital. We’ll walk
                you through how the strategy works, step-by-step.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <Image
            src="/images/invest-with-us-images/modular-cabin.png"
            alt="Cabin Room Interior"
            width={356}
            height={240}
            className="w-[280px] h-[180px] md:w-[356px] md:h-[240px] shrink-0 rounded-[16px] object-cover shadow-xl"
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
                    Congress Passes Trump’s “Big Beautiful Bill” Bringing 100%
                    Bonus Depreciation
                  </h2>

                  <p className="mt-[6px] text-[14px] md:text-[15px] font-normal text-[#494745] leading-tight">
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
          <h2 className="text-[28px] md:text-[32px] font-semibold text-[#2E4A38] leading-tight">
            Why High-Income W2s Love This Strategy
          </h2>
          <p className="mt-3 text-[15px] text-[#494745] opacity-75">
            This isn't just about taxes. It’s about smarter wealth-building —
            without changing careers or becoming a landlord.
          </p>
        </div>

        <div className="mt-16 mx-auto max-w-[1100px] grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          <div className="rounded-[16px] border border-[#FFEBD2] w-full text-center bg-white shadow-sm hover:shadow-md transition">
            <Image
              src="/images/invest-with-us-images/growth-icon.png"
              width={45}
              height={45}
              alt="Growth Icon"
              className="mx-auto mb-4"
            />
            <h3 className="text-[18px] font-semibold text-[#2E4A38]">
              Major Tax Savings
            </h3>
            <p className="text-[14px] text-[#494745] opacity-80 mt-2 leading-relaxed max-w-[260px] mx-auto">
              Use the Big Beautiful Bill to potentially offset active income —
              which may include income generated through this asset, if
              structured properly.
            </p>
          </div>

          <div className="rounded-[16px] border border-[#FFEBD2] py-10 px-6 text-center bg-white shadow-sm hover:shadow-md transition">
            <Image
              src="/images/invest-with-us-images/growth-icon.png"
              width={45}
              height={45}
              alt="Real Cash Flow Icon"
              className="mx-auto mb-4"
            />
            <h3 className="text-[18px] font-semibold text-[#2E4A38]">
              Real Ownership, Real Cash Flow
            </h3>
            <p className="text-[14px] text-[#494745] opacity-80 mt-2 leading-relaxed max-w-[260px] mx-auto">
              You own a luxury cabin placed at a booming resort — not shares,
              not syndicates. Just real income and direct ownership.
            </p>
          </div>

          <div className="rounded-[16px] border border-[#FFEBD2] py-10 px-6 text-center bg-white shadow-sm hover:shadow-md transition">
            <Image
              src="/images/invest-with-us-images/leader-icon.png"
              width={45}
              height={45}
              alt="Low Management Icon"
              className="mx-auto mb-4"
            />
            <h3 className="text-[18px] font-semibold text-[#2E4A38]">
              Low Management
            </h3>
            <p className="text-[14px] text-[#494745] opacity-80 mt-2 leading-relaxed max-w-[260px] mx-auto">
              We handle everything. The guests, the bookings, the operations.
              You collect income and just oversee our work.
            </p>
          </div>
        </div>
      </section>

      <section
        className="w-full py-20 px-6 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('/images/invest-with-us-images/active-trade-bg.png')`,
        }}
      >
        <div className="max-w-[1200px] mx-auto text-center">
          {/* Heading */}
          <h2 className="text-[#2E4A38] text-[34px] md:text-[44px] font-semibold leading-tight">
            How Are You Getting Around the “Active
            <br /> Trade or Business” Rule?
          </h2>

          <p className="text-[#494745] text-[15px] mt-3 opacity-85 leading-relaxed max-w-[780px] mx-auto">
            We’re not getting around it — we’ve structured for it. If you’re a
            high-income W2 earner looking to use this investment to offset
            active income via the 100% Bonus Depreciation from the Big Beautiful
            Bill, here’s how we make that legally and operationally viable.
          </p>

          {/* Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {/* CARD 1 */}
            <GreenCard>
              <Image
                src="/images/invest-with-us-images/leader-icon.png"
                width={48}
                height={48}
                alt="icon"
              />
              <h3 className="text-[20px] font-semibold leading-snug mt-3">
                Manager of Managers Role
              </h3>
              <p className="text-[14px] opacity-90 leading-relaxed max-w-[350px] mt-2">
                We define your position in the management contract as an active
                participant — with clear oversight responsibilities.
              </p>
            </GreenCard>

            {/* CARD 2 */}
            <GreenCard>
              <Image
                src="/images/invest-with-us-images/payment-icon.png"
                width={48}
                height={48}
                alt="icon"
              />
              <h3 className="text-[20px] font-semibold leading-snug mt-3">
                Minimum Monthly Payment
              </h3>
              <p className="text-[14px] opacity-90 leading-relaxed max-w-[350px] mt-2">
                Even with active structuring, you’ll receive a minimum income,
                or upside from shared revenue. Whichever one is greater.
              </p>
            </GreenCard>

            {/* CARD 3 */}
            <GreenCard>
              <Image
                src="/images/invest-with-us-images/bill-icon.png"
                width={48}
                height={48}
                alt="icon"
              />
              <h3 className="text-[20px] font-semibold leading-snug mt-3">
                The Big Beautiful Bill
              </h3>
              <p className="text-[14px] opacity-90 leading-relaxed max-w-[350px] mt-2">
                You may be able to file as an active business — unlocking 100%
                bonus depreciation and business deductions.
              </p>
            </GreenCard>
          </div>
          {/* paragraph following cards */}
          <p className="text-black text-[15px] opacity-95 mt-12 leading-relaxed max-w-[850px] mx-auto">
            Instead of a passive lease, we create a custom revenue-sharing
            management agreement — built specifically to qualify as an active
            trade or business. Your role is structured as a manager of managers,
            which allows the income and expenses to be reported on Schedule C.
          </p>

          {/* bullet row */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-10 mt-8 text-[15px] text-[#2E4A38] font-medium">
            <div className="flex items-center gap-2">
              <Image
                src="/images/invest-with-us-images/annousement-icon.png"
                width={20}
                height={20}
                alt=""
              />
              100% bonus depreciation from the Big Beautiful Bill
            </div>
            <div className="flex items-center gap-2">
              <Image
                src="/images/invest-with-us-images/annousement-icon.png"
                width={20}
                height={20}
                alt=""
              />
              Active income deductions
            </div>
            <div className="flex items-center gap-2">
              <Image
                src="/images/invest-with-us-images/annousement-icon.png"
                width={20}
                height={20}
                alt=""
              />
              Write-offs typically reserved for business owners
            </div>
          </div>

          {/* divider */}
          <div className="w-full flex justify-center mt-8">
            <div className="h-[2px] w-full bg-[#E89B2C] opacity-80"></div>
          </div>

          {/* supporting text */}
          <p className="text-[15px] opacity-80 mt-10 leading-relaxed max-w-[850px] mx-auto">
            All without quitting your W2 job — and with hands-off operations
            fully managed by our team.
          </p>

          <p className="text-[13px] opacity-70 mt-4 italic max-w-[900px] mx-auto leading-relaxed text-black">
            *Your eligibility to deduct income or expense this investment on
            Schedule C depends on your tax profile. We provide custom contracts
            and structure — your CPA determines treatment.
          </p>

          {/* CTA */}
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

          {/* final line */}
          <p className="text-[13px] opacity-70 mt-2 max-w-[700px] mx-auto leading-relaxed">
            For W2 earners with $400k+ income & $200k+ capital. We’ll walk you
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
            </div>{" "}
          </div>

          <p className="mt-2 text-[11px] text-[#403B37] opacity-80 leading-snug">
            For W2 earners with $400K+ income & $200K+ capital. We’ll walk you
            through how the strategy works, step-by-step.
          </p>
        </div>
      </section>
      
      <section className="w-full bg-[#FFF7EF] py-6 mt-24">
      <div
        className="max-w-[1250px] mx-auto flex flex-col md:flex-row justify-between items-start gap-6 px-6"
      >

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
    </main>
  );
}
