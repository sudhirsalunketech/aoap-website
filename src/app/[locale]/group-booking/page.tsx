"use client";
import ActivityCard from "@/components/amenities/ActivityCard";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
import grundeBorderStyle from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  categories,
  CategoryTypes,
  FeatureCard,
  featureData,
  provenAtScaleData,
} from "./data";
import styles from "./groupbooking.module.scss";
import RequestProposalSection from "./RequestProposalForm";

const corporateFaqItems = [
  {
    question: "Do you offer all-inclusive corporate packages?",
    answer: (
      <p>
        Yes! We offer fully customizable all-inclusive corporate packages
        designed for team-building retreats, leadership summits, client
        appreciation events, and company celebrations. Packages can include
        lodging, guided excursions, meals, meeting space, and curated group
        activities tailored to your organization&apos;s goals.
      </p>
    ),
  },
  {
    question: "How far in advance should we book?",
    answer: (
      <p>
        We recommend booking <strong>2&ndash;4 months in advance</strong> for
        corporate groups to ensure preferred lodging, activity availability, and
        private meeting space. Larger groups or peak-season bookings may require
        additional lead time. However, we can occasionally accommodate shorter
        timelines based on availability.
      </p>
    ),
  },
  {
    question: "Can we customize the itinerary?",
    answer: (
      <p>
        <strong>Yes — customization is one of our specialties.</strong>{" "}
        Corporate groups can tailor their itinerary to include specific
        excursions, racing clinics, culinary experiences, mixology classes,
        guided SxS adventures, team-building challenges, or relaxation time. Our
        team works directly with you to design a schedule that fits your
        objectives and preferred pace.
      </p>
    ),
  },
  {
    question: "What happens if weather affects activities?",
    answer: (
      <p>
        <strong>Guest safety is our top priority.</strong> In the event of
        inclement weather, certain outdoor activities may be adjusted,
        rescheduled, or replaced with alternative experiences. We maintain
        backup plans and indoor options to ensure your group still enjoys a full
        and engaging experience.
      </p>
    ),
  },
  {
    question: "Do you offer private spaces for meetings?",
    answer: (
      <p>
        <strong>
          Yes. We offer dedicated private meeting spaces suitable for
          presentations, workshops, breakout sessions, and executive meetings.
        </strong>{" "}
        Spaces can be configured to fit your group size and can include AV
        support, catering, and customized setups.
      </p>
    ),
  },
];

