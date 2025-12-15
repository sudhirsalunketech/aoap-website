"use client";
import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import React, { useState } from "react";
import Image from "next/image";
import MediaCarousel, { Media } from "@/components/aminities/mediaCarousel";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import Footer from "@/components/ui/Footer";

/* =======================
   TYPES
======================= */
interface FAQItem {
  question: string;
  answer: string;
}

/* =======================
   FAQ DATA (NO CATEGORY)
======================= */
const faqItems: FAQItem[] = [
  {
    question: "Is pool access included with my stay?",
    answer:
      "Yes, pool access is included for all overnight guests staying at the resort.",
  },
  {
    question: "Can day-pass visitors use the pool?",
    answer:
      "Yes, day-pass visitors are welcome to use the pool during operating hours.",
  },
  {
    question: "Are towels provided at the pool?",
    answer:
      "Yes, complimentary towels are available for all guests at the pool area.",
  },
  {
    question: "Is the pool suitable for children?",
    answer:
      "Yes, the pool area includes a family pool and toddler-friendly sections.",
  },
];

const Page = () => {
  const MEDIA_ITEMS_DATA: Media[] = [
    {
      src: "/images/aminities/resort-pool.png",
      type: "image",
      alt: "Resort Pool",
    },
    {
      src: "https://picsum.photos/id/1040/800/600",
      type: "image",
      alt: "Dark beach with dramatic clouds",
    },
    {
      src: "https://picsum.photos/id/1014/800/600?grayscale",
      type: "image",
      alt: "A city skyline in monochrome",
    },
  ];

  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(true);
  const [initialMediaIndex, setInitialMediaIndex] = useState<number>(0);
  const isMobile = useMobile();

  return (
    <>
      {/* NAVBAR */}
      <div className="relative top-0 w-full z-50">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={false}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      {/* HERO + DETAILS */}
      <section className="relative pt-2 w-full min-h-screen bg-[url('/images/aminities/aminities-details-bg.png')] bg-cover bg-center bg-no-repeat">
        <AccountBreadcrumb />

        <div className="grid grid-cols-[2fr_1.2fr] items-start gap-5 w-[80%] mx-auto py-4">
          <div>
            <MediaCarousel
              mediaItems={MEDIA_ITEMS_DATA}
              isOpen={isGalleryOpen}
              onClose={() => setIsGalleryOpen(false)}
              initialIndex={initialMediaIndex}
              isEmbedded
            />
          </div>

          <div>
            <div className="w-full flex flex-col gap-1 max-w-3xl mx-auto px-4 text-[#1A1A1A]">
              <h1 className="text-3xl font-semibold">Resort Pool</h1>

              <p className="text-sm font-medium text-black/70">
                Perfect for a refreshing dip after an action-packed day &mdash;
                it&apos;s part of the experience.
              </p>

              <p className="text-black/70 text-xs leading-relaxed">
                Soak in the stunning views as you relax by our resort pool.
                Whether it&apos;s sunrise reflections or sunset serenity, every
                moment feels like a getaway. Experience the perfect blend of
                relaxation and scenic beauty. Whether you&apos;re cooling down
                after a trail ride or sharing a float with friends, every moment
                here invites leisure without leaving the thrill behind.
              </p>

              <div>
                <div className="flex items-center gap-2">
                  <img
                    src="/images/aminities/check-orange.png"
                    alt="check"
                    className="w-10 h-10"
                  />
                  <span className="font-medium text-sm">
                    Family pool/Toddler Pool
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <img
                    src="/images/aminities/check-orange.png"
                    alt="check"
                    className="w-10 h-10"
                  />
                  <span className="font-medium text-sm">Lazy River</span>
                </div>
              </div>

              <div className="border-t border-black/10 my-1"></div>

              <div className="flex flex-col gap-1">
                <h3 className="font-semibold flex items-center gap-2 text-base">
                  <img
                    src="/icons/arrow-orange.svg"
                    alt="arrow"
                    className="w-4 h-4"
                  />
                  Included with your stay
                </h3>

                <p className="text-black/70 text-xs">
                  Your all-inclusive escape isn&apos;t just in the trails and
                  tracks — at AOAP&apos;s resort pool, the fun floats
                  beautifully too.
                </p>

                <div className="flex items-start gap-4 mt-4">
                  <a
                    href=""
                    className="bg-[#F4A340] hover:bg-[#4B4B4B] !text-white text-xs font-medium px-4 py-2 rounded-full flex items-center gap-2 transition-colors duration-300"
                  >
                    Book your Experience
                    <span className="w-6 h-6 flex items-center justify-center border border-white rounded-full">
                      <Image
                        src="/icons/arrow_forward.svg"
                        alt=""
                        width={10}
                        height={10}
                        className="w-[7px] h-[7px] brightness-0 invert font-semibold"
                      />
                    </span>
                  </a>

                  <div className="flex flex-col items-center">
                    <a
                      href=""
                      className="border border-black/30 text-black/80 text-xs font-medium px-8 py-2 rounded-full hover:bg-black/5 transition"
                    >
                      Purchase Day Pass
                    </a>
                    <p className="text-xs text-black/50 mt-1">
                      Limited Passes Available
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-black/10 my-2"></div>

              <div className="flex items-start gap-3">
                <img
                  src="/icons/arrow-orange.svg"
                  alt="arrow"
                  className="w-4 h-4 mt-[2px]"
                />

                <div className="flex flex-col">
                  <h3 className="font-semibold text-lg leading-tight">
                    Age Requirement
                  </h3>
                  <p className="text-black/70 text-sm mt-1">All ages</p>
                </div>
              </div>

              <div className="border-t border-black/10 my-2"></div>
              <div className="flex items-start gap-3">
                <img
                  src="/icons/arrow-orange.svg"
                  alt="arrow"
                  className="w-4 h-4 mt-[2px]"
                />

                <div className="flex flex-col">
                  <h3 className="font-semibold text-lg leading-tight">
                    Hours of Operation
                  </h3>
                  <p className="text-black/70 text-sm mt-1">
                    Open from 9 AM to 5 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ SECTION (NO CATEGORY) */}
        <section className="w-[85%] mx-auto py-14">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-semibold">
              Frequently Asked Questions
            </h2>
            <p className="text-black/70 mt-2">
              Here are the details to ensure your experience goes off smoothly.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <AccordionFAQ items={faqItems} />
          </div>
        </section>
      </section>
      <div className="mt-30">
        <Footer />
      </div>
    </>
  );
};

export default Page;
