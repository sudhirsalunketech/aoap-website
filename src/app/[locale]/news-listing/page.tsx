"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
import MainNavBar from "@/components/ui/MainNavBar";
import FaqHero from "@/components/faqs/FaqHero";
import NewsListingFilter from "@/components/news-listing/NewsListingFilter";
import ReadMoreLink from "@/components/news-listing/ReadMoreLink";
import NewsListingCard from "@/components/news-listing/NewsListingCard";
import Footer from "@/components/ui/Footer";
import Pagination from "@/components/common/pagination";
import MobileSidebar from "@/components/MobileSidebar";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";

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
  const [page, setPage] = useState(1);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      {/* NAVBAR */}
      <div className="fixed top-0 left-0 right-0 z-[999] transition-transform duration-300">
        <MainNavbarV2 onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
      </div>

      {/* HERO */}
      <section className="relative">
        <Image
          className="w-screen"
          src="/images/news-listing-bg.png"
          width={1920}
          height={600}
          alt="FAQ Hero Background"
        />
        <FaqHero
          h1="News room"
          h2="Stay Informed with Our Updates"
          paragraph="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
          bgImage="/images/faq/faqs-bg.png"
          topEdgeImage="/images/faq/top-edge.png"
          bottomEdgeImage="/images/faq/bottom-edge.png"
        />
      </section>

      {/* ===============================
          LATEST NEWS SECTION
      =============================== */}
      <section className="max-w-6xl mx-auto px-4 pt-20 pb-10">
        {/* HEADER */}
        <NewsListingFilter
          title="Past News"
          selectedValue={sortBy}
          onSortChange={setSortBy}
          sortOptions={[
            { label: "Sort By: Newest First", value: "newest" },
            { label: "Oldest First", value: "oldest" },
          ]}
        />

        <div className="grid md:grid-cols-[1fr_1fr] items-strech gap-[60px]">
          <NewsListingCard
            image={featuredNews.image}
            title={featuredNews.title}
            description={featuredNews.description}
            date={featuredNews.date}
            readTime={featuredNews.readTime}
            href="#"
          />

          <div className="flex flex-col gap-6">
            {sideNews.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-[140px] rounded-md overflow-hidden shrink-0">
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

      <section className="max-w-6xl mx-auto px-4">
        <NewsListingFilter
          title="Latest News & Insights"
          selectedValue={sortBy}
          onSortChange={setSortBy}
          sortOptions={[
            { label: "Sort By: Newest First", value: "newest" },
            { label: "Oldest First", value: "oldest" },
          ]}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          <NewsListingCard
            image={featuredNews.image}
            title="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet..Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            date={featuredNews.date}
            readTime={featuredNews.readTime}
            href="#"
          />
          <NewsListingCard
            image={featuredNews.image}
            title="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet..Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            date={featuredNews.date}
            readTime={featuredNews.readTime}
            href="#"
          />
          <NewsListingCard
            image={featuredNews.image}
            title="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet..Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            date={featuredNews.date}
            readTime={featuredNews.readTime}
            href="#"
          />
          <NewsListingCard
            image={featuredNews.image}
            title="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet..Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            date={featuredNews.date}
            readTime={featuredNews.readTime}
            href="#"
          />
          <NewsListingCard
            image={featuredNews.image}
            title="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet..Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            date={featuredNews.date}
            readTime={featuredNews.readTime}
            href="#"
          />
          <NewsListingCard
            image={featuredNews.image}
            title="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet..Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet., Lorem ipsum dolor sit amet.."
            date={featuredNews.date}
            readTime={featuredNews.readTime}
            href="#"
          />
        </div>
      </section>
      <Pagination page={page} setPage={setPage} total={60} perPage={6} />

      <div className="mt-50">
        <Footer />
      </div>
    </>
  );
};

export default Page;
