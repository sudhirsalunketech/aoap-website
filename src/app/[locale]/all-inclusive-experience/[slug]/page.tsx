"use client";
import { useParams, useRouter, notFound } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import MediaCarousel from "@/components/amenities/mediaCarousel";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import MobileSidebar from "@/components/MobileSidebar";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import CarButton from "@/components/common/CarButton";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { AMENITY_FAQS, amenitiesFaqItems } from "@/lib/constants/amenities-faq";
import { AMENITY_DATA } from "@/lib/constants/amenities";

export default function Page() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();

  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const data = Object.values(AMENITY_DATA).find((item) => item.slug === slug);
  const isMobile = useMobile();

  const [isGalleryOpen, setIsGalleryOpen] = useState(true);
  const [initialMediaIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!data) return notFound();

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* NAVBAR */}
      <MainNavbarV2
        stickyByDefault={true}
        hideBookingWidget={true} // ✅ ADD THIS
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <section className="relative pt-2 w-full amenities-details-bg">
        {/* Mobile: Back button */}
        <div className="w-[90%] mx-auto pb-3 pb-1 md:hidden">
          <button
            onClick={() => router.back()}
            className="flex gap-2 items-center text-gray-400 hover:text-gray-600 transition-colors text-sm"
          >
            <Image
              src="/icons/back-arrow.svg"
              alt="back arrow"
              width={9}
              height={9}
            />
            <span>Back</span>
          </button>
        </div>

        {/* Desktop: Full breadcrumb */}
        <div className="w-[90%] mx-auto py-5 hidden md:block">
          <AccountBreadcrumb
            items={[
              { label: "Home", href: "/" },
              {
                label: "The All - Inclusive Experience",
                href: "/all-inclusive-experience",
              },
              { label: data.title, href: "#" },
            ]}
          />
        </div>

        <div className="grid md: lg:grid-cols-[2fr_1fr] items-start gap-5 w-full md:w-[90%] mx-auto pb-10 min-h-screen">
          {/* LEFT MEDIA */}
          <div className="md:block w-full">
            {/* Mobile: Full-width carousel with title overlay */}
            <div className="md:hidden relative w-full">
              <MediaCarousel
                mediaItems={data.media}
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                initialIndex={initialMediaIndex}
                isEmbedded
              />
              {/* Title overlay on mobile */}
              <div className="hidden absolute translate-y-3 md:translate-y-0 left-0 right-0 bg-black/50 px-4 pb-2 py-3 z-20">
                <h1 className="text-white text-xl font-semibold">
                  {data.title}
                </h1>
              </div>
            </div>
            {/* Desktop: Original carousel */}
            <div className="hidden md:block">
              <MediaCarousel
                mediaItems={data.media}
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                initialIndex={initialMediaIndex}
                isEmbedded
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:w-auto">
            <div className="w-full flex flex-col gap-1 max-w-3xl mx-auto px-4 md:px-4 text-[#1A1A1A] mt-6 md:mt-0">
              {/* Mobile: Hide title (shown in overlay), Desktop: Show title */}
              <h1 className="text-3xl font-semibold leading-tight md:leading-normal">
                {data.title}
              </h1>

              <p className="resort-pool text-[13px] md:text-[15px] font-medium md:font-semibold leading-[18px] md:leading-[22px] tracking-[0.01em] text-black/70 mt-2 md:mt-0 mb-2 md:mb-0">
                {data.subtitle}
              </p>

              <p className="text-black/70 text-[13px] md:text-xs leading-[1.6] md:leading-relaxed mt-2 md:mt-0 mb-4 md:mb-0 whitespace-pre-line">
                {data.description}
              </p>

              <div className="mt-2 md:mt-0 space-y-3 md:space-y-0 mb-4 md:mb-0">
                {data.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 md:gap-2"
                  >
                    <Image
                      src="/images/amenities/replaced-bullet.png"
                      alt="check"
                      width={24}
                      height={24}
                      className="md:w-10 md:h-10 flex-shrink-0"
                    />
                    <span className="font-medium text-[14px] md:text-sm">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-black/10 my-5 md:my-1"></div>

              <div className="flex flex-col gap-2 md:gap-1">
                <h3 className="font-semibold flex items-center gap-2 text-[15px] md:text-base">
                  <Image
                    src="/icons/arrow-orange.svg"
                    alt=""
                    width={12}
                    height={12}
                    className="md:w-[10px] md:h-[10px] flex-shrink-0"
                  />
                  Included with your stay
                </h3>
                <p className="text-black/70 text-[13px] md:text-xs mt-1 md:mt-0">
                  Your all-inclusive escape isn&apos;t just in the trails and
                  tracks — at AOAP&apos;s {data.title}, the fun floats
                  beautifully too.
                </p>
                <div className="flex justify-center md:justify-start mt-4">
                  <div className="md:w-auto">
                    <CarButton
                      text="Book My Experience"
                      iconSrc="/images/svg/car.svg"
                      href="https://www.campspot.com/book/americas-outdoor-adventure-park"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-black/10 my-5 md:my-2"></div>

              <div className="flex items-start gap-3">
                <Image
                  src="/icons/arrow-orange.svg"
                  alt=""
                  width={12}
                  height={12}
                  className="md:w-[10px] md:h-[10px] mt-1 flex-shrink-0"
                />
                <div>
                  <h3 className="font-semibold text-[15px] md:text-lg">
                    Age Requirement
                  </h3>
                  <p className="amenities-text-muted text-[13px] md:text-base mt-1">
                    {data.age}
                  </p>
                </div>
              </div>

              <div className="border-t border-black/10 my-5 md:my-2"></div>

              <div className="flex items-start gap-3">
                <Image
                  src="/icons/arrow-orange.svg"
                  alt=""
                  width={12}
                  height={12}
                  className="md:w-[10px] md:h-[10px] mt-1 flex-shrink-0"
                />
                <div>
                  <h3 className="font-semibold text-[15px] md:text-lg">
                    Hours of Operation
                  </h3>
                  <p className="amenities-text-muted text-[13px] md:text-base mt-1">
                    {data.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* === ADD THIS HERE === */}

        {/* FAQ */}
        <section className="w-[90%] md:w-[85%] mx-auto py-12 md:py-24">
          <div className="text-center md:text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Frequently Asked Questions
            </h2>
            <p className="text-black/70 mt-2 text-[14px] md:text-base">
              Here are the details to ensure your experience goes off smoothly.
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
