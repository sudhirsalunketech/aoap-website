"use client";

import ActivitiesSections from "@/components/activities/ActivitiesSections";
import ActivitiesSidebar from "@/components/activities/ActivitiesSidebar";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AccordionFAQ, { FaqAnswerBody } from "@/components/faqs/AccordionFAQ";
import MobileSidebar from "@/components/MobileSidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { COLORS } from "@/constants/colors";
import { useMobile } from "@/hooks/useMobile";
import styles from "@/styles/scss/foodSection.module.scss";
import { AccordionTrigger } from "@radix-ui/react-accordion";
import { faqData } from "data/amenitiesData";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

const Page = () => {
  const isMobile = useMobile();
  const [activeSection, setActiveSection] = useState<string>(
    "all-inclusive-adventures"
  );
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isNavigatingRef = React.useRef(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [openItem, setOpenItem] = useState<string | undefined>(undefined);

  // Refs for each section
  const allInclusiveAdventuresRef = useRef<HTMLDivElement | null>(null);
  const premiumRef = useRef<HTMLDivElement | null>(null);
  const allInclusiveAmenitiesRef = useRef<HTMLDivElement | null>(null);
  const familyRef = useRef<HTMLDivElement | null>(null);
  const exampleItinerariesRef = useRef<HTMLDivElement | null>(null);

  // Ref map
  const refMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
    "all-inclusive-adventures": allInclusiveAdventuresRef,
    premium: premiumRef,
    "all-inclusive-amenities": allInclusiveAmenitiesRef,
    family: familyRef,
    "example-itineraries": exampleItinerariesRef,
  };

  // Scroll to section
  const handleNavigate = (id: string) => {
    const element = refMap[id]?.current;
    if (element) {
      // Set navigating flag to prevent scroll spy interference
      isNavigatingRef.current = true;

      // Immediately update active section to provide instant feedback
      setActiveSection(id);

      // Use requestAnimationFrame to ensure DOM is ready
      requestAnimationFrame(() => {
        const yOffset = -120; // 120px offset from the top for navbar and spacing
        const rect = element.getBoundingClientRect();
        const y = rect.top + window.scrollY + yOffset;

        // Ensure we don't scroll to negative values
        const scrollToY = Math.max(0, y);

        window.scrollTo({ top: scrollToY, behavior: "smooth" });

        // Re-enable scroll spy after scroll completes
        setTimeout(() => {
          setActiveSection(id);
          isNavigatingRef.current = false;
        }, 700);
      });
    }
  };

  // Hash scrolling on mount and hash change
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.substring(1);
      if (hash && refMap[hash]?.current) {
        setTimeout(() => {
          const element = refMap[hash]?.current;
          if (element) {
            const yOffset = -120; // 120px offset from the top for navbar and spacing
            const y =
              element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
            setActiveSection(hash);
          }
        }, 100);
      }
    };

    // Scroll on initial load
    scrollToHash();

    // Listen for hash changes
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll Spy Logic
  useEffect(() => {
    const sections = [
      { id: "all-inclusive-adventures", ref: allInclusiveAdventuresRef },
      { id: "premium", ref: premiumRef },
      { id: "all-inclusive-amenities", ref: allInclusiveAmenitiesRef },
      { id: "family", ref: familyRef },
      { id: "example-itineraries", ref: exampleItinerariesRef },
    ];

    const updateActiveSection = () => {
      // Don't update if we're currently navigating
      if (isNavigatingRef.current) {
        return;
      }

      const scrollPosition = window.scrollY + 150; // Offset for navbar and spacing

      // Check if we're at or near the top of the page
      if (window.scrollY <= 250) {
        setActiveSection(sections[0].id);
        return;
      }

      // Find the section that's currently in view
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          const sectionTop = rect.top + window.scrollY;

          // If we've scrolled past the start of this section
          if (scrollPosition >= sectionTop - 100) {
            setActiveSection(section.id);
            return;
          }
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section with the highest intersection ratio
        let maxRatio = 0;
        let activeId: string | null = null;

        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio;
          if (entry.isIntersecting && ratio > maxRatio) {
            maxRatio = ratio;
            activeId = entry.target.id;
          }
        });

        // Update active section if we found one with significant visibility
        if (activeId && maxRatio >= 0.1) {
          setActiveSection(activeId);
        } else {
          // Fallback to scroll position check
          updateActiveSection();
        }
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
        rootMargin: "-80px 0px -50% 0px",
      }
    );

    // Wait a bit for refs to be ready, then observe
    const timeoutId = setTimeout(() => {
      sections.forEach((section) => {
        if (section.ref.current) {
          observer.observe(section.ref.current);
        }
      });
      // Initial check
      updateActiveSection();
    }, 100);

    // Also listen to scroll events as a fallback
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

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

  const bookingCTAConfig = React.useMemo(
    () => ({
      text: isMobile ? "Book" : "Book My Experience",
      bgColor: "#F5A039",
      onClick: () => {
        if (typeof window !== "undefined") {
          window.open(
            "https://www.campspot.com/book/americas-outdoor-adventure-park",
            "_blank",
            "noopener,noreferrer"
          );
        }
      },
    }),
    [isMobile]
  );

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Background wrapper with image extending behind announcement bar */}
      <div className="relative">
        {/* Background image that extends behind announcement bar and hero */}
        <div className="absolute top-0 left-0 right-0 h-[360px] md:h-[510px] z-0 overflow-hidden">
          <Image
            src="/images/activities-header-bg.webp"
            alt=""
            fill
            className="object-cover object-center"
            priority
            unoptimized
          />
        </div>

        <main className="flex-1 flex flex-col w-full max-w-full relative z-10">
          {/* HERO SECTION */}
          <section className="relative w-full h-[400px] md:h-[510px] flex items-center justify-center">
            <div className="absolute inset-0">
              <Image
                src="/images/activities-header-bg.webp"
                alt=""
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>

            <div className="fixed top-0 left-0 right-0 w-full z-[9999]">
              <MainNavbarV2
                onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
              />
            </div>

            <div className="absolute inset-0 bg-black/30"></div>
            <Image
              src="/icons/spikes-border-bottom-white.svg"
              width={1900}
              height={800}
              alt="border"
              className="absolute bottom-0 2xl:!bottom-[-10px] left-0 w-full h-auto pointer-events-none select-none"
            />
            <div className="relative text-center">
              <h1 className="sm:pt-14 text-white text-3xl md:text-4xl font-semibold">
                <span className="relative inline-block py-1">
                  <span className="mt- absolute left-0 top-0 bottom-0 right-0 bg-[url('/images/amenities/heading-bg.webp')] bg-no-repeat bg-contain bg-left"></span>
                  <span className="relative z-10 text-white pl-0 pr-4">
                    The All - Inclusive Experience
                  </span>
                </span>
              </h1>
            </div>
          </section>
          <section className="py-8 w-full flex flex-col gap-3 items-center text-center px-4 bg-background">
            <h2 className="text-foreground text-2xl">
              <span className="text-[var(--brand-orange-200)]">
                All-Inclusive{" "}
              </span>
              Adventures, Activities & Amenities
            </h2>
            <p className=" max-w-4xl text-[var(--brand-black)]">
              At America&apos;s Outdoor Adventure Park, adventure isn&apos;t
              one-size-fits-all — it&apos;s a menu of unforgettable experiences.
              From all-inclusive activities included with your stay to premium
              add-ons that take things up a notch, book as many experiences as
              you can fit in your calendar based on availability and build the
              trip that fits your style.
            </p>
          </section>
        </main>
        <div className="h-[0.5px] my-4 bg-gray-300 max-w-7xl mx-auto"></div>
        <div className="flex justify-start items-start max-w-4xl mx-auto my-8">
          <div className={`${styles.noteBox} !flex !flex-col !items-start`}>
            <div className="flex items-start gap-4">
              <Image
                src="/images/megaphone.gif"
                alt="megaphone icon"
                width={36}
                height={36}
                className="flex-shrink-0 mt-1"
              />
              <div className={`${styles.text} !font-semibold`}>
                <h3 className={`!text-lg`}>Please Note:</h3>
                <Accordion
                  type="single"
                  value={openItem}
                  collapsible={true}
                  onValueChange={(value) => setOpenItem(value)}
                >
                  <AccordionItem value="youth-faq" className="border-b-0">
                    <p className="font-semibold">
                      High Risk Youth Driver Fee: Age 16-20 Years Old
                      (NON-REFUNDABLE){" "}
                      <AccordionTrigger asChild={true}>
                        <span className="font-bold inline text-black cursor-pointer hover:underline ml-1">
                          {openItem ? "Hide" : "View"} Details.
                        </span>
                      </AccordionTrigger>
                    </p>
                    <AccordionContent className="border-none rounded-xl bg-[#FFF6EF] p-5">
                      <FaqAnswerBody answer={faqData.answer} />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
        {/* MAIN LAYOUT - Outside main to allow sticky to work */}
        <section className="px-4 lg:px-20 mx-auto w-full 2xl:w-[90%] max-w-full grid md:grid-cols-[1fr_2fr] md:gap-5 lg:grid-cols-[240px_1fr] lg:gap-10 items-start relative z-0">
          <ActivitiesSidebar
            activeSection={activeSection}
            onNavigate={handleNavigate}
          />

          <div className="overflow-x-hidden">
            <ActivitiesSections refsMap={refMap} />
          </div>
        </section>
      </div>

      <div className="relative z-0">
        <ScenicFooterBlock />
      </div>
    </>
  );
};

export default Page;
