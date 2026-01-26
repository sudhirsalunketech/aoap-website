"use client";
import { useParams, notFound } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
// import { useTranslations } from "next-intl";
import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import MediaCarousel from "@/components/amenities/mediaCarousel";
import MainNavBar from "@/components/ui/MainNavBar";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import CarButton from "@/components/common/CarButton";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { AMENITY_FAQS, amenitiesFaqItems } from "@/lib/constants/amenities-faq";
import { AMENITY_DATA } from "@/lib/constants/amenities";

export default function Page() {
  const params = useParams<{ slug: string }>();

  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const data = Object.values(AMENITY_DATA).find((item) => item.slug === slug);
  const isMobile = useMobile();

  // const t = useTranslations("AmenitiesFaqs");

  const [isGalleryOpen, setIsGalleryOpen] = useState(true);
  const [initialMediaIndex] = useState(0);

  if (!data) return notFound();

  return (
    <>
      {/* NAVBAR */}
      <div className="sticky top-0 z-[60]">
        <div className="relative w-full shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
          <MainNavBar
            isMobile={isMobile}
            bookingCTAConfig={{ text: "Book My Experience", bgColor: "" }}
            onOpenMobileMenu={() => {}}
            isScrolledPastGearhead={true}
            activeMenu={null}
            onActiveMenuChange={() => {}}
          />
        </div>
      </div>

      <section className="relative pt-2 w-full amenities-details-bg">
        <div className="w-[90%] mx-auto py-5">
          <AccountBreadcrumb
            items={[
              { label: "Home", href: "/" },
              // { label: "The All - Inclusive Experience", href: "/activities" },
              {
                label: "The All - Inclusive Experience",
                href: "en/all-inclusive-experience",
              },

              { label: data.title, href: "#" },
            ]}
          />
        </div>

        <div className="grid md: lg:grid-cols-[2fr_1fr] items-start gap-5 w-[90%] mx-auto pb-10 min-h-screen">
          {/* LEFT MEDIA */}
          <div>
            <MediaCarousel
              mediaItems={data.media}
              isOpen={isGalleryOpen}
              onClose={() => setIsGalleryOpen(false)}
              initialIndex={initialMediaIndex}
              isEmbedded
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <div className="w-full flex flex-col gap-1 max-w-3xl mx-auto px-4 text-[#1A1A1A]">
              <h1 className="text-3xl font-semibold">{data.title}</h1>

              <p className="resort-pool text-[15px] font-semibold leading-[22px] tracking-[0.01em] text-black/70">
                {data.subtitle}
              </p>

              <p className="text-black/70 text-xs leading-relaxed">
                {data.description}
              </p>

              <div>
                {data.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Image
                      src="/images/amenities/check-orange.png"
                      alt="check"
                      width={40}
                      height={40}
                    />
                    <span className="font-medium text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-black/10 my-1"></div>

              <div className="flex flex-col gap-1">
                <h3 className="font-semibold flex items-center gap-2 text-base">
                  <Image
                    src="/icons/arrow-orange.svg"
                    alt=""
                    width={10}
                    height={10}
                  />
                  Included with your stay
                </h3>

                <p className="text-black/70 text-xs">
                  Your all-inclusive escape isn&apos;t just in the trails and
                  tracks — at AOAP&apos;s {data.title}, the fun continues too.
                </p>

                <div className="flex items-start gap-4 mt-4">
                  <CarButton
                    text="Book your Experience"
                    iconSrc="/images/svg/car.svg"
                    href="https://www.campspot.com/book/americas-outdoor-adventure-park"
                  />
                </div>
              </div>

              <div className="border-t border-black/10 my-2"></div>

              <div className="flex items-start gap-3">
                <Image
                  src="/icons/arrow-orange.svg"
                  alt=""
                  width={10}
                  height={10}
                />
                <div>
                  <h3 className="font-semibold text-lg">Age Requirement</h3>
                  <p className="amenities-text-muted">{data.age}</p>
                </div>
              </div>

              <div className="border-t border-black/10 my-2"></div>

              <div className="flex items-start gap-3">
                <Image
                  src="/icons/arrow-orange.svg"
                  alt=""
                  width={10}
                  height={10}
                />
                <div>
                  <h3 className="font-semibold text-lg">Hours of Operation</h3>
                  <p className="amenities-text-muted">{data.hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* === ADD THIS HERE === */}
        <section className="relative w-full py-24 overflow-hidden">
          <button
            onClick={() => {
              document
                .getElementById("pool-strip")
                ?.scrollBy({ left: -600, behavior: "smooth" });
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <span className="text-2xl text-black/60">‹</span>
          </button>

          <button
            onClick={() => {
              document
                .getElementById("pool-strip")
                ?.scrollBy({ left: 600, behavior: "smooth" });
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <span className="text-2xl text-black/60">›</span>
          </button>

          <div
            id="pool-strip"
            className="flex gap-8 overflow-x-auto px-32 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden"
          >
            {data.media.map((item, i) => (
              <div
                key={i}
                className="relative min-w-[600px] h-[400px] rounded-[28px] overflow-hidden shrink-0 snap-center shadow-xl bg-black/5"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {data.media.map((_, i) => (
              <span key={i} className="w-2 h-2 rounded-full bg-black/30" />
            ))}
          </div>
        </section>
        {/* FAQ */}
        <section className="w-[85%] mx-auto py-24">
          <div className="md:text-center mb-16">
            <h2 className="text-3xl font-semibold">{data.title}</h2>
            <p className="text-black/70 mt-2">
              Everything you need to know about {data.title.toLowerCase()} at
              AOAP.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <AccordionFAQ
              items={AMENITY_FAQS[params.slug as string] || amenitiesFaqItems}
            />
          </div>
        </section>
      </section>

      <ScenicFooterBlock />
    </>
  );
}
