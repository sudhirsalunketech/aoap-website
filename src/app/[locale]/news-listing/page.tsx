"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
import MainNavBar from "@/components/ui/MainNavBar";
import FaqHero from "@/components/faqs/FaqHero";
import NewsListingCard from "@/components/news-listing/NewsListingCard";
import ReadMoreLink from "./ReadMoreLink";

/* =========================
   TYPES
========================= */
type NewsItem = {
  id: number;
  title: string;
  date: string;
  readTime: string;
  image: string;
};

/* =========================
   DATA
========================= */
const featuredNews = {
  title:
    "One of the Largest Outdoor Adventure Parks in the Nation Now has a New name - MidAmerica Outdoors is now America’s Outdoor Adventure Park (AOAP)",
  description:
    "MidAmerica Outdoors has rebranded as America’s Outdoor Adventure Park (AOAP), but more than just a name change, this rebrand marks a transformative shift in what an outdoor adventure park can offer.",
  date: "Nov 14, 2024",
  readTime: "5 min read",
  image: "/images/map/panoroma-img.jpg",
};

const sideNews: NewsItem[] = [
  {
    id: 1,
    title: "Cigar Lounge Construction Reaches Milestone – Opening Set for 2026",
    date: "Nov 14, 2024",
    readTime: "3 min read",
    image: "/images/map/panoroma-img.jpg",
  },
  {
    id: 2,
    title: "Adventure Trail Expansion Adds Two New Guided Experiences",
    date: "Nov 14, 2024",
    readTime: "4 min read",
    image: "/images/map/panoroma-img.jpg",
  },
  {
    id: 3,
    title: "Cigar Lounge Construction Reaches Milestone – Opening Set for 2026",
    date: "Nov 14, 2024",
    readTime: "3 min read",
    image: "/images/map/panoroma-img.jpg",
  },
  {
    id: 4,
    title: "Cigar Lounge Construction Reaches Milestone – Opening Set for 2026",
    date: "Nov 14, 2024",
    readTime: "3 min read",
    image: "/images/map/panoroma-img.jpg",
  },
];

/* =========================
   PAGE
========================= */
const Page: React.FC = () => {
  const [sortBy, setSortBy] = useState<string>("newest");
  const isMobile = useMobile();

  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-0 left-0 right-0 z-[999] transition-transform duration-300">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={false}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      {/* HERO */}
      <section className="relative">
        <Image
          className="w-screen"
          src="/images/faq/faq-hero-bg.png"
          width={1920}
          height={600}
          alt="FAQ Hero Background"
        />
        <FaqHero
          h1="News room"
          h2="Stay Informed with Our Updates"
          paragraph="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
          bgImage="/images/faq/faqs-bg.png"
          topEdgeImage="/images/faq/top-edge.png"
          bottomEdgeImage="/images/faq/bottom-edge.png"
        />
      </section>

      {/* ===============================
          LATEST NEWS SECTION
      =============================== */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        {/* HEADER */}
        <NewsListingCard
          title="Latest News & Insights"
          selectedValue={sortBy}
          onSortChange={setSortBy}
          sortOptions={[
            { label: "Sort By: Newest First", value: "newest" },
            { label: "Oldest First", value: "oldest" },
          ]}
        />

        <div className="grid grid-cols-[1fr_1fr] gap-[60px]">
          <div>
            <div className="rounded-xl overflow-hidden">
              <Image
                src={featuredNews.image}
                alt="Featured News"
                width={900}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <h3 className="text-xl font-semibold leading-tight mb-3">
                {featuredNews.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4">
                {featuredNews.description}
              </p>

              <p className="text-xs text-gray-500 mb-2">
                {featuredNews.date} &nbsp; • &nbsp; {featuredNews.readTime}
              </p>

              <ReadMoreLink href="#" />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {sideNews.map((item) => (
              <div key={item.id} className="flex gap-2">
                <div className="w-[130px] rounded-md overflow-hidden shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={100}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <h4 className="text-sm font-semibold">{item.title}</h4>

                  <p className="text-xs text-gray-500">
                    {item.date} &nbsp; • &nbsp; {item.readTime}
                  </p>

                  <ReadMoreLink href="#" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Page;
