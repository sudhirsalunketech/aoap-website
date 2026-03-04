"use client";
import { Suspense, useState } from "react";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ReadMoreLink from "@/components/news-listing/ReadMoreLink";
import { BLOGS } from "../../../lib/constants/blogsData";
export default function BlogListingPage() {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState("Newest First");

  return (
    <section>
      <main className="relative w-full min-h-screen bg-white overflow-hidden">
        <HeroHeaderV2
          bgImage="/images/blog-page-images/blog-hero-bg.png"
          vectorText="Blogs"
          heading="We are inspiring, challenging and uniting adventures."
          description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
        />

        <section className="mx-auto max-w-[1100px] px-5 md:mx-auto">
          <div className="">
            <div className="mb-8 flex flex-col gap-4 md:gap-6 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-3xl text-[var(--brand-black)]">
                Insights for Every Adventurer
              </h2>
              <div className="relative w-full sm:w-[220px]">
                <button
                  onClick={() => setOpen(!open)}
                  className="w-full flex items-center justify-between border border-[#E5E5E5]
               rounded-md px-4 md:px-5 py-2.5 text-sm bg-white"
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
                        className={`w-full text-left px-4 md:px-5 py-2.5 text-sm hover:bg-[var(--very-light-gray)]
                        ${sort === item ? "font-semibold text-[var(--brand-black)]" : "font-medium text-[var(--medium-gray)]"}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-x-6 lg:gap-y-16">
              {BLOGS.map((blog, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl md:rounded-2xl p-2 overflow-hidden hover:shadow-md transition-all duration-300 
                  flex flex-col h-full"
                >
                  {/* IMAGE */}
                  <Image
                    src={blog.image}
                    alt="blog"
                    width={400}
                    height={260}
                    className="w-full h-[180px] md:h-[200px] object-cover rounded-lg"
                  />

                  <div className="py-2 flex flex-col gap-2 flex-1">
                    {/* CATEGORY */}
                    <span className="inline-block bg-[var(--light-orange-100)] text-xs text-[var(--brand-orange-200)] font-semibold px-3 py-1 rounded-full w-fit">
                      {blog.category}
                    </span>

                    {/* DATE + AUTHOR */}
                    <p className="text-[var(--color-text)] text-xs tracking-wide uppercase leading-tight">
                      {blog.date} | MARCUS WIESNER
                    </p>

                    {/* TITLE */}
                    <h2
                      className="text-sm !font-bold line-clamp-2 font-poppins"
                      style={{
                        fontFamily:
                          "var(--font-poppins), system-ui, sans-serif",
                      }}
                    >
                      {blog.title}
                    </h2>

                    <p className="text-xs line-clamp-3">{blog.description}</p>

                    <ReadMoreLink
                      href={`/blogs/blog-details`}
                      label="Read More"
                      labelClassName="group-hover:underline text-[var(--brand-orange-200)] font-semibold"
                      arrowWrapperClassName="group-hover:bg-transparent !w-4 !h-4"
                      arrowClassName="scale-75"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ScenicFooterBlock />
      </main>
    </section>
  );
}
