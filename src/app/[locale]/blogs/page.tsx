"use client";
import { Suspense, useState } from "react";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import Link from "next/link";
const BLOGS = [
  {
    category: "Family Trips",
    date: "Nov 3, 2023",
    author: "Marcus Wiesner",
    title: "Why Outdoor Adventures for Families Could Work Better Than Therapy",
    description:
      "Discover why outdoor adventure could deliver better mental health results than traditional vacations. They combine nature, movement, and bonding.",
    image: "/images/blog-page-images/blog-box-image.png",
  },
  {
    category: "Family Trips",
    date: "Nov 7, 2023",
    author: "Marcus Wiesner",
    title:
      "Best All-Inclusive Family Vacations for Outdoor Adventure: A Stress-Free Guide",
    description:
      "A guide to getting the best all-inclusive family vacation with outdoor adventure. From resorts to mountain parks, it's all here.",
    image: "/images/blog-page-images/family-trip.png",
  },
  {
    category: "Family Trips",
    date: "Nov 13, 2023",
    author: "Marcus Wiesner",
    title:
      "What All-Inclusive Resort Experience Really Means on an Adventure Park",
    description:
      "Discover why luxury family all-inclusive resorts focused on outdoor adventure could deliver better mental health results than traditional vacations.",
    image: "/images/blog-page-images/park-view.png",
  },
  {
    category: "Family Trips",
    date: "Nov 3, 2023",
    author: "Marcus Wiesner",
    title:
      "One of the Largest Outdoor Adventure Parks in the Nation Now Has a New Name – MidAmerica Outdoors",
    description:
      "MidAmerica Adventure Park (AOAP) Outdoor Adventure Destination: a family outdoor adventure resort for people of all ages.",
    image: "/images/blog-page-images/swimming-pool-blog.png",
  },
  {
    category: "Family Trips",
    date: "Nov 3, 2023",
    author: "Marcus Wiesner",
    title: "Why Outdoor Adventures for Families Could Work Better Than Therapy",
    description:
      "Discover why luxury family all-inclusive resorts focused on outdoor adventure could deliver better mental health results than traditional vacations.",
    image: "/images/blog-page-images/blog-box-image.png",
  },
  {
    category: "Family Trips",
    date: "Nov 3, 2023",
    author: "Marcus Wiesner",
    title: "Why Outdoor Adventures for Families Could Work Better Than Therapy",
    description:
      "Discover why luxury family all-inclusive resorts focused on outdoor adventure could deliver better mental health results than traditional vacations.",
    image: "/images/blog-page-images/blog-box-image.png",
  },
  {
    category: "Family Trips",
    date: "Nov 3, 2023",
    author: "Marcus Wiesner",
    title: "Why Outdoor Adventures for Families Could Work Better Than Therapy",
    description:
      "Discover why luxury family all-inclusive resorts focused on outdoor adventure could deliver better mental health results than traditional vacations.",
    image: "/images/blog-page-images/blog-box-image.png",
  },
  {
    category: "Family Trips",
    date: "Nov 3, 2023",
    author: "Marcus Wiesner",
    title: "Why Outdoor Adventures for Families Could Work Better Than Therapy",
    description:
      "Discover why luxury family all-inclusive resorts focused on outdoor adventure could deliver better mental health results than traditional vacations.",
    image: "/images/blog-page-images/blog-box-image.png",
  },
];
export default function BlogListingPage() {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState("Newest First");

  return (
    <Suspense>
      <main className="relative w-full min-h-screen bg-white overflow-hidden">
        <HeroHeaderV2
          bgImage="/images/blog-page-images/blog-hero-bg.png"
          vectorText="Blogs"
          heading="We are inspiring, challenging and uniting adventures."
          description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
        />

        <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6">
          <div className="mx-auto max-w-[1080px]">
            <div className="mb-8 md:mb-12 lg:mb-16 flex flex-col gap-4 md:gap-6 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] font-bold leading-tight">
                Insights for Every Adventurer
              </h2>
              <div className="relative w-full sm:w-[220px]">
                <button
                  onClick={() => setOpen(!open)}
                  className="w-full flex items-center justify-between border border-[#E5E5E5]
               rounded-md px-4 md:px-5 py-2.5 text-[12px] md:text-[13px] bg-white"
                >
                  <span className="text-[#111]">
                    <span className="font-normal opacity-70">Sort By:</span>{" "}
                    <span className="font-semibold">{sort}</span>
                  </span>

                  <svg
                    className={`w-4 h-4 transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    />
                  </svg>
                </button>

                {open && (
                  <div
                    className="absolute top-full mt-2 w-full rounded-md border border-[#E5E5E5]
                    bg-white shadow-md z-20 overflow-hidden"
                  >
                    {["Newest First", "Oldest"].map((item) => (
                      <button
                        key={item}
                        onClick={() => {
                          setSort(item);
                          setOpen(false);
                        }}
                        className={`w-full text-left px-4 md:px-5 py-2.5 text-[12px] md:text-[13px] hover:bg-[#F5F5F5]
${sort === item ? "font-semibold text-[#111]" : "font-medium text-[#444]"}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-x-8 lg:gap-y-16">
              {BLOGS.map((blog, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl md:rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 
                flex flex-col h-full"
                >
                  {/* IMAGE */}
                  <Image
                    src={blog.image}
                    alt="blog"
                    width={400}
                    height={260}
                    className="w-full h-[180px] md:h-[200px] lg:h-[200px] object-cover rounded-t-xl md:rounded-t-2xl"
                  />

                  <div className="px-3 py-4 md:px-4 md:py-5 flex flex-col flex-1">
                    {/* CATEGORY */}
                    <span className="inline-block bg-[#FFF1E1] text-[#F5A623] text-[11px] md:text-[12px] font-semibold px-2.5 md:px-3 py-[2px] md:py-[3px] rounded-full w-fit">
                      {blog.category}
                    </span>

                    {/* DATE + AUTHOR */}
                    <p className="mt-2 text-[#8A8A8A] text-[10px] md:text-[11px] tracking-wide uppercase leading-tight">
                      {blog.date} | MARCUS WIESNER
                    </p>

                    {/* TITLE */}
                    <h3
                      className="text-[14px] md:text-[15px] font-semibold leading-[20px] md:leading-[22px] mt-2 text-[#222]
               line-clamp-2"
                    >
                      {blog.title}
                    </h3>

                    <p
                      className="text-[12px] md:text-[13px] text-[#5A5A5A] leading-[20px] md:leading-[22px] mt-2
              line-clamp-3"
                    >
                      {blog.description}
                    </p>

                    <Link href="/en/blog-details" className="inline-block">
                      <button className="group flex items-center gap-2">
                        <span className="text-[#E48109] text-[12px] font-semibold uppercase underline">
                          Read More
                        </span>

                        <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center">
                          {/* Arrow going forward */}
                          <Image
                            src="/images/svg/arrow-forward.png"
                            alt=""
                            width={14}
                            height={14}
                            className="
          transition-all duration-300 ease-out
          group-hover:translate-x-4
          group-hover:opacity-0
        "
                          />

                          {/* Arrow coming back */}
                          <Image
                            src="/images/invest-with-us-images/arrow-for-btn.png"
                            alt="arrow-btn"
                            width={14}
                            height={14}
                            className="
          absolute opacity-0 -translate-x-3
          transition-all duration-300 ease-out
          group-hover:opacity-100
          group-hover:translate-x-0
        "
                          />
                        </span>
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ScenicFooterBlock />
      </main>
    </Suspense>
  );
}
