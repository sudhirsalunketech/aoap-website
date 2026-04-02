/* eslint-disable react/no-unescaped-entities */
"use client";

import TaxStrategy from "@/components/common/TaxStrategy";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import IntroCall from "@/components/invest-with-us/Introcall";
import Surveypage from "@/components/invest-with-us/Surveypage";
import { COLORS } from "@/constants/colors";
import Image from "next/image";
import { INVEST_IN_AOAP_SURVEY_FAQS } from "@/lib/constants/invest-in-aoap-survey-faqs";
import Stackup from "@/components/invest-with-us/Stackup";
import Investamenities from "@/components/invest-with-us/Investamenities";
import Isthisright from "@/components/invest-with-us/Isthisright";

export default function InvestWithUsPage() {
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
      name: "Felicia Robinett",
      title: "Operations Director",
      img: "/images/webp-images/felicia-robinett.webp",
      desc: "Events Management & General Operations",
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
      desc: "Bryan has raised millions of dollars in private capital and serves as the primary point of contact for AOAP investors. He keeps investor materials and communications directly aligned with what the resort and co-founders are actively operating so investors have an accurate picture of where the project stands.",
    },
  ];
  const faqItems = INVEST_IN_AOAP_SURVEY_FAQS.map((faq) => ({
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
              className="text-base md:text-xl font-bold font-sans leading-tight"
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

  return (
    <main className="relative w-full bg-white overflow-x-hidden">
      <HeroHeaderV2
        bgImage="/images/invest-with-us-images/invest-with-us-bg.png"
        vectorText="Invest in AOAP"
        heading="For W2 Earners Making $400K+  Who Want to Keep More of What They Earn"
        description={`We Are Currently In Phase 3 of investing`}
      />
      <IntroCall />
      <TaxStrategy />
      <Surveypage />
      <Stackup />
      <Investamenities />
      <Isthisright />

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
                {members.slice(2).map((m, i, arr) => {
                  const isLast = i === arr.length - 1;
                  const isOdd = arr.length % 2 === 1;

                  return (
                    <div
                      key={i}
                      className={`w-full max-w-[320px] ${
                        isOdd && isLast
                          ? "col-span-2 justify-self-center lg:col-span-1"
                          : ""
                      }`}
                    >
                      <TeamCard member={m} />
                    </div>
                  );
                })}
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