const GroupBooking = () => {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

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
      <HeroHeaderSectionV2
        bgImage="/images/group-booking-image.png"
        heading="Corporate Events at AOAP"
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      >
        <div className="max-w-4xl mx-auto text-center bg-white p-6 md:p-8 rounded-t-[30px] md:rounded-t-[40px]">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`text-2xl md:text-3xl font-semibold mb-4 ${styles.brandBlackText}`}
              >
                The All-Inclusive{" "}
                <span className="text-[var(--brand-orange-200)]">
                  Corporate Event
                </span>{" "}
                Destination
              </h2>
              <p
                className={`text-sm md:text-base leading-relaxed mt-3 px-2 ${styles.brandBlackText}`}
              >
                Take your team beyond the boardroom. AOAP offers a one-of-a-kind
                corporate event experience where outdoor adventure meets
                resort-level comfort — with all-inclusive dining, premium
                amenities, and experiences built to energize, connect, and
                inspire.
              </p>
            </div>
            <div>
              <CTAButtonV2
                text={"Request a Proposal"}
                onClick={() =>
                  document
                    .getElementById("RequestProposalSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              />
            </div>
          </div>
        </div>
      </HeroHeaderSectionV2>

      <section
        className={`relative bg-[#2D4739] my-10 py-16 px-6 bg-[url('/images/svg/itineraries/lines.svg')]
          ${grundeBorderStyle.grungeContainer}`}
      >
        <div className="flex flex-col max-w-[85%] mx-auto">
          <div className="flex flex-col gap-4 max-w-4xl mx-auto text-center text-white">
            <h2 className="font-['Syne'] font-medium text-2xl md:text-3xl">
              Why AOAP for Corporate Events?
            </h2>
            <p className="text-sm md:text-base opacity-90 max-w-2xl md:max-w-[59%] mx-auto">
              Whether you&apos;re hosting a leadership retreat, team-building
              day, or client experience, AOAP makes planning effortless — with
              immersive activities, elevated hospitality, and a setting that
              feels like a true escape.{" "}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr_1fr] gap-12 mt-16 justify-items-center">
            {featureData.map((item: FeatureCard, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredId(index)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative group w-full max-w-[420px] overflow-visible"
              >
                <div
                  className={`absolute left-1/2 top-[58%] w-[120%] h-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ease-out pointer-events-none ${
                    hoveredId === index
                      ? "opacity-60 scale-100"
                      : "opacity-0 scale-95"
                  }`}
                  style={{
                    backgroundColor: "var(--brand-orange-200)",
                    boxShadow: "0px 4px 120px 0px var(--brand-orange-200)",
                    filter: "blur(24px)",
                    zIndex: 5,
                  }}
                />

                <div
                  className={`relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] ${styles.groupBookingActivityCard}`}
                >
                  <ActivityCard
                    image={item.imageUrl}
                    title={item.title}
                    description={item.description}
                    hideSubtitleAndCTA={true}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="RequestProposalSection">
        <RequestProposalSection />
      </section>

      <section className="py-10">
        <div className="flex flex-col items-center text-center max-w-[90%] sm:max-w-[80%] mx-auto">
          <h3 className={styles["perfect-for-section-heading"]}>Perfect For</h3>
          <p>
            Whether you&apos;re planning for 10 people or 200+, AOAP makes it
            seamless.
          </p>
          <div className="mt-10 sm:mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 w-full">
            {categories.map((category: CategoryTypes, index) => (
              <div key={index} className={styles.card}>
                <Image
                  src={category.image}
                  width={40}
                  height={40}
                  alt={category.title}
                  className="mx-auto mb-3 sm:mb-5"
                />
                <h3 className={styles["perfect-for-heading"]}>
                  {category.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: stacked image + stats | Desktop: overlay layout */}
        <div className="sm:hidden w-[92%] mx-auto my-14 rounded-xl overflow-hidden">
          <div className="w-full h-[220px] bg-[url('/images/perfect-for-image.png')] bg-cover bg-center" />
          <div className={`${styles.sidebarGrunge} p-6`}>
            <h3 className={styles.sidebarTitle}>Proven at Scale</h3>
            <div className="space-y-6 mt-4 relative z-10">
              {provenAtScaleData.map((data, index) => (
                <div key={index} className={styles.itemStat}>
                  <h4 className="text-2xl">{data.value}</h4>
                  <p className="text-[10px] opacity-80">{data.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden sm:block relative sm:w-full md:w-[95%] min-h-80 lg:w-[85%] mx-auto p-6 md:p-14 my-14 bg-[url('/images/perfect-for-image.png')] bg-cover bg-center rounded-xl overflow-hidden">
          <div className="w-[80%]">
            <div className={`${styles.sidebarGrunge} `}>
              <h3 className={styles.sidebarTitle}>Proven at Scale</h3>
              <div className="space-y-8 mt-6 relative z-10">
                {provenAtScaleData.map((data, index) => (
                  <div key={index} className={styles.itemStat}>
                    <h4 className="text-3xl md:text-4xl">{data.value}</h4>
                    <p className="text-xs md:text-sm opacity-80">
                      {data.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full max-w-6xl mx-auto py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold">Frequently Asked Questions</h2>
          <p className="text-[var(--black-overlay-70)] mt-2">
            Here are the details to ensure your experience goes smoothly.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <AccordionFAQ items={corporateFaqItems} />
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
};

export default GroupBooking;
