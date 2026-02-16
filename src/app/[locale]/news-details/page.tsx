"use client";

import React, { Suspense, useState, useEffect } from "react";
import Image from "next/image";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import Footer from "@/components/ui/Footer";
import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import MobileSidebar from "@/components/MobileSidebar";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";

/* =========================
   TYPES
========================= */
type SectionContent = {
  title: string;
  descriptions: string[];
};

/* =========================
   DATA
========================= */
const sectionData: SectionContent[] = [
  {
    title: "Sub Title",
    descriptions: [
      "Dummy Text lorem ipsum dolor sit amet consectetur. Non orci sodales in tortor senectus. At ultrices cursus bibendum nulla nunc faucibus sapien donec tristique. Et amet velit tincidunt.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknownLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown",
    ],
  },
  {
    title: "Sub Title",
    descriptions: [
      "Dummy Text lorem ipsum dolor sit amet consectetur. Non orci sodales in tortor senectus.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknownLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknownLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown At ultrices cursus bibendum nulla nunc faucibus sapien donec tristique.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknownLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown",
    ],
  },
  {
    title: "Sub Title",
    descriptions: [
      "Dummy Text lorem ipsum dolor sit amet consectetur. Non orci sodales in tortor senectus.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknownLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown",
      "At ultrices cursus bibendum nulla nunc faucibus sapien donec tristique.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown",
    ],
  },
];

/* =========================
   PAGE
========================= */
const Page: React.FC = () => {
  const isMobile = useMobile();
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
    <Suspense>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* NAVBAR */}
      <div className="relative top-0 w-full z-50">
        <MainNavbarV2 onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
      </div>

      {/* BREADCRUMB */}
      <AccountBreadcrumb />

      <section className="px-4 max-w-5xl mx-auto">
        {/* HEADING */}
        <div className="flex flex-col gap-4 items-center text-center px-6 max-w-5xl mx-auto py-8">
          <h1 className="text-xl md:text-3xl lg:w-4xl font-semibold leading-[1.4] text-[#1A1A1A]">
            One of the Largest Outdoor Adventure Parks in the Nation Now has a
            New name - MidAmerica Outdoors is now America’s Outdoor Adventure
            Park (AOAP)
          </h1>

          <p className="text-[11px] uppercase tracking-widest text-gray-500">
            Nov 14, 2024 &nbsp; • &nbsp; 5 min read
          </p>
        </div>

        {/* IMAGE */}
        <div className="w-full h-auto md:h-[380px] contain rounded-xl overflow-hidden">
          <Image
            src="/images/map/panoroma-img.jpg"
            alt="AOAP Park"
            width={1200}
            height={600}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* CONTENT SECTIONS */}
        <div className="py-4">
          {sectionData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 py-6 border-b border-gray-200 last:border-none"
            >
              <h2 className="text-2xl font-semibold">{item.title}</h2>

              {/* MULTIPLE PARAGRAPHS WITH GAP */}
              <div className="flex flex-col gap-2">
                {item.descriptions.map((para, i) => (
                  <p key={i} className="text-sm text-gray-600 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* BACK BUTTON */}
        <div className="w-full flex justify-center">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex items-center gap-4 text-sm text-gray-500 hover:text-black transition"
          >
            <Image
              src="/icons/back-arrow.svg"
              alt="Back Arrow"
              width={100}
              height={100}
              className="w-[14px] object-cover"
              priority
            />
            <span>Back to all</span>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <div className="mt-40">
        <Footer />
      </div>
    </Suspense>
  );
};

export default Page;
