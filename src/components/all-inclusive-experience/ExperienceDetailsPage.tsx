"use client";

import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import MediaCarousel from "@/components/common/MediaCarousel";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import MobileSidebar from "@/components/MobileSidebar";
import CTAButton from "@/components/ui/CTAButton";
import { useMobile } from "@/hooks/useMobile";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";
import styles from "@/styles/scss/ExperienceDetails.module.scss";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import smokeAnimation from "../../../public/icons/smoke.json";
import { MainNavbarV2 } from "../common/MainNavbarV2";
import DescriptionCard from "./DescriptionCard";

interface Props {
  data: ExperienceDetailData;
}

export default function ExperienceDetailPage({ data }: Props) {
  const isMobile = useMobile();
  const [isDescriptionExpanded, setIsDescriptionExpanded] =
    useState<boolean>(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(true);
  const [initialMediaIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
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

  const handleBookClick = () => {
    window.open(
      "https://www.campspot.com/book/americas-outdoor-adventure-park",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="w-full">
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="relative top-0 w-full z-50">
        <MainNavbarV2
          bookingCTAConfig={{
            text: "Book My Experience",
            bgColor: "#F5A039",
            onClick: handleBookClick,
          }}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          stickyByDefault
          hideBookingWidget
        />
      </div>

      <section className="relative w-full min-h-screen amenities-details-bg pt-2">
        <div className="max-md:mt-20" />
        <div className="w-[90%] mx-auto pb-3 pb-1">
          <button
            onClick={() => router.back()}
            className="flex gap-2 items-center text-gray-400 hover:text-gray-600 transition-colors text-sm md:hidden"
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
        <div className="w-full max-w-[1200px] mx-auto px-4">
          {data.breadcrumbs && (
            <div className="py-4  max-sm:hidden ">
              <AccountBreadcrumb items={data.breadcrumbs} />
            </div>
          )}

          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5 items-start">
            <div className="lg:sticky top-4 self-start">
              <MediaCarousel
                mediaItems={data.mediaItems}
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                initialIndex={initialMediaIndex}
                isEmbedded
              />
            </div>

            <div className="w-full flex flex-col gap-1 max-w-3xl mx-auto px-4 text-brand-black">
              <h1 className={styles.title}>{data.title}</h1>
              <p className={styles.subtitle}>{data.subtitle}</p>

              <DescriptionCard descriptionArray={data.description} />
              <div className="mt-6">
                <h2 className="text-lg font-semibold">Highlights</h2>
                <div className="flex flex-col gap-4 mt-3 -ml-2">
                  {data.highlights?.map((h, i) => (
                    <div key={i} className="flex items-start">
                      <Image
                        src="/icons/orange-tick.svg"
                        alt=""
                        width={40}
                        height={40}
                        className="w-10 h-10 mr-2"
                      />
                      <div>
                        <p className="text-sm font-medium text-black">
                          {h.title}
                        </p>
                        {h.description && (
                          <p className="text-xs text-black/70">
                            {h.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {data.info && (
                <div className="bg-[var(--light-orange-200)] border border-black/10 rounded-lg my-6 px-4 py-2">
                  <InfoRow label="Time" value={data.info.time} />
                  <InfoRow
                    label="Session Times"
                    value={data.info.sessionTimes}
                  />
                  <InfoRow label="Vehicle" value={data.info.vehicle} />
                  <InfoRow label="Cost" value={data.info.cost} />
                  <InfoRow label="Drivers Age" value={data.info.driversAge} />
                  <InfoRow
                    label="Passengers Age"
                    value={data.info.passengersAge}
                  />
                </div>
              )}

              <div className="mt-8">
                {/* Section Header */}
                <div className="flex flex-col gap-4 items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/icons/arrow-orange.svg"
                      alt="arrow"
                      width={16}
                      height={16}
                    />
                    <h3 className="text-lg font-bold text-brand-black">
                      Included with your stay
                    </h3>
                  </div>
                  <CTAButton
                    text="Book My Experience"
                    bgColor="#F5A039"
                    isMobile={isMobile}
                    onClick={handleBookClick}
                    smokeAnimation={smokeAnimation}
                    showSmokeOnHover
                  />
                </div>
              </div>
              {/* Main Card Container */}
              <div className="w-full max-w-3xl mx-auto px-4 py-8">
                {/* Main Container Card */}
                <div className={styles.includedCardWrapper}>
                  {/* Each Booking Section */}
                  <div className="flex items-start gap-4">
                    <Image
                      src="/images/megaphone.gif"
                      alt="megaphone"
                      width={60}
                      height={60}
                      className="shrink-0"
                    />
                    <div className="flex flex-col gap-1">
                      <p className={styles.heading}>Each booking includes</p>
                      <p className={styles.subHeading}>
                        One All-Inclusive Adventure Experience Per Day of your
                        stay.
                      </p>
                    </div>
                  </div>
                  <div className={styles.divider} />
                  {/* Additional Opportunities Section */}
                  <div className="flex flex-col gap-2">
                    <p className={styles.heading}>
                      Additional Adventure Opportunities
                    </p>
                    <p className={styles.bodyText}>
                      Based on availability, guests may reserve a{" "}
                      <strong>
                        second adventure experience on the same day.
                      </strong>
                      <br />
                      These additional experiences are{" "}
                      <strong>first-come, first-served</strong> and subject to
                      availability.
                    </p>
                  </div>
                  <div className={styles.divider} />
                  {/* "What you get" Badge */}
                  <div className={styles.goldBadge}>
                    <span className="text-gold-icon">✦</span>
                    <span>What you get after you book</span>
                    <span className="text-gold-icon">✦</span>
                  </div>
                  <div className={styles.opportunityGrid}>
                    {data.additionalOpportunities?.map((op, i) => (
                      <div key={i} className={styles.infoCard}>
                        <div className={styles.imageContainer}>
                          {/* Marker Line Overlay */}
                          <div className="absolute w-18 h-18 -top-11 -left-11">
                            <Image
                              src="/images/marker-lines.gif"
                              alt="Marker Line"
                              fill
                              className="object-contain"
                            />
                          </div>
                          {/* Base Image */}
                          <Image
                            src={op.image.src}
                            alt={op.title}
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>
                        <h4 className={styles.cardTitle}>{op.title}</h4>
                        <p className={styles.cardDescription}>
                          {op.description}
                        </p>
                      </div>
                    ))}
                  </div>{" "}
                  {/* Opportunity Grid */}
                </div>
              </div>
            </div>
          </div>

          <section className="w-full max-w-[1200px] mx-auto py-14">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-semibold">
                Frequently Asked Questions
              </h2>
              <p className="text-black/70 mt-2">
                Here are the details to ensure your experience goes smoothly.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <AccordionFAQ items={data.faqItems} />
            </div>
          </section>
        </div>
      </section>
      <ScenicFooterBlock />
    </div>
  );
}

const InfoRow = ({ label, value }: { label: string; value?: string }) => {
  if (!value) return null;
  return (
    <div className="flex justify-between py-2 border-b border-warm-tan last:border-none">
      <span className="text-sm">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
};
