"use client";
import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import React, { useState } from "react";
import Image from "next/image";
import MediaCarousel, { Media } from "@/components/amenities/mediaCarousel";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { useTranslations } from "next-intl";
import { amenitiesFaqItems } from "@/lib/constants/amenities-faq";
import CarButton from "@/components/common/CarButton";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { Link } from "@/i18n/navigation";
import AnnouncementBar from "@/components/ui/AnnouncementBar";

const Page = () => {
  const MEDIA_ITEMS_DATA: Media[] = [
    {
      src: "/images/amenities/resort-pool.png",
      type: "image",
      alt: "Resort Pool",
    },
    {
      src: "/images/resort-pool-images/swim-one.png",
      type: "image",
      alt: "Resort pool fun",
    },
    {
      src: "/images/resort-pool-images/swim-two.png",
      type: "image",
      alt: "Guests enjoying the pool",
    },
    {
      src: "/images/resort-pool-images/swim-three.png",
      type: "image",
      alt: "Pool party view",
    },
  ];

  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(true);
  const [initialMediaIndex] = useState<number>(0);
  const isMobile = useMobile();
  const t = useTranslations("AmenitiesFaqs");

  return (
    <>
      <div className="sticky top-0 z-[60]">
        <AnnouncementBar isMobile={isMobile} activeMenu={null} />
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

      <section className="relative pt-2 amenities-details-bg  w-full">
        <div className="w-[90%] mx-auto">
          <AccountBreadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Amenities", href: "/amenities" },
              {
                label: "Amenities Details",
                href: "/amenities/amenities-details",
              },
            ]}
          />
          <div className="grid md: lg:grid-cols-[2fr_1fr] items-start gap-5 py-10 min-h-screen mx-auto">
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
                <h1 className="text-3xl font-semibold">{t("title")}</h1>

                <p className="resort-pool text-[15px] font-semibold leading-[22px] tracking-[0.01em] text-black/70">
                  Perfect for a refreshing dip after an action-packed day —
                  it&apos;s part of the experience.
                </p>

                <p className="text-black/70 text-xs leading-relaxed">
                  Soak in the stunning views as you relax by our resort pool.
                  Whether it&apos;s sunrise reflections or sunset serenity,
                  every moment feels like a getaway. Experience the perfect
                  blend of relaxation and scenic beauty. Whether you&apos;re
                  cooling down after a trail ride or sharing a float with
                  friends, every moment here invites leisure without leaving the
                  thrill behind.
                </p>

                <div>
                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/amenities/check-orange.png"
                      alt="check"
                      className="w-10 h-10"
                      width="50"
                      height="50"
                    />
                    <span className="font-medium text-sm">
                      Family pool/Toddler Pool
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/amenities/check-orange.png"
                      alt="check"
                      className="w-10 h-10"
                      width="50"
                      height="50"
                    />
                    <span className="font-medium text-sm">Lazy River</span>
                  </div>
                </div>

                <div className="border-t border-black/10 my-1"></div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold flex items-center gap-2 text-base">
                    <Image
                      src="/icons/arrow-orange.svg"
                      alt="arrow"
                      className="w-4 h-4"
                      width="10"
                      height="10"
                    />
                    Included with your stay
                  </h3>

                  <p className="text-black/70 text-xs">
                    Your all-inclusive escape isn&apos;t just in the trails and
                    tracks — at AOAP&apos;s resort pool, the fun floats
                    beautifully too.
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
                    alt="arrow"
                    className="w-4 h-4 mt-[2px]"
                    width="10"
                    height="10"
                  />

                  <div className="flex flex-col">
                    <h3 className="font-semibold text-lg leading-tight">
                      Age Requirement
                    </h3>
                    <p className="amenities-text-muted">All ages</p>
                  </div>
                </div>

                <div className="border-t border-black/10 my-2"></div>

                <div className="flex items-start gap-3">
                  <Image
                    src="/icons/arrow-orange.svg"
                    alt="arrow"
                    className="w-4 h-4 mt-[2px]"
                    width="5"
                    height="5"
                  />

                  <div className="flex flex-col">
                    <Link href="/hours-of-operation">
                      <h3 className="font-semibold text-lg leading-tight hover:underline cursor-pointer">
                        Hours of Operation
                      </h3>
                    </Link>

                    <p className="amenities-text-muted">
                      Open from 9 AM to 5 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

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
              {MEDIA_ITEMS_DATA.map((item, i) => (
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
              {MEDIA_ITEMS_DATA.map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-black/30" />
              ))}
            </div>
          </section>

          <section className="w-[85%] mx-auto py-24 min-h-[600px]">
            <div className="md:text-center mb-16">
              <h2 className="text-3xl font-semibold resort-pool">
                Frequently Asked Questions
              </h2>
              <p className="text-black/70 mt-2">
                Here are the details to ensure your experience goes off
                smoothly.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4 [&>*]:!min-h-[72px] [&>*]:!py-6">
              <AccordionFAQ items={amenitiesFaqItems} />
            </div>
          </section>
        </div>
      </section>

      <div className="mt-30">
        <ScenicFooterBlock />
      </div>
    </>
  );
};

export default Page;
